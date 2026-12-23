#!/usr/bin/env bash
# discover.sh - facts for /crisp-agents-md. Run from the repo root. Read-only on the repo.
#
# Prints repo facts to stdout and writes the skill inventory to a temp file, whose path is on
# the "inventory:" line. Pass that path to verify.sh.
# Inventory: one skill per row, name<TAB>source<TAB>description.
# Never opens .env files. Env var NAMES come from example files only.
set -u

here=$(cd "$(dirname "$0")" && pwd)
config="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
inventory=$(mktemp "${TMPDIR:-/tmp}/agents-md-skills.XXXXXX") || exit 1
rows=$(mktemp "${TMPDIR:-/tmp}/agents-md-rows.XXXXXX") || exit 1
plugins=$(mktemp "${TMPDIR:-/tmp}/agents-md-plugins.XXXXXX") || exit 1
trap 'rm -f "$rows" "$plugins"' EXIT

# list_skills <folder> <source label>
list_skills() {
  local f name
  for f in "$1"/*/SKILL.md; do
    [ -f "$f" ] || continue
    name=$(basename "$(dirname "$f")")
    printf '%s\t%s\t%s\n' "$name" "$2" "$(grep -m1 '^description:' "$f" | cut -c14-120 | tr -d '\t\r')"
  done >> "$rows"
}

# ─── Skills ───

list_skills "$config/skills" "~/.claude/skills"
list_skills .claude/skills .claude/skills
list_skills .agents/skills .agents/skills
list_skills "$HOME/.agents/skills" "~/.agents/skills"
for f in .cursor/rules/*.md; do
  [ -f "$f" ] && printf '%s\t%s\t\n' "$(basename "$f" .md)" .cursor/rules >> "$rows"
done

# Claude Code plugins: enabled, and installed for this user or this project.
registry="$config/plugins/installed_plugins.json"
if [ ! -f "$registry" ]; then
  echo "NOTE: no $registry, so no plugin skills were looked up"
elif ! command -v node >/dev/null; then
  echo "NOTE: node is not installed, so $registry was not read and plugin skills may be missing"
elif ! node - "$registry" "$config" > "$plugins" 2>/dev/null <<'JS'
const fs = require('fs'), path = require('path');
const [registry, config] = process.argv.slice(2);
const read = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return {}; } };
const real = p => { try { return fs.realpathSync(p); } catch { return path.resolve(p); } };
const { plugins } = JSON.parse(fs.readFileSync(registry, 'utf8'));
if (!plugins || typeof plugins !== 'object') process.exit(1);
// Later files win, as in Claude Code: user, project, local.
const set = Object.assign({}, ...[path.join(config, 'settings.json'), '.claude/settings.json', '.claude/settings.local.json']
  .map(f => read(f).enabledPlugins || {}));
for (const [id, value] of Object.entries(plugins)) {
  for (const e of Array.isArray(value) ? value : [value]) {
    if (!e || !e.installPath) continue;
    if (e.projectPath && real(e.projectPath) !== real('.')) continue;
    const manifest = read(path.join(e.installPath, '.claude-plugin', 'plugin.json'));
    if (id in set ? set[id] === false : manifest.defaultEnabled === false) continue;
    const name = manifest.name || id.split('@')[0];
    // A manifest can name more skill folders than the default one.
    for (const dir of new Set(['skills', ...[].concat(manifest.skills || [])].map(d => path.join(e.installPath, String(d))))) {
      console.log(name + '\t' + dir);
    }
  }
}
JS
then
  echo "NOTE: could not parse $registry, so plugin skills may be missing"
fi
while IFS="$(printf '\t')" read -r name dir; do list_skills "$dir" "plugin:$name"; done < "$plugins"

# The skills beside this one are installed too, wherever the pack was loaded from.
pack=$(cd "$here/../.." && pwd)
if [ "$(basename "$pack")" = skills ]; then
  if [ -f "$pack/../.claude-plugin/plugin.json" ]; then
    name=$(sed -n 's/^  "name": *"\([^"]*\)".*/\1/p' "$pack/../.claude-plugin/plugin.json" | head -1)
    list_skills "$pack" "plugin:${name:-crisp}"
  else
    list_skills "$pack" "beside this skill"
  fi
fi

# One row per name, plus one per plugin that ships it (the prefix differs).
awk -F'\t' '!seen[$1 FS ($2 ~ /^plugin:/ ? $2 : "")]++' "$rows" | sort > "$inventory"

echo "inventory: $inventory"
echo "skills: $(wc -l < "$inventory" | tr -d ' ')"

# ─── Repo facts ───

echo; echo "## Default branch"
if upstream=$(git symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null); then
  printf '%s\n' "${upstream#origin/}"
else
  printf 'Provisional branch (verify before publishing): %s\n' "$(git branch --show-current 2>/dev/null)"
fi

echo; echo "## Manifests and lockfiles"
ls package.json pnpm-lock.yaml yarn.lock package-lock.json bun.lockb Makefile Cargo.toml pyproject.toml go.mod 2>/dev/null

if [ -f package.json ]; then
  echo; echo "## Scripts"
  node -e 'const s=JSON.parse(require("fs").readFileSync("package.json","utf8")).scripts||{};for(const k in s)console.log(k+"\t"+s[k])' 2>/dev/null \
    || echo "NOTE: could not read package.json"
  echo; echo "## Stack"
  node -e 'const p=JSON.parse(require("fs").readFileSync("package.json","utf8"));console.log(Object.keys({...p.dependencies,...p.devDependencies}).join("\n"))' 2>/dev/null \
    | grep -iE '^(next|react|vue|svelte|astro|vitest|jest|playwright|@playwright/test|cypress|convex|prisma|drizzle-orm|tailwindcss|typescript|eslint|@biomejs/biome)$'
fi

echo; echo "## CI workflows"
ls .github/workflows 2>/dev/null

echo; echo "## Env var names"
for f in .env.example .env.sample .env.template; do [ -f "$f" ] && grep -oE '^[A-Z][A-Z0-9_]+=' "$f"; done | tr -d = | sort -u

echo; echo "## Agent files"
ls -d AGENTS.md CLAUDE.md .crisp.md .cursor/rules 2>/dev/null
[ -f AGENTS.md ] && echo "managed blocks: $(grep -c 'crisp-agents-md:begin' AGENTS.md)"

echo; echo "## Global rule headings (other agents cannot see these)"
grep -n '^## ' "$config/CLAUDE.md" 2>/dev/null

echo
if command -v ffmpeg >/dev/null; then echo "ffmpeg present"; else echo "ffmpeg absent"; fi
exit 0
