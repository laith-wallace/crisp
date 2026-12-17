---
name: crisp-isolate
description: Create and verify a task worktree and branch. Use when isolating parallel or conflicting Git edits or cleaning up verified merged work.
metadata:
  version: "1.0.0"
  checked: "2026-11-22"
  checked-with: "claude-opus-5-5"
  author: Laith Wallace - FlowConverts
  adapted-from: michaelshimeles/skills new-feature (worktree-per-task convention)
---

# /crisp-isolate - One Task, One Worktree, One Branch

Use isolation for concurrent edits, risky changes or repository requirements. Respect an already assigned checkout. Skip for read-only work. Follow the host worktree location and registration rules. Examples assume origin/main. Substitute the actual verified remote and base throughout.

## Harness deltas - read first

| Harness | What it already does | What you still do |
|---|---|---|
| Claude Code | Creates and manages worktrees under `.claude/worktrees/<name>` and assigns the branch | Steps 1, 2, and 5. Skip 3 and 4. Keep the assigned branch name. |
| Cursor (branches named `worktree-*`) | Same | Steps 2 and 5. Keep the assigned branch and worktree. |
| Anything else | Nothing | All five steps |

## Steps

### 1. Sync

```bash
git fetch origin
git rev-parse --short origin/main      # the base you will cut from - record it
```

### 2. Scope check

```bash
gh pr list --state open --json number,title,headRefName
gh pr diff <n> --name-only              # for each open PR that sounds related
git status --porcelain                  # uncommitted work in this checkout = another agent mid-task
git worktree list                       # other agents' worktrees
```

Binary outcome:
- Zero overlap between the files your task needs and any open PR's changed files → proceed.
- On filename overlap, compare diffs and dependencies. Proceed with isolated independent edits. Pause only the affected work for conflicting changes or unclear ownership and name the conflict.
- Uncommitted work in the shared checkout that is not yours → leave it untouched, work only in your own worktree.

### 3. Name the task

`<verb-or-area>-<short-unique-suffix>`, lowercase with hyphens: `deal-filters-0816a`. The suffix makes the name unique across agents. If `git worktree add` says the name exists, pick another suffix - never force, never reuse.

### 4. Create the worktree

From the repo root:

```bash
git worktree add <worktrees-dir>/<task-name> -b <branch-prefix>/<task-name> origin/main
```

Rules:
- Use the host worktree root. For in-repo paths, verify the intended directory with `git check-ignore -- <worktrees-dir>/` before creation. If it is visible to Git, choose an external location permitted by the host.
- `<branch-prefix>` is consistent across agents (`agent/`, `feat/`, or the repo's convention).
- Verify the intended upstream base and its current commit before branching.

### 5. Enter and verify

```bash
cd <worktrees-dir>/<task-name>
git branch --show-current               # must print your branch - never main
git log --oneline -1                    # must match the origin/main sha from step 1
```

Then, inside the worktree:
- Install dependencies fresh. Worktrees do not share `node_modules` or virtualenvs.
- Confirm the runtime version the repo requires (`.nvmrc`, `.tool-versions`, `engines`) before running anything.
- Pick a dev-server port that is free, and confirm it is yours before trusting it: `lsof -i :<port>` then `ps -p <pid> -o args=`.

## Isolation receipt

Print this before writing any code. It is the deliverable of this skill:

```
## Isolated: <task-name>

Branch:     agent/deal-filters-0816a   (not main)
Worktree:   .claude/worktrees/deal-filters-0816a   (gitignored: yes)
Base:       origin/main @ 3f2a9c1
Scope:      0 open PRs touch src/routes/deals/ - checked #212, #215
Deps:       installed fresh, node 22.22.0
Port:       5174 - confirmed own process
```

Any line that cannot be filled honestly is a blocker, not a blank.

## Multi-agent rules

- Never commit to `main`. Never force-push to `main`.
- Never plain `--force` anywhere. `--force-with-lease` only, and only on your own task branch after a rebase.
- Never modify, reuse, or delete another agent's worktree, branch, or uncommitted work.
- Resolve lockfile conflicts by regenerating the lockfile, never by hand-merging it.
- Worktrees do not isolate shared resources: ports, shared databases, and caches are global. Zero schema experiments against a shared database.
- A conflict you cannot resolve with confidence → stop and report. Guessing costs more than asking.

## Cleanup after merge

Check `gh pr view <n> --json state,mergeCommit` and compare the merged result with your changes, including squash merges. Remove only your own clean worktree and branch after verifying merge, no unique work, no active users and cleanup authorisation. Preserve closed but unmerged work.

```bash
git worktree remove <worktrees-dir>/<task-name>
git branch -d <branch-prefix>/<task-name>
```

If safe deletion refuses, leave the branch intact and report why. Never force deletion.

## What comes next

`/crisp-structure` for where the code goes, `/crisp-proof --runtime` while testing it, `/crisp-proof` and `/crisp-loop` before the PR, `/crisp-unslop` on the PR text.

## Lessons

<!-- crisp:shared lessons -->
**Project memory and write scope.** This governs all logging steps, including History, Decisions and critique snapshots. Read-only work makes no project writes. Only save records when project memory is enabled by the user or project and the destination is in scope. Otherwise keep feedback in the conversation. Omit sensitive data.
- Treat existing relevant lessons as context. Current instructions and evidence take precedence.
- Save only a durable preference the user identified, never an isolated correction. In `.crisp/lessons.md`, use `- YYYY-MM-DD | <skill or all> | <context> | <testable preference>`. Avoid duplicates. Promote to shared rules only by request.
<!-- /crisp:shared lessons -->

## Next step

End the report with one line, `Next: <command> - <why>`, picked from these by what this run found. It is the report's only next-step line: where the report template above has a **Next:** field or a `Ready for /<command>` line, write this line there instead (a status line such as `Status: Ready for development` stays as it is). Where the report ends with Handover lines, put it directly above them.

- The request is vague: `/crisp-brief`
- The request is clear: the build skill for the job (see the CRISP Workflow Map)
