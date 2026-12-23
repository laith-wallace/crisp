---
name: crisp-agents-md
description: Generate or refresh a repo's AGENTS.md - the workflow file every coding agent reads before it touches the code. Discovers the installed skills and the repo's real facts (scripts, stack, CI, env var names), maps them onto the CRISP workflow chain (Isolate, Scope, Build, Prove, Ship, Write), and writes managed sections it can regenerate later without touching hand-written rules. Use for 'write an AGENTS.md', 'agent workflow file', 'set this repo up for agents', or when skills changed and the table is stale.
metadata:
  version: "1.0.2"
  checked: "2026-12-23"
  checked-with: "claude-opus-5-6"
  author: Laith Wallace - FlowConverts
  inspired-by: michaelshimeles/skills AGENTS.md (workflow-beats structure)
---

# /crisp-agents-md - Your AGENTS.md, Generated From Facts

`AGENTS.md` is the file Codex, Cursor, Copilot, Gemini CLI, and Claude Code (through a one-line `@AGENTS.md` include in `CLAUDE.md`) read at the start of every session. It tells an agent how work moves through this repo: which skill runs at each beat, which checks must pass, what it must never do. A stale or generic one is worse than none, because agents follow it.

This skill writes one from evidence. It never invents a command, a skill, or a rule. Everything it cannot find becomes a marked TODO that the summary lists.

Load `.crisp.md` if it exists. Its product context, register, and History feed the Build and Prove beats.

## Modes

Infer the mode from the file system. Declare it in one line and proceed.

| Mode | Trigger | Deliverable |
|---|---|---|
| **Create** | No `AGENTS.md` at the repo root | A complete `AGENTS.md` plus the `CLAUDE.md` include line |
| **Refresh** | `AGENTS.md` exists with managed markers | Managed sections regenerated, hand-written text untouched, a diff summary |
| **Adopt** | `AGENTS.md` exists without managed markers | Managed sections appended below the existing text, nothing above them edited |
| **Check** | "is my AGENTS.md stale?", "check", "dry run" | A drift report. Zero writes to AGENTS.md or the repo, apart from the History line below and a `.crisp/lessons.md` line after a user correction. |

## Step 0 - Discover (facts, never questions)

Run before writing anything. Every fact below is looked up, not asked for. From the repo root, run the script in this skill's folder:

```bash
bash <this skill's folder>/scripts/discover.sh
```

It prints the repo facts (default branch, scripts, stack, CI, env var names, agent files) and an `inventory:` line. That path is a temp file holding every skill an agent here can call, one per row: name, source, description. Keep the path; Step 5 needs it.

- Skills come from the user and project skill folders, from enabled Claude Code plugins that apply to this repo, and from the pack this skill was loaded from.
- `NOTE:` lines mean part of the lookup did not run, for example a plugin registry that is missing or cannot be parsed. Carry on and repeat each one in the summary.

Never open `.env`, `.env.local`, or any file that holds values. Names come from example files only. If no example file exists, the Environment section becomes a TODO.

## Step 1 - Select checks by task

Generate a conditional workflow from the template. Keep repository-required protections. Include only installed skills relevant to the project. Substitute plain actions when unavailable. For a question, answer without edits. For small edits, prefer targeted checks. Test changed behaviour and edge cases for features. Add visual and accessibility checks for UI and exercise contracts for APIs. Reserve release checks and publication for authorised releases. Use recording only when needed and allowed, with screenshots as an alternative when appropriate.

## Step 2 - Ask only for decisions

Batch only unresolved material decisions from Step 0.

1. "What must an agent never do in this repo?" Skip if `CLAUDE.md`, `.cursor/rules`, or the global rules already list hard invariants for this stack.
2. "What cannot be tested locally?" Skip if the repo has no external services (no env names ending in `_URL`, `_KEY`, `_SECRET`, `_TOKEN`).

If the user says "just write it", skip both and mark the sections as TODO.

## Step 3 - Write from the template

Use `references/template.md`. It has fixed sections and managed blocks. Managed blocks sit between markers and are the only text Refresh mode may rewrite:

```
<!-- crisp-agents-md:begin skills -->
...
<!-- crisp-agents-md:end skills -->
```

Managed blocks: `workflow`, `commands`, `environment`, `skills`. Everything else is written once in Create mode and belongs to the user afterwards.

Binary rules. Each is checked in Step 5:

1. Zero em dashes in the file. Use " - " or end the sentence.
2. Every `/skill-name` mentioned exists in the Step 0 inventory. No phantom commands.
3. Every command in Commands & checks exists in `package.json` scripts, a `Makefile` target, or is a bare tool the lockfile proves is installed (for example `tsc --noEmit` when `typescript` is a dependency). Quote the exact invocation with the repo's package manager.
4. Env vars appear as names only. Zero values, zero example values.
5. File length under 200 lines. Agents load this every session. Long material goes in a linked doc, not here.
6. Every gap is written as `<!-- TODO: what is missing -->` and listed in the summary. Zero unmarked placeholders such as "list commands here".
7. Global rules pulled from `~/.claude/CLAUDE.md` are summarised into Hard invariants only when they apply to this repo's stack (a Next.js rule does not enter a Rust repo), and are marked `(from global rules)` so the user knows other agents now see them too.
8. Preserve existing user-owned sections and safety checks. On creation omit template examples irrelevant to this stack. Mark unverified defaults explicitly.

## Step 4 - Wire into Claude Code

Claude Code reads `CLAUDE.md`, not `AGENTS.md`. Make both agents see one file:

- No `CLAUDE.md`: write one containing the single line `@AGENTS.md`.
- `CLAUDE.md` exists without that line: append it under a blank line.
- `CLAUDE.md` already includes it: do nothing and say so.

Never move existing `CLAUDE.md` content into `AGENTS.md`. That is the user's call.

## Step 5 - Verify

```bash
bash <this skill's folder>/scripts/verify.sh <inventory path from Step 0>
```

In Refresh mode add `--before <the saved copy>`.

It exits 0 with `PASS`, or prints one `FAIL` line per problem: em dashes, a command that is not installed (with or without flags, with or without a plugin prefix), a leftover `{{placeholder}}`, 200 lines or more, `CLAUDE.md` not wired, or text changed outside the managed blocks. The last line gives the TODO count, which must match your summary.

Any failure: fix and re-run. Do not deliver with a `FAIL` line, with one exception: in Refresh and Adopt mode, a `FAIL` caused by hand-written text outside the managed blocks is reported to the user, not fixed. In Check mode, report the `FAIL` lines as the drift and fix nothing.

## Refresh mode

1. Save a copy first: `cp AGENTS.md "$(mktemp)"`, and note the path for `--before` in Step 5.
2. Re-run Step 0.
3. Rebuild only the four managed blocks.
4. Diff the old and new block contents. Report added skills, removed skills, changed commands.
5. Text outside the markers is never touched, even when it is wrong. Report what looks wrong instead: "Hard invariants mentions `npm test` but the script is now `pnpm test`."

## Output

```
## AGENTS.md: [Create / Refresh / Adopt / Check] - [repo name]

**Stack:** [package manager] · [framework or "none detected"] · [test runner] · CI: [yes / no]
**Skills wired:** [installed skills used] · [applicable tasks using plain instructions]
**Written:** AGENTS.md ([N] lines) · CLAUDE.md [created / include appended / already wired]

**Lookup notes** (omit if none)
- [each NOTE: line from Step 0]

**TODOs left in the file** (omit if none)
- Environment: no .env.example found
- Untestable locally: not answered

**Managed block changes** (Refresh only)
- skills: +crisp-unslop, -greploop
- commands: `npm run build` → `pnpm build`
```

Zero TODOs and zero changes are valid results. Say so in one line.

## Examples of good vs weak output

**Weak:** A Ship beat that says "Run `/crisp-loop` until grade A" in a repo where the pack is not installed. The agent will try, fail, and improvise.
**Good:** "When PR creation is requested, open the PR with before and after evidence in the body. Present the PR URL." Plain, true, followable.

**Weak:** `DATABASE_URL=postgres://user:pass@host/db` in the Environment section.
**Good:** `DATABASE_URL` - Postgres connection, set in Vercel, never committed.

**Weak:** Copying the whole global CLAUDE.md into Hard invariants for a Python CLI repo.
**Good:** Two lines: "Never return raw error objects from an endpoint (from global rules)" and "Run `npm audit` before deploy (from global rules)", because only those apply.

## Longitudinal tracking

After delivery, append one line to the `## History` section of `.crisp.md` if it exists. Get the date from `date +%Y-%m-%d`, never from memory:

```
- [YYYY-MM-DD] | /crisp-agents-md | [Create/Refresh/Adopt/Check] | AGENTS.md | [N] applicable skills wired, [N] TODOs
```

## Lessons

<!-- crisp:shared lessons -->
**Project memory and write scope.** This governs all logging steps, including History, Decisions and critique snapshots. Read-only work makes no project writes. Only save records when project memory is enabled by the user or project and the destination is in scope. Otherwise keep feedback in the conversation. Omit sensitive data.
- Treat existing relevant lessons as context. Current instructions and evidence take precedence.
- Save only a durable preference the user identified, never an isolated correction. In `.crisp/lessons.md`, use `- YYYY-MM-DD | <skill or all> | <context> | <testable preference>`. Avoid duplicates. Promote to shared rules only by request.
<!-- /crisp:shared lessons -->

## Next step

End the report with one line, `Next: <command> - <why>`, picked from these by what this run found. It is the report's only next-step line: where the report template above has a **Next:** field or a `Ready for /<command>` line, write this line there instead (a status line such as `Status: Ready for development` stays as it is). Where the report ends with Handover lines, put it directly above them.

- No `.crisp.md` yet: `/crisp-teach`
- Otherwise: back to the task
