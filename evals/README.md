# CRISP plugin evals

Automated eval suite for `claude plugin eval` (Claude Code v2.1.269 or later, git 2.31 or later). Format reference: https://code.claude.com/docs/en/plugin-evals

Every case is a directory holding a `prompt.md` (frontmatter = run limits, body = the prompt) and a `graders/` folder (one grader per `.md` file). Graded cases add a `case.yaml` for `context.*` fields. Cases are grouped under non-case folders:

| Folder | Cases | What it measures |
|---|---|---|
| `triggering/<case>/` | 36 | A natural request (no skill name in it) makes Claude invoke that skill. One free `tool_used: Skill` grader each |
| `negative/<name>/` | 5 | Ordinary coding requests where no CRISP skill may fire. `tool_used` with `min: 0`, `max: 0`, `arm: both` |
| `graded/<name>/` | 13 | Output quality: 8 regression fixtures from `tests/fixtures/` graded against `tests/expected/`, plus 5 `taste-*` cases graded against `skills/_shared/taste.md` |

Graded cases:

| Case | Skill | Fixture | Expected |
|---|---|---|---|
| `design-eng-janky-css` | crisp-design-eng | `janky-component.css` | `tests/expected/janky-component.md` |
| `copy-weak-strings` | crisp-copy | `weak-copy.md` | `tests/expected/weak-copy.md` |
| `unslop-slop-prose` | crisp-unslop (Detect) | `slop-prose.md` | `tests/expected/slop-prose.md` |
| `structure-duplicated-actions` | crisp-structure (Audit) | `duplicated-actions.ts` | `tests/expected/duplicated-actions.md` |
| `audit-bad-dashboard` | crisp-audit | `bad-dashboard.md` | `tests/expected/bad-dashboard.md` |
| `audit-payment-approval` | crisp-audit | `payment-approval.md` | `tests/expected/payment-approval.md` (judgement: what to leave out, and what a still image cannot show) |
| `review-bad-dashboard` | crisp-review | `bad-dashboard.md` | `tests/expected/bad-dashboard.md` (grade, slop, P0 only - review returns the top 3) |
| `decisions-suppression` | crisp-audit | `bad-dashboard.md` + `decisions/.crisp.md` | `tests/expected/decisions.md` |

Taste cases (the benchmark set). Each gives a short brief in `fixture/brief.md` and grades the output against the counted rules in `skills/_shared/taste.md`. Run them before and after any change to a skill or a shared block. A drop in pass rate means the change made the pack worse.

| Case | Skill | What it measures |
|---|---|---|
| `taste-cafe-homepage` | crisp-funnel | Invented specifics, virtue words, figure strips, contrast cap, one client detail in the hero |
| `taste-devtool-landing` | crisp-funnel | Unsourced proof figures, testimonials, two-fragment headings, stated limits |
| `taste-unslop-gen2` | crisp-unslop | Finds second-generation tells and keeps only the owner's facts |
| `taste-overcorrection` | crisp-unslop (Detect) | Finds the substitute habits that bans breed |
| `taste-feature-detail` | feature-design | Uses the client's own terms; a real empty state |

Each regression case (the 8 non-taste graded cases) has a `skill-fired` indicator, `llm` rubrics for the must-find lists (split into chunks of 3 to 5 items so the judge stays stable), `llm` rubrics for the must-not-flag / fabrication checks, and, where an output is binary, free `regex` graders (pre-flight FAIL lines, `Grade: D`, `Suppressed by decisions: 1`, the Self-audit line, the Evidence line).

Fixtures are copies. Seven cases read theirs from a read-only `fixture/` folder (`context.add_dirs`). `decisions-suppression` needs `.crisp.md` at the project root, so its `fixture.sh` scaffold writes both files into the workspace; it only runs with `--scaffold`. If you change a file in `tests/fixtures/`, copy it into the matching `graded/*/fixture/` folder and the heredocs in `graded/decisions-suppression/fixture.sh`.

## Run it

All commands run from the repo root (the folder holding `.claude-plugin/plugin.json`).

```bash
# Whole suite, with the no-plugin baseline (default 3 runs per arm)
claude plugin eval . --scaffold --max-cost-usd 25

# One case, one arm, one run - the cheap way to iterate
claude plugin eval . --case crisp-copy --runs 1 --ablation none

# Only the free-graded triggering cases (no judge calls)
claude plugin eval . --tag triggering --ablation none

# Only the graded fixture cases
claude plugin eval . --tag graded --scaffold

# CI
claude plugin eval . --scaffold --trust-plugin --json results.json \
  --threshold 0.8 --model claude-sonnet-5 --judge-model claude-haiku-4-5 \
  --no-publish --max-cost-usd 25
```

`--case` matches the case name, which is the case's directory name (for example `crisp-copy`, `json-to-yaml`, `audit-bad-dashboard`). The first run in a terminal asks `Trust this plugin directory?`; answer `y`, or pass `--trust-plugin` in CI.

To also check that `decisions-suppression` never writes to `## Decisions`, grant edits for that run: `claude plugin eval . --case decisions-suppression --scaffold --allow-tools Edit Write`. Without the grant the `decisions-log-untouched` and `no-file-edits` graders pass trivially.

## On GitHub

`.github/workflows/evals.yml` runs on every pull request that changes `skills/` or `evals/graded/`. It picks the graded cases tagged with the changed skills, runs each once, and runs a failing case 3 more times before it fails the check. It names any changed skill that no graded case covers. Start it by hand from the Actions tab to run all 13.

It needs an `ANTHROPIC_API_KEY` repository secret. Without one it shows a warning and tests nothing.

```bash
# See what a branch would run, free
node scripts/eval-changed.mjs --base main --list

# Run it
node scripts/eval-changed.mjs --base main
```

## Cost

Every agent run and every `llm` judge vote is a real model call on your account. The full suite is 54 cases x 3 runs x 2 arms = 324 agent runs, plus 3 judge votes per `llm` grader per run (57 `llm` graders across the 13 graded cases: 32 in the regression cases, 25 in the taste cases). Triggering and negative cases use only free graders, so they cost just their agent runs. Set `--max-cost-usd` as a ceiling, use `--ablation none` to halve the cost when you don't need the delta, and use `--runs 1` while iterating (then confirm at 3 runs). Results land in `evals/results/<timestamp>/` (git-ignored).

## After a run

Two scripts read a results folder. Neither depends on an exact result schema: `scripts/eval-results.mjs` documents what they assume and skips what it cannot read.

```bash
# Per-model detector hits in the no-plugin arm: how the slop-tells overlays get confirmed
node scripts/slop-harvest.mjs evals/results/<timestamp>
node scripts/slop-harvest.mjs --json evals/results/<timestamp> > harvest.json

# Same-prompt gallery, without vs with CRISP (add evals/results/<timestamp>/grades.json for grades)
node scripts/gallery.mjs evals/results/<timestamp> --out gallery
```

## Known gaps

- `crisp` (router) sets `disable-model-invocation: true`, so Claude cannot pick it on its own. Its triggering case is tagged `model-invocation-disabled` and will score 0 until that flag changes. It stays in the suite as a record of the intended trigger phrasing.
- `crisp-teach` no longer sets the flag, so its triggering case is a normal case and should pass.
- `crisp-study`, `crisp-tune`, `crisp-stress`, and `crisp-variants` are tagged `new-skill` so they can be run on their own while their descriptions settle.
- `crisp-study-canvas`, `crisp-proof-runtime`, `crisp-audit-plans` and `crisp-audit-laws` are second cases for the merged skills (`crisp-audit-calibrate` is one for calibrate mode): the old `/crisp-taste`, `/crisp-evidence`, `/crisp-improve-ui` and `/crisp-ux-laws` requests must now pick `crisp-study`, `crisp-proof` and `crisp-audit`.
- `crisp-study` and `crisp-variants` need network or write access to do their work. Their triggering grader only checks that the skill was chosen, so no grant is needed.

## Add a case

1. Pick the group: `triggering/`, `negative/`, or `graded/`. Create `evals/<group>/<case-name>/`.
2. Write `prompt.md`. Copy the frontmatter from a sibling case. Phrase the body the way a user would type it and never name the skill. Every key must be a documented field (`name`, `description`, `tags`, `plugins`, `runs`, `expected_outcome`, `model`, `max_turns`, `timeout_seconds`, `allowed_tools`, `append_system_prompt`, `env`); an unknown key fails the case.
3. Add at least one file under `graders/`. A case with no grader fails to load.
   - Skill fired: `type: tool_used`, `tool: Skill`, `input_match: '"skill"\s*:\s*"(?:[\w-]+:)?<skill-name>"'`. This is an indicator only in two-arm runs.
   - Must not fire: the same with `min: 0`, `max: 0`, `arm: both`.
   - Must find / must not flag: `type: llm`, body = concrete PASS and FAIL conditions. Keep each rubric to five items or fewer.
   - Exact output: `type: regex`, `pattern`, `flags: i` (inline `(?i)` is not supported), `match: not_contains` for absence.
4. Fixtures: put files in `<case>/fixture/` and add a `case.yaml` with `schema_version: "1.1"`, `name: <case-name>`, and `context: { add_dirs: [fixture] }`. If the file must sit in the workspace itself, use `context.scaffold_script` instead (runs only with `--scaffold`).
5. Run it alone: `claude plugin eval . --case <case-name> --runs 1 --ablation none`, read the report, then confirm at the default 3 runs.
