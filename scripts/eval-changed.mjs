#!/usr/bin/env node
/**
 * scripts/eval-changed.mjs
 *
 * Runs the graded evals that cover the skills a change touches, and exits 1 if one fails.
 *
 *   node scripts/eval-changed.mjs --base origin/main     only what changed since the base
 *   node scripts/eval-changed.mjs --all                  every graded case
 *   node scripts/eval-changed.mjs --base main --list     show the cases, run nothing
 *
 * A case belongs to a skill through its tags. A changed shared block needs no special handling:
 * sync writes it into each SKILL.md that uses it, so those skills show up as changed.
 *
 * Each case runs once. A failing case runs again 3 times before it counts, because one low score
 * from a model is often chance.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MODEL = 'claude-sonnet-5-6';
const JUDGE = 'claude-haiku-5-5';
const THRESHOLD = '0.8';
// This case checks that a file is left alone, which proves nothing unless the skill is able to edit it
const NEEDS_EDIT = new Set(['decisions-suppression']);
// Checked before each run starts, so a case can go slightly over
const MAX_USD_PER_CASE = '4';

export function loadCases(dir = join(ROOT, 'evals', 'graded')) {
  return readdirSync(dir, { withFileTypes: true })
    .filter(d => d.isDirectory() && existsSync(join(dir, d.name, 'prompt.md')))
    .map(d => {
      const tags = /^tags:\s*\[(.*)\]/m.exec(readFileSync(join(dir, d.name, 'prompt.md'), 'utf8'))?.[1] ?? '';
      return { name: d.name, tags: tags.split(',').map(t => t.trim()) };
    });
}

/** Which graded cases cover these changed files, and which changed skills have none. */
export function selectCases(files, cases) {
  const skills = new Set();
  const names = new Set();
  for (const f of files) {
    const skill = /^skills\/([^_/][^/]*)\//.exec(f)?.[1];
    if (skill) skills.add(skill);
    const own = /^evals\/graded\/([^/]+)\//.exec(f)?.[1];
    if (own) names.add(own);
  }
  const uncovered = [];
  for (const s of skills) {
    const covering = cases.filter(c => c.tags.includes(s));
    if (covering.length === 0) uncovered.push(s);
    for (const c of covering) names.add(c.name);
  }
  return { selected: cases.filter(c => names.has(c.name)).map(c => c.name), uncovered: uncovered.sort() };
}

function runCase(name, runs) {
  const { status, error } = spawnSync('claude', [
    'plugin', 'eval', '.', '--case', name, '--runs', String(runs), '--ablation', 'none',
    '--scaffold', '--trust-plugin', '--no-publish', '--threshold', THRESHOLD,
    '--model', MODEL, '--judge-model', JUDGE, '--max-cost-usd', MAX_USD_PER_CASE,
    ...(NEEDS_EDIT.has(name) ? ['--allow-tools', 'Edit', 'Write'] : []),
  ], { cwd: ROOT, stdio: 'inherit' });
  if (error) throw new Error(`Could not start Claude Code: ${error.message}`);
  return status === 0;
}

function main(args) {
  const cases = loadCases();
  const at = args.indexOf('--base');
  if (!args.includes('--all') && (at === -1 || !args[at + 1])) throw new Error('Pass --base <branch> or --all.');
  const { selected, uncovered } = args.includes('--all')
    ? { selected: cases.map(c => c.name), uncovered: [] }
    : selectCases(execFileSync('git', ['diff', '--name-only', `${args[at + 1]}...HEAD`], { cwd: ROOT, encoding: 'utf8' }).trim().split('\n'), cases);

  if (uncovered.length) console.log(`No graded case covers: ${uncovered.join(', ')}. These changes are not quality tested.`);
  console.log(selected.length ? `Cases to run: ${selected.join(', ')}` : 'No graded cases to run.');
  if (args.includes('--list')) return 0;

  const failed = selected.filter(name => {
    if (runCase(name, 1)) return false;
    console.log(`\n${name} scored below ${THRESHOLD}. Running it 3 more times to rule out chance.`);
    return !runCase(name, 3);
  });
  if (selected.length) console.log(failed.length ? `\nFailed: ${failed.join(', ')}` : `\nAll ${selected.length} passed.`);
  return failed.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
