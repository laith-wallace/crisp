# AGENTS.md template - /crisp-agents-md

Fill every `{{placeholder}}` from Step 0 facts or Step 2 answers. A placeholder with no source becomes `<!-- TODO: ... -->`. Text between `begin`/`end` markers is managed; Refresh mode rewrites only those blocks.

---

```markdown
# Agent workflow

Choose checks by risk and scope. Respect all required repository checks. Keep this file under 200 lines and link longer details.

<!-- crisp-agents-md:begin workflow -->
## Workflow

- Questions and read-only reviews require no branch, project writes or release steps.
- For edits, protect existing work. Use {{`/crisp-isolate`}} for parallel changes or when required. Reuse your assigned checkout.
- For small changes, use focused verification. For features, clarify material gaps together and follow the existing architecture. {{Optional skills: `/crisp-brief` for unresolved scope and `/crisp-structure` for shared mechanics.}}
- Exercise changed paths and failures. For APIs check contracts and permissions. {{UI only: check rendering, interaction and accessibility with `/crisp-proof` and `/crisp-a11y` where applicable.}}
{{For projects with releases, include CI, rollback and readiness checks. Omit release steps otherwise.}}
<!-- crisp-agents-md:end workflow -->

## Multi-agent rules

- Never commit directly to `{{default_branch}}`.
- Separate concurrent edits by branch. Never modify another agent’s branch, worktree or uncommitted work.
- Compare overlapping diffs before editing. Pause only conflicting changes.
- Never force-push to `{{default_branch}}`. Never plain `--force` anywhere; only `--force-with-lease`, only on your own task branch.
- {{With a lockfile only: Regenerate conflicts using the verified package manager. Never hand-merge.}}
- {{Dev server only: verify port ownership. Database only: never experiment against shared data.}}
- If a conflict cannot be resolved confidently, stop and report instead of guessing.

## Completing a task

1. Keep changes limited to the assigned task.
2. Run applicable checks and mandatory project gates. Clearly report failed or unverified assertions.
3. Provide evidence proportional to the change. Avoid capturing sensitive data.
4. Commit, push and open a PR only within the authorised scope. Verify the branch and current diff first. Report the PR URL if created.
5. Never merge with failing or pending checks. Require explicit authority for merges and external changes.

Preserve unmerged work.

<!-- crisp-agents-md:begin commands -->
## Commands & checks

| Purpose | Command |
|---|---|
| Install | `{{verified dependency setup command}}` |
| Build | `{{pm}} run build` |
| Typecheck | `{{pm}} exec tsc --noEmit` |
| Lint | `{{pm}} run lint` |
| Test | `{{pm}} run test` |
| Dev server | `{{pm}} run dev` |

{{Include Install only for verified dependency setup. Only rows whose script or tool exists. Missing rows are dropped, not invented. If none exist: <!-- TODO: no scripts found in package.json - add build and test commands -->}}
<!-- crisp-agents-md:end commands -->

## Hard invariants

{{Repo-specific rules from Step 2, then global rules that apply to this stack, each suffixed "(from global rules)". If nothing: <!-- TODO: what must an agent never do here? -->}}

<!-- crisp-agents-md:begin environment -->
## Environment quick reference

| Variable | What it is | Where it lives |
|---|---|---|
| `{{NAME}}` | {{purpose from name or comment in .env.example}} | {{.env.local / Vercel / CI secret}} |

Names only. Values are never written here. {{If no example file: <!-- TODO: no .env.example found - list required env var names -->}}
<!-- crisp-agents-md:end environment -->

## Cannot be tested locally

{{Step 2 answer, or: <!-- TODO: list what needs a deployed environment (webhooks, payment provider, email delivery) -->}}

<!-- crisp-agents-md:begin skills -->
## Skill sources

| Skill | Source |
|---|---|
| {{Only CRISP skills actually named above}} | `@laith-wallace/crisp` |
| {{other installed skill}} | {{path or package it came from}} |
<!-- crisp-agents-md:end skills -->
```
