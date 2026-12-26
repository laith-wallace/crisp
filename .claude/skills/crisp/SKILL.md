---
name: crisp
description: "Router for the CRISP skill pack - names every skill, its pipeline stage, and when to reach for it. Use when unsure which design or workflow skill fits: 'which crisp command should I use', 'what can CRISP do', 'where do I start with this design'."
disable-model-invocation: true
metadata:
  version: "1.7.0"
---

# /crisp - Skill Pack Router

One place to find the right CRISP skill. Read the user's situation, name the matching skill, and suggest it - this router never runs the work itself.

## The pipeline (in order)

| Stage | Skill | Reach for it when |
|---|---|---|
| Isolate | `/crisp-isolate` | Isolating risky, concurrent or conflicting edits or meeting repository requirements - own worktree and branch from the verified base, scope check against open PRs, receipt before code |
| Onboard | `/crisp-teach` | Once per project - interviews you and writes `.crisp.md`, the context every other skill reads |
| Scope | `/crisp-brief` | A request is vague - converts it into a `.brief.md` with success criteria and scope boundaries |
| Research | `/crisp-research` | Before designing - competitive patterns, anti-patterns, dimension risks, writes `.research.md` |
| Research | `/crisp-study` | A URL, screenshot, or codebase has a look worth learning from - extracts its design DNA into a `DESIGN.md` with provenance. `--canvas` (formerly `/crisp-taste`) shows the look instead of describing it: palette, fonts, type scale, signature moment and key elements rebuilt as a live code canvas in the taste bank |
| Direction | `/crisp-worlds` | Nothing has a look yet - shows the category default plus 3 distinct visual worlds in a local picker; the chosen one becomes a `DESIGN.md` |
| Direction | `/crisp-brand` | A look is chosen and needs a home - asks website or app first; builds a `/brand` page, or a design system plus `design-system.html` |
| Design | `/feature-design` | Designing a new feature from a problem statement - reads `.brief.md` and `.research.md` |
| Design | `/crisp-variants` | Choosing between options for one component in real code - 3 to 5 live variants of one component behind a dev-only switcher, then deletes the losers |
| Build | `/crisp-structure` | Deciding where code goes - actions own why and when, services own how; auditing duplicated mechanics or leaky services |
| Check | `/crisp-review` | 30-second scan mid-iteration - grade A-F plus top 3 issues |
| Check | `/crisp-audit` | Full scored evaluation across all five dimensions with a prioritised action plan. `--plans` (formerly `/crisp-improve-ui`) tightens an existing surface without redesigning it - evidence-locked, writes plans to `design-plans/`. `--laws` (formerly `/crisp-ux-laws`) grounds a design argument in cognitive laws (Fitts, Hick, Miller, ...). `--calibrate` teaches the audit your own design calls and tests how often it agrees with them |
| Check | `/crisp-stress` | Worst-case data - empty, 1000 items, 200-char names, RTL, 200% zoom, 320px, slow network - with a pass/fail table |
| Ship | `/handoff` | Design has passed review - produces the developer-ready spec |
| Ship | `/crisp-loop` | Fixes should land with a measured result - review, fix P0/P1s, re-review, stop at the target grade or the cap |
| Prove | `/crisp-proof --runtime` | A change needs recorded, annotated runtime proof - not "tested locally" (formerly `/crisp-evidence`) |
| Ship | `/crisp-proof` | A PR needs before/after screenshots and a grade delta, not a sentence claiming improvement |

## Specialists (any stage)

| Skill | Reach for it when |
|---|---|
| `/crisp-live` | The user wants to click parts of their running local site and say what to change - dev-only toolbar, chips route to tune, copy, a11y and the rest |
| `/crisp-tune` | A UI is right but the tone is wrong - `bolder`, `quieter`, or `simpler`, plus variance, motion, and density dials, all on-token |
| `/crisp-design-eng` | An interaction feels janky or "off"; motion, micro-interaction, and polish decisions; Mechanical Pre-Flight Checks |
| `/crisp-copy` | Any UI wording - labels, errors, empty states, CTAs - audit or generate |
| `/crisp-a11y` | Deep WCAG 2.2 AA evaluation with code-level remediation |
| `/crisp-ai` | The feature's primary interaction is AI - chat, streaming, generative UI, agents |
| `/crisp-unslop` | Prose a person will read - landing copy, posts, docs, release notes, PR bodies - sounds like AI or needs tightening; UI strings go to `/crisp-copy` |

## Confusable pairs

| They said | Pick | Not |
|---|---|---|
| "grade this", "quick look" | `/crisp-review` | `/crisp-audit` (that is the full /50 score) |
| "that severity is wrong, learn it", "here's how I'd score this" | `/crisp-audit --calibrate` | a `## Decisions` line in `.crisp.md` (that settles a finding already raised, on one surface or all) |
| "improve this UI", "tighten it up", "find design drift" | `/crisp-audit --plans` | `/crisp-audit` alone (that scores; plans mode proves findings and writes plans) or `/crisp-redesign` (that changes identity) |
| "make it bolder", "tone it down" | `/crisp-tune` | `/crisp-redesign` (that changes identity) |
| "show me directions" before anything exists | `/crisp-worlds` | `/crisp-variants` (that varies one component in code) |
| "in the style of X", "capture the taste of" | `/crisp-study --canvas` | `/crisp-study` alone (that writes tokens, not live pieces) |
| "brand page", "design system", "showcase our components" | `/crisp-brand` | `/crisp-worlds` (that picks the look; brand builds with it) |
| "let me click on it and tell you" | `/crisp-live` | `/crisp-variants` |
| "prove it works" | `/crisp-proof --runtime` | `/crisp-proof` alone (that is before/after visuals) |
| "fix this error message" | `/crisp-copy` | `/crisp-unslop` (that is long-form prose) |
| "build a 3D website" | `/crisp-3d` | `/crisp-design-eng` (that is one effect inside a page) |
| "awwwards-level", "agency-grade site", "score my site like a jury" | `/crisp-awwwards` | `/crisp-3d` (that is a site made of one 3D scene) or `/crisp-funnel` (that is built to convert) |
| "it works but doesn't look right" | `/crisp-loop --target-image` | `/crisp-loop` grade mode (that counts faults, not looks) |

## Whole-surface work

| Skill | Reach for it when |
|---|---|
| `/crisp-redesign` | Overhauling an existing UI or site without breaking what works |
| `/crisp-audit --plans` | Tightening an existing surface without redesigning it - evidence-locked, writes plans to `design-plans/` |
| `/crisp-funnel` | Landing pages, sales pages, funnels, conversion problems - ATM methodology |
| `/crisp-awwwards` | A portfolio, studio, brand or launch site that must reach award-jury standard - chains brief, two references, an approved or delegated direction, one signature moment, a static build before motion, hardening, and a blind jury score weighted Design 40, Usability 30, Creativity 20, Content 10; `--review` scores an existing site |
| `/crisp-3d` | A whole site that is one 3D scene - chains brief, reference blend, worlds, scene plan, a target-image loop per camera stop, checks and proof |
| `/crisp-production-ready` | Pre-launch audit of the whole product - 24 lenses, HTML remediation playbook |

## Maintenance

| Skill | Reach for it when |
|---|---|
| `/crisp-doctor` | `.crisp.md` or `.crisp/config.json` might be stale, out of date, or missing fields - especially after upgrading the crisp package |
| `/crisp-agents-md` | A repo needs an `AGENTS.md` that selects checks by risk and task (the workflow file Codex, Cursor, Copilot, Gemini, and Claude Code read), or the one it has lists skills or commands that no longer exist |

If no `.crisp.md` exists yet, suggest `/crisp-teach` first - every skill above reads it.

## Always on

The design detector runs without being asked once its hooks are installed (plugin installs get them automatically; the npm installer offers them). After each UI file edit it reports only the issues that edit added. Before the agent stops, the finish gate blocks on new P0/P1 findings, on a suppression added without a reason of 12+ characters, and on more than 5 suppressions added. It blocks again while the open findings change, up to 3 rounds a turn. Run it by hand with `npx @laith-wallace/crisp detect <path>`.

Treat relevant project lessons as context and persist only authorised durable preferences. Follow each skill’s output instructions for any `Next:` line. Design skills also read `.crisp/taste-bank/` (fill it with `/crisp-study <url> --bank`, or with a live canvas from `/crisp-study <url> --canvas`). The visual map of this pipeline is `docs/workflow-map.html`.
