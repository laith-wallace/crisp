import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, copyFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SKILL_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'skills', 'crisp-agents-md');

const tmp = name => mkdtempSync(join(tmpdir(), `crisp-agents-md-${name}-`));
const write = (path, text) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text); };
const skillFile = name => `---\nname: ${name}\ndescription: ${name} does a thing. Use when testing.\n---\n`;

// Run a lone copy, so the pack that sits beside the real script is not found as a sibling.
function loneScript(name) {
  const dest = join(tmp('script'), name);
  copyFileSync(join(SKILL_DIR, 'scripts', name), dest);
  return dest;
}

function run(script, args, cwd, home) {
  const env = { ...process.env, HOME: home };
  delete env.CLAUDE_CONFIG_DIR;
  const r = spawnSync('bash', [script, ...args], { cwd, env, encoding: 'utf8' });
  return { code: r.status, out: r.stdout + r.stderr };
}

function discover({ home = tmp('home'), repo = tmp('repo'), script = loneScript('discover.sh') } = {}) {
  const r = run(script, [], repo, home);
  const inventory = (r.out.match(/^inventory: (.+)$/m) || [])[1];
  assert.ok(inventory && existsSync(inventory), `no inventory in:\n${r.out}`);
  const text = readFileSync(inventory, 'utf8');
  const names = text.split('\n').filter(Boolean).map(l => l.split('\t')[0]);
  return { ...r, inventory, text, names };
}

// A home folder where CRISP exists only as a Claude Code plugin.
function pluginHome({ skills = ['crisp-loop', 'crisp-proof'], entry = {}, settings, manifest = {} } = {}) {
  const home = tmp('home');
  const installPath = join(home, '.claude', 'plugins', 'cache', 'crisp-skills', 'crisp', '1.15.0');
  write(join(installPath, '.claude-plugin', 'plugin.json'), JSON.stringify({ name: 'crisp', ...manifest }));
  for (const s of skills) write(join(installPath, 'skills', s, 'SKILL.md'), skillFile(s));
  write(join(home, '.claude', 'plugins', 'installed_plugins.json'), JSON.stringify({
    version: 2, plugins: { 'crisp@crisp-skills': [{ scope: 'user', installPath, ...entry }] },
  }));
  if (settings) write(join(home, '.claude', 'settings.json'), JSON.stringify(settings));
  return home;
}

const INVENTORY = 'crisp-loop\t~/.claude/skills\tx\ncrisp-proof\tplugin:crisp\tx\nagents\tplugin:elevenlabs\tx\n';

const AGENTS = `# Agent workflow

<!-- crisp-agents-md:begin workflow -->
## Workflow

- For small changes, use focused verification.
- For UI changes, use \`/crisp-proof\` for evidence.
<!-- crisp-agents-md:end workflow -->

## Hard invariants

Never touch production.
`;

function verify(agents, { inventory = INVENTORY, args = [], before } = {}) {
  const repo = tmp('repo');
  write(join(repo, 'AGENTS.md'), agents);
  write(join(repo, 'CLAUDE.md'), '@AGENTS.md\n');
  write(join(repo, 'inv.tsv'), inventory);
  if (before !== undefined) { write(join(repo, 'before.md'), before); args = [...args, '--before', 'before.md']; }
  return run(join(SKILL_DIR, 'scripts', 'verify.sh'), ['inv.tsv', ...args], repo, tmp('home'));
}

const passes = r => assert.equal(r.code, 0, r.out);
const fails = (r, pattern) => { assert.equal(r.code, 1, r.out); assert.match(r.out, pattern); };

describe('discover.sh', () => {
  test('finds skills from a plugin-only home folder', () => {
    const d = discover({ home: pluginHome() });
    assert.equal(d.code, 0, d.out);
    assert.deepEqual(d.names, ['crisp-loop', 'crisp-proof']);
    assert.match(d.text, /^crisp-loop\tplugin:crisp\t/m);
  });

  test('skips a plugin that is switched off, in user or project settings', () => {
    const off = { enabledPlugins: { 'crisp@crisp-skills': false } };
    assert.deepEqual(discover({ home: pluginHome({ settings: off }) }).names, []);
    const repo = tmp('repo');
    write(join(repo, '.claude', 'settings.json'), JSON.stringify(off));
    const on = { enabledPlugins: { 'crisp@crisp-skills': true } };
    assert.deepEqual(discover({ home: pluginHome({ settings: on }), repo }).names, []);
  });

  test('honours defaultEnabled: false until the user turns the plugin on', () => {
    const manifest = { defaultEnabled: false };
    assert.deepEqual(discover({ home: pluginHome({ manifest }) }).names, []);
    const settings = { enabledPlugins: { 'crisp@crisp-skills': true } };
    assert.equal(discover({ home: pluginHome({ manifest, settings }) }).names.length, 2);
  });

  test('a project-scoped plugin counts only in its own project', () => {
    const repo = tmp('repo');
    const home = pluginHome({ entry: { scope: 'project', projectPath: repo } });
    assert.equal(discover({ home, repo }).names.length, 2);
    assert.deepEqual(discover({ home }).names, []);
  });

  test('carries on with a note when the plugin registry is missing or broken', () => {
    const missing = discover();
    assert.equal(missing.code, 0, missing.out);
    assert.match(missing.out, /^NOTE: .*installed_plugins\.json/m);
    const home = pluginHome();
    write(join(home, '.claude', 'plugins', 'installed_plugins.json'), '{ nope');
    const repo = tmp('repo');
    write(join(repo, '.claude', 'skills', 'local-skill', 'SKILL.md'), skillFile('local-skill'));
    const broken = discover({ home, repo });
    assert.equal(broken.code, 0, broken.out);
    assert.match(broken.out, /^NOTE: .*installed_plugins\.json/m);
    assert.deepEqual(broken.names, ['local-skill']);
  });

  test('finds the skills that sit beside the running one', () => {
    const skills = join(tmp('pack'), 'skills');
    write(join(skills, 'crisp-loop', 'SKILL.md'), skillFile('crisp-loop'));
    const script = join(skills, 'crisp-agents-md', 'scripts', 'discover.sh');
    write(script, readFileSync(join(SKILL_DIR, 'scripts', 'discover.sh'), 'utf8'));
    assert.ok(discover({ script }).names.includes('crisp-loop'));
  });

  test('prints env names from the example file and never opens .env', () => {
    const repo = tmp('repo');
    write(join(repo, '.env.example'), 'API_KEY=example-value\n');
    write(join(repo, '.env'), 'SECRET_ONE=hunter2\n');
    const { out, text } = discover({ repo });
    assert.match(out, /^API_KEY$/m);
    assert.doesNotMatch(out + text, /SECRET_ONE|hunter2|example-value/);
  });
});

describe('verify.sh', () => {
  test('passes a good file', () => passes(verify(AGENTS)));

  test('catches a phantom command, with or without a flag', () => {
    fails(verify(AGENTS + '\nRun `/crisp-ghost --runtime`.\n'), /PHANTOM SKILL: \/crisp-ghost$/m);
    fails(verify(AGENTS + '\nRun `/crisp-ghost`.\n'), /PHANTOM SKILL: \/crisp-ghost$/m);
  });

  test('accepts real commands with flags and plugin-prefixed ones', () => {
    passes(verify(AGENTS + '\n`/crisp-proof --runtime`, `/crisp:crisp-loop`, `/crisp:crisp-proof --runtime`, `/elevenlabs:agents`\n'));
  });

  test('catches a wrong plugin prefix', () => {
    fails(verify(AGENTS + '\n`/other:crisp-loop`\n'), /PHANTOM SKILL: \/other:crisp-loop/);
    fails(verify(AGENTS + '\n`/crisp:agents`\n'), /PHANTOM SKILL: \/crisp:agents/);
  });

  test('does not read an API path as a command', () => passes(verify(AGENTS + '\n`/api/orders`\n')));

  test('fails em dashes, unfilled placeholders and long files', () => {
    fails(verify(AGENTS + '\nA \u2014 b\n'), /EM DASH/);
    fails(verify(AGENTS.replace('use focused verification', '{{verify}}')), /UNFILLED PLACEHOLDER/);
    fails(verify(AGENTS + 'x\n'.repeat(200)), /TOO LONG/);
  });

  test('--before passes when only managed text changed, and fails on one changed byte outside', () => {
    passes(verify(AGENTS, { before: AGENTS.replace('use focused verification', 'run every check') }));
    fails(verify(AGENTS, { before: AGENTS.replace('Never touch production.', 'Never touch production. ') }), /OUTSIDE TEXT CHANGED/);
    fails(verify(AGENTS, { before: AGENTS.trimEnd() }), /OUTSIDE TEXT CHANGED/);
  });

  test('refuses to run without an inventory', () => {
    const r = run(join(SKILL_DIR, 'scripts', 'verify.sh'), ['missing.tsv'], tmp('repo'), tmp('home'));
    assert.equal(r.code, 2, r.out);
  });
});
