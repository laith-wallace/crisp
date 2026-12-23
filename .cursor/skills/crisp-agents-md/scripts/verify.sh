#!/usr/bin/env bash
# verify.sh - binary checks on a generated AGENTS.md. Run from the repo root. Writes nothing.
#
# Usage: verify.sh <inventory from discover.sh> [--before <copy of the old AGENTS.md>]
#   --before  also checks that every byte outside the managed blocks is unchanged (Refresh mode)
# Exit 0: all checks pass. 1: at least one FAIL line. 2: wrong usage.
set -u

usage() { echo "verify.sh: $1" >&2; exit 2; }

inventory=${1:-}
[ -f "$inventory" ] || usage "inventory not found: '$inventory' (run discover.sh first)"
shift
before=
while [ $# -gt 0 ]; do
  case $1 in
    --before) before=${2:-}; [ -f "$before" ] || usage "file not found: '$before'"; shift 2 ;;
    *) usage "unknown option $1" ;;
  esac
done
[ -f AGENTS.md ] || usage "no AGENTS.md here"

failed=0
fail() { echo "FAIL $1"; failed=1; }

# installed <name> [plugin] - is it in the inventory, from that plugin when one is named?
installed() {
  awk -F'\t' -v n="$1" -v p="${2:-}" '$1 == n && (p == "" || $2 == "plugin:" p) { f = 1 } END { exit !f }' "$inventory"
}

managed() { awk '/crisp-agents-md:begin/ { on = 1 } on; /crisp-agents-md:end/ { on = 0 }' AGENTS.md; }
outside() { LC_ALL=C awk '/crisp-agents-md:end/ { on = 0 } !on; /crisp-agents-md:begin/ { on = 1 }' "$1"; }

# ─── Text ───

n=$(grep -c "$(printf '\342\200\224')" AGENTS.md)
[ "$n" -eq 0 ] || fail "EM DASH: $n line(s)"

n=$(wc -l < AGENTS.md | tr -d ' ')
[ "$n" -lt 200 ] || fail "TOO LONG: $n lines, the limit is under 200"

n=$(managed | grep -c '{{')
[ "$n" -eq 0 ] || fail "UNFILLED PLACEHOLDER: $n line(s) with {{ in a managed block"

# ─── Commands ───

# The name ends at the first space, so flags do not hide it. Paths such as /api/orders do not match.
for cmd in $(grep -oE '`/[a-z0-9_-]+(:[a-z0-9_-]+)?[` ]' AGENTS.md | tr -d '`/ ' | sort -u); do
  case $cmd in
    # A teammate may have CRISP as a plugin, so the prefix is fine for any installed CRISP skill.
    crisp:crisp|crisp:crisp-*|crisp:handoff|crisp:feature-design) installed "${cmd#*:}" ;;
    *:*) installed "${cmd#*:}" "${cmd%%:*}" ;;
    *) installed "$cmd" ;;
  esac || fail "PHANTOM SKILL: /$cmd"
done

# ─── Refresh and wiring ───

if [ -n "$before" ]; then
  a=$(mktemp "${TMPDIR:-/tmp}/agents-md-a.XXXXXX"); b=$(mktemp "${TMPDIR:-/tmp}/agents-md-b.XXXXXX")
  # awk ends every line with a newline, so the last byte of each file is compared separately.
  { outside "$before"; tail -c1 "$before"; } > "$a"
  { outside AGENTS.md; tail -c1 AGENTS.md; } > "$b"
  cmp -s "$a" "$b" || { fail "OUTSIDE TEXT CHANGED: text outside the managed blocks differs"; diff "$a" "$b" | head -20; }
  rm -f "$a" "$b"
fi

if ! grep -qE '^@AGENTS\.md[[:space:]]*$' CLAUDE.md 2>/dev/null && ! [ CLAUDE.md -ef AGENTS.md ]; then
  fail "NOT WIRED: CLAUDE.md does not include @AGENTS.md"
fi

echo "lines: $(wc -l < AGENTS.md | tr -d ' ') · TODOs: $(grep -c 'TODO:' AGENTS.md)"
[ "$failed" -eq 0 ] && echo "PASS"
exit "$failed"
