# Changelog

All changes to `@laith-wallace/crisp` are documented here.

Versioning:
- **MAJOR** — Framework change: new/removed CRISP dimensions, breaking change to `.crisp.md` format
- **MINOR** — New skill added, new agent platform supported, new CRISP extension
- **PATCH** — Benchmark updates, copy fixes, content clarity improvements

Severity language matches the CRISP framework: P0 (breaking) / P1 (significant) / P2 (improvement) / P3 (polish).

---

## [Unreleased]

### Next - /crisp-audit 2.1.0, /crisp-review 1.5.0: judgement layer
The audit already had countable scores and an evidence gate. This adds the parts that decide what a finding is worth, and a way to test that against a person.
- **P1** New shared block `judgement.md` in both skills: frame the task (who, how often, what a mistake costs) before rating, read the team's judged examples, then challenge every P0 and P1 once before scoring. A downgrade needs evidence. Frequency and cost never lower a blocker, a data or money loss, or an accessibility failure.
- **P1** `/crisp-audit` marks a dimension `Not tested` when the target cannot show it (speed and hover in a still image). The total then covers tested dimensions only and the grade is the P0/P1 count grade, marked provisional. The shared grade scale is unchanged, and fully tested targets score as before. History writes `n/t` for an untested dimension.
- **New** `/crisp-audit --calibrate` (`references/calibrate-mode.md`) records the user's scored screens, corrections and real outcomes in `.crisp/judgement/`, and measures agreement on held-out screens and spread over repeat runs. It ships empty: no scores or rules are invented for the user. A rule needs two corrections with the same reason and the user's approval.
- **P2** Permanent pattern ids on every fail indicator (`C-01` to `P-04`), so findings can be counted across audits and matched between runs.
- **P2** Audit reports gain a task line, a challenge count, one named trade-off, a prediction with the check that would confirm it on each P0 and P1, and **Since Last Audit** (Fixed, Partly fixed, Open, Not re-tested) when an earlier snapshot exists.
- **P2** Client reports get the challenge from a fresh sub-agent. Other runs do it inline, so a normal audit does not pay for a second context.
- New graded case `audit-payment-approval` and triggering case `crisp-audit-calibrate`.
- Not yet run against `evals/graded`: run `audit-bad-dashboard`, `decisions-suppression`, `review-bad-dashboard` and `audit-payment-approval` before merging.

### Next - /crisp-agents-md 1.0.2: discovery and Verify fixes
- **P1** Discovery finds skills installed through a Claude Code plugin, so a plugin-only install no longer reports real commands as phantoms. It skips plugins that are switched off or belong to another project, and carries on with a note when the plugin registry is missing or broken.
- **P1** The phantom check reads commands with flags (`/crisp-ghost --runtime` used to pass) and accepts the plugin prefix (`/crisp:crisp-loop`).
- The inline bash moved to `scripts/discover.sh` and `scripts/verify.sh`, which use `mktemp`. On Refresh, `verify.sh --before <old copy>` fails if any byte outside the managed blocks changed.
- **Not shipped:** a four-lane workflow with "Done when" lines. It tied with the current workflow text in the rollout test, so the text stays as it is.

### Next - /crisp-audit 2.0.0: /crisp-improve-ui and /crisp-ux-laws folded in, 33 skills to 31
- **P1 (breaking command names)** `/crisp-improve-ui` is now `/crisp-audit --plans`. Its whole skill moved to `skills/crisp-audit/references/plans-mode.md` and its plan template to `skills/crisp-audit/references/plan-template.md`. The ten boundaries are unchanged: read-only on product source, no scores, plans only under `design-plans/`.
- **P1 (breaking command names)** `/crisp-ux-laws` is now `/crisp-audit --laws`. Its content moved whole to `skills/crisp-audit/references/ux-laws.md`. A full audit now also reads that file after Step 3 and names the law behind a violation where one applies.
- `/crisp-audit` gets a **Three modes** table at its top and its description carries the old trigger phrases. Nothing was cut from either moved skill except their copies of the shared Taste, Lessons, Decisions and slop-tells blocks, which the audit already holds. `.crisp.md` History lines from plans mode now read `/crisp-audit --plans`; the drift trend still counts older `/crisp-improve-ui` lines.
- Router, README, workflow map, `/crisp-tune`, `/crisp-live`, `/crisp-brand`, `/crisp-proof`, `/crisp-awwwards` and the shared-block table point at the new commands. `npm run install-global` removes its own links to the two retired names. The two old triggering evals became `crisp-audit-plans` and `crisp-audit-laws`.
- **Not changed:** `tutorials/ux-laws-for-interface-design.md` still names `/crisp-ux-laws` and links to `/skills/crisp-ux-laws`, because it is published content tied to a live URL.
- Not yet run against `evals/graded`; run `audit-bad-dashboard` and `decisions-suppression` before and after, since the audit skill itself changed.

### Next - /crisp-study 2.0.0, /crisp-proof 2.0.0: two merges, 35 skills to 33
- **P1 (breaking command names)** `/crisp-taste` is now `/crisp-study --canvas`. Its whole skill moved to `skills/crisp-study/references/canvas-mode.md` and its runtime to `skills/crisp-study/canvas/`. `--refine`, `--slug` and `--out` work as before, and the `crisp taste` CLI keeps its name. `/crisp-study`'s description carries the old trigger phrases, and a new **Two outputs** table at its top routes between the token file and the canvas.
- **P1 (breaking command names)** `/crisp-evidence` is now `/crisp-proof --runtime`. Its whole skill moved to `skills/crisp-proof/references/runtime-mode.md` and the recorder to `skills/crisp-proof/scripts/evidence.sh`. `/crisp-proof`'s description carries the old trigger phrases, and a new **Two kinds of proof** table routes between before/after pairs and a recorded run.
- Nothing was cut from either moved skill except their copies of the shared Taste, Lessons and Handover blocks, which the parent skill already holds. `.crisp.md` History lines written by canvas and runtime runs now read `/crisp-study --canvas` and `/crisp-proof --runtime`; older lines keep the old names.
- **Upgrade note:** an install made before this change may still hold `crisp-taste/` and `crisp-evidence/` folders. `npm run install-global` now removes its own links to those two names (`scripts/install.mjs`, a `RETIRED_INTO` table); a copied folder or a plugin install has to be removed or updated by hand, so the old commands do not shadow the merged ones. An `AGENTS.md` written by `/crisp-agents-md` names `/crisp-evidence`; re-run it to refresh.
- Router, README, workflow map, `/crisp-agents-md` and its template, `/crisp-isolate`, `/feature-design`, `/crisp-awwwards` and the shared-block table point at the new commands. The two old triggering evals became `crisp-study-canvas` and `crisp-proof-runtime`, which now expect the merged skills.

### Next - /crisp-awwwards 1.0.0 (new), /crisp-3d 1.0.1
- **New** `/crisp-awwwards` builds or scores a website to award-jury standard as one chain: `/crisp-brief`, 2 references, a six-line direction (Product, Concept, Character, World, Moment, Signature detail) the user approves, `DESIGN.md` tokens, one signature moment specified in `.crisp/awwwards/signature.md` with a phone and a still version, a complete static build shown before any motion, motion on one scroll engine, a craft pass, hardening against budgets set in Phase 3 (LCP 1.8s target and 2.5s floor on a throttled phone profile, CLS, INP, first view weight), then a fresh judge scoring Design 40%, Usability 30%, Creativity 20%, Content 10% from `references/jury-sheet.md`, with caps for invented proof, missed floors and template pages. Stops at a weighted 7.0 with Usability at 7, the round cap, or `CONCEPT CEILING` when Creativity stays under 6. `--review` scores an existing site and changes no files. `references/build-rules.md` holds the type, scroll, split-text, canvas and honest-material rules. The score is a prediction and the skill never calls a result award-winning. Not yet run against `evals/`; the triggering case is added but unrun.
- Ideas only, rewritten, no code or text taken: SandroHub013/awwwards-skill, MengTo/Skills build-awwwards-quality-sites, Ga14ctic/awwwards-skill, Z4YT0N/awwwards-skill, and unslop by Damir Sokolovsky (@heydamir, github.com/heydamir/unslop, CC BY 4.0).
- **P2** `/crisp-3d` 1.0.1: the "awwwards-level site" trigger moved to `/crisp-awwwards`, and both skills name each other in their not-for lists, so a premium site that is not one 3D scene no longer routes to the 3D chain.

### Next - /crisp-taste 1.0.0 (new), `crisp taste` CLI
- **New** `/crisp-taste` turns one reference (URL, image, video, app, PDF, object, code) into a canvas of live code pieces in `.crisp/taste-bank/<slug>/`: Source, Palette, Fonts, Type scale, Signature, the medium's own elements with their states, and an Application piece the source never had. A header holds 4 to 12 role-named `--taste-*` values and 3 to 6 one-line rules, each with a number and no coordinates. `--refine` saves versions (v1, v2 ...) with a `decisions.md` that binds later versions, and with no request it uses the source as the brief. Idea from ibelick/skills extract-taste and refine-taste; no code or text taken.
- **New** `crisp taste init|site|image|pick|crop|check`. `site` captures desktop and phone screens, first-screen hover pairs with what changed, and a digest of type, ink, fills, edges, spacing, transitions and keyframes in use. `image` gives a palette with shares and a labelled grid. `check` runs file checks (required pieces, widths, rules, repeated lines, pictures, reduced motion, focus styles) and rendered checks per piece at rest (fonts loaded, console errors, content cut off, text against the frame, grey boxes), with per-piece shots for comparison.
- **New** `skills/crisp-taste/canvas/canvas.js`: pannable, zoomable board; each piece in its own shadow root; drag to move, click a name to copy, Pause motion, `?solo=<id>`, and a version strip in refine mode.
- **P3** `render-check.mjs` exports `loadPlaywright` and `launch` for reuse.

### Next - /crisp-audit 1.5.0 (pack version not bumped yet)
Source: "Unhobbling agent harnesses" (claude.dev, 8 Dec 2026). Not yet run against `evals/graded`; run `audit-bad-dashboard` and `decisions-suppression` before and after, and compare score and cost.
- **P1** `/crisp-audit` no longer mandates two sub-agents on every run. It splits Assessment A and B only when independence is at risk (this session built the target, or the codebase would crowd out the design review). Otherwise both run in one context with a new `Method: single-context (<reason>)` header. `DEGRADED` now means a split was called for and could not run. This relaxes the earlier two-sub-agent mandate; revert this bullet's change if the graded evals drop.
- **P2** `/crisp-audit` Step 0 Slop Check is scoped by target: full for screenshots, Figma links and descriptions; for live code it judges only what the detector can't settle, instead of repeating the scan by hand.
- **P2** `/crisp-audit` Emotional Journey moved to `references/flow-checks.md` and runs only when the target has a high-stakes moment; otherwise the output carries one `n/a` line. Benchmark list cut to names plus one instruction.

### 1.15.0 - workflow system: taste rules, finish gate, lessons, Next lines, taste test set, /crisp-brand 1.0.0 (new)
- **New** `/crisp-brand` asks one question first, website or app, and never guesses. Website: a `/brand` page in the project's stack (logo with clear space and minimum size, colour swatches with contrast and AA pass or fail, type specimens, voice, buttons), reading the project's tokens with zero typed values. App: a tokens file, the core components with every state, and a self-contained `design-system.html` whose token count must equal the token file's. Reads DESIGN.md from /crisp-worlds or /crisp-study; stops with `NO TOKENS` rather than inventing a brand. Listed in the router, README and workflow map; /crisp-worlds and /crisp-study route to it.
- **New** shared block `taste.md` in 17 design and copy skills (/crisp-3d gets it later): 7 counted taste rules (one client detail per screen, real material first, one system, one bold move per screen, structure that says something true, motion that answers the user, read the taste bank), a table of second-generation copy tells with limits, and an over-correction table. Ideas from Leonxlnx/taste-skill (MIT), rewritten; no text taken.
- **New** shared block `lessons.md` in every skill but the router and /crisp-3d (it gets it later): read `.crisp/lessons.md` before starting, log one counted rule per user correction, flag a rule for promotion after 3 repeats.
- **New** shared block `finish-check.md` in /feature-design, /crisp-funnel, /crisp-redesign, /crisp-tune, /crisp-variants, /crisp-live: run `crisp render-check` at 1280 and 375 before reporting done, fix overflow and cut text in up to 3 rounds, report `untested` with the reason when it cannot run.
- **P1** The Stop hook is now a finish gate: it also blocks a suppression added without a reason of 12+ characters (inline or in `.crisp/config.json`) and more than 5 suppressions added; it blocks again while the open findings change, up to 3 rounds a turn, and passes a repeat stop with unchanged findings so the agent can explain them.
- **P2** Every skill but the router and /crisp-3d ends with a `Next:` line picked from its own short list (/crisp-review and /crisp-audit keep their routing tables) and carries `metadata.checked` and `metadata.checked-with`, so stale skills show after a model change.
- **P2** `/crisp-study --bank` saves a reference into `.crisp/taste-bank/` with a one-line check of what it does best.
- **P2** Five graded taste cases in `evals/graded/taste-*`: the benchmark to run before and after any skill change.
- **P3** `docs/workflow-map.html`: the pipeline as a page, by stage and by track (client feature, website). /crisp router points to it; `docs/` now ships in the npm package.
- **Review fixes:** finish check saves screenshots (`--shots .crisp/render`) and names exit 1; taste rules 1 to 7 apply to rendered UI only and a skill's stricter limit wins; `.crisp/lessons.md` is writable from read-only skills; broad config ignores need the user's OK instead of a reason; the gate never re-blocks when its state cannot be saved; every Next list matches its report template and covers every stop reason; `/crisp-study --bank` has a full procedure.

### 1.14.0 - /crisp-3d 1.0.0 (new), /crisp-loop 1.2.0, /crisp-research 1.2.0, /crisp-proof 1.2.0, /crisp-worlds 1.1.0, /crisp 1.6.0
- **New** `/crisp-3d` runs an immersive 3D site as one chain: brief, two references blended into one concept, a scene plan (scroll moves the camera between chapter stops, a medium chosen per object, light and frame budgets), build, a target-image loop per camera stop, render, frame-time and accessibility checks, then proof. `references/3d-build-rules.md` holds the medium table, light order, frame-time rules and known traps.
- **P1** `/crisp-loop` gains target-image mode (`--target-image`, `--target-score`, `--time-box`): a generated or supplied target from the same camera, a fresh judge that sees only the target and the capture and scores out of 10, and stops on score, cap, time box or a stall under 0.25 over 3 rounds. Idea from the dream-loop workflow; no code taken.
- **P2** `/crisp-research` uses the Mobbin connector first when connected, requires screenshots for any `[verified via search]` pattern, adds a 3D / Immersive feature type, and writes a `REFERENCE BLEND` block (one idea from each of 2 references, one concept line).
- **P2** `/crisp-worlds` takes `--refs` or the `REFERENCE BLEND` block and carries one idea from each reference into the recommended direction.
- **P2** `/crisp-proof` captures 3D and canvas pages per camera stop from the same camera with time frozen, waits for a ready signal, and adds frame-time and target-score rows.
- **P3** `/crisp` router lists `/crisp-3d` and two new confusable pairs.

### /crisp-brief 1.4.2, /feature-design 1.3.2 (status and headless fixes)
- **P2** A new `Check:` line records what ran (cold read, self-check, or skipped). `Status: Stress-tested` is set only after a cold read, and `Draft - confirmation pending` survives the check.
- **P2** `/crisp-brief` headless runs no longer wait on interview answers: inferred answers go under Open Questions as assumptions.
- **P2** `/feature-design` uses the chosen brief in Step 0 and Step 1, and the cold-read prompt drops the brief sentence when there is no brief.

### /crisp-brief 1.4.1, /feature-design 1.3.1, /handoff 1.1.4 (cold-read fixes)
- **P1** "Keep both" wrote `.brief-<slug>.md` or `.feature-design-<slug>.md`, but the cold read and `/handoff` still read the default filename, so the new file was never reviewed or handed off. The cold-read prompts now take the path actually written, `/feature-design` asks which brief when several exist, and `/handoff` asks which spec when several `.feature-design*.md` files exist.
- **P2** The `/feature-design` cold read now includes `.research.md`, so it judges the design against the same evidence.
- **P2** `/crisp-brief` reports the check that actually ran (cold read, self-check, or skipped) instead of always saying "stress-tested".
- **P2** Headless runs: the Readiness Gate writes a draft marked "confirmation pending" when no reply is possible, instead of writing nothing.

### /crisp-brief 1.4.0, /feature-design 1.3.0, /handoff 1.1.3 (codebase-aware cold reads, invariants)
- **P1** Cold readers in `/crisp-brief` and `/feature-design` may now search and read the codebase, read-only. The contrarian lens names the file when an existing component already does the job, which it could only guess at before.
- **P1** `/feature-design` adds Invariants (rules that must hold on every path, written so a test can check them) and Critical Journeys (2-5 end-to-end paths with pass conditions). It searches the code for reuse and business rules before designing. The cold read gains a seventh lens that checks flow steps and current code against the invariants.
- **P2** `/crisp-brief` searches for earlier briefs, specs, and plans for the same feature before asking anything, and critiques what it finds first.
- **P2** `/handoff` copies Invariants into Edge Cases and Critical Journeys into acceptance checks.

### /feature-design 1.2.0 and /handoff 1.1.2 (cold-read stress test)
- **P1** `/feature-design` now writes `.feature-design.md` instead of leaving the spec in chat only, and runs the same Cold-Read Stress Test as `/crisp-brief`: one isolated sub-agent reads the spec, brief, and `.crisp.md` and reports findings in six lenses (build start, brief trace, missing states, weak decisions, contrarian, contradictions).
- **P2** `/handoff` reads `.feature-design.md` when present and carries its `(cold read)` Open Questions into the spec.

### /crisp-brief 1.3.0 (cold-read stress test)
- **P1** New Cold-Read Stress Test: after writing, one isolated sub-agent reads only `.brief.md` and `.crisp.md`, with nothing from the interview, and reports findings in five lenses (cold start, testability, contrarian, missing states, contradictions) at P0-P2. Findings are fixed, put to the user, or logged as `(cold read)` Open Questions. Adapted from the Goldfish review in the Elephant-Goldfish Model.
- **P1** New Readiness Gate: the brief is restated as a 2-3 sentence hypothesis and confirmed before it is written.
- **P2** Intake asks how people handle the problem today and where that breaks down. Template gains "Where that breaks" and "Reuse checked".
- **P2** New Stance section: critique first, no praise, the strongest case against building it. Two new sharpening patterns: an existing component already covers it, and success criteria only the requester could judge.

### /crisp-funnel 2.2.0 (client look, award bar)
- **P1** Builds kept coming out in CRISP near-black and lime. Build mode told the agent to keep the kit tokens and "not restyle", and the kit ships in the CRISP brand skin. The kit is now structure only: every client build swaps the colour, font and radius tokens.
- **P1** New `references/art-direction.md`: scene sentence, concept and signature moment; nine named aesthetic lanes; palette taken from the client; banned defaults (black and acid green, black and one neon, purple-blue gradient, cream and generic sans); a cross-project log at `~/.crisp/art-direction-log.md` so each build differs from the last 5 on 2 of 4 axes; pre-flight D1-D6.
- **P1** Every build now runs the Award Pre-Flight (A1-A10) from `/crisp-design-eng`, and benchmarks the look against Awwwards winners in the client's category.
- **P2** Page furniture added to `landing-page-and-copy.md`: meta and share tags, canonical, keyword slug, a real product visual, and a legal footer (UK company details).
- **P2** Build target: Next.js, Tailwind and shadcn/ui when the page goes into a codebase. Critique mode flags a generic look as P1.

## [1.13.0] - 2026-11-02

Lessons from benjitaylor/skills stageshow (MIT): judge the drawn frame, not the code; a reviewer who did not build the change; say what you did not check.

### New: `crisp render-check`
- **P1** `crisp render-check <url>` opens the page in a real browser at each width (default 1280 and 375), measures every text line, box and control, and reports 9 rules: `page-overflow-x`, `overlapping-text`, `text-cut`, `text-spills` (P1), `tight-inset`, `wrapped-label`, `small-target` (P2), `uneven-inset`, `small-text` (P3). Exit 0 clean, 2 findings, 3 inconclusive, 1 error.
- **P1** Uses Playwright from the project; no new dependency. `--print-script` prints a browser snippet for agent browser tools, `--from <file>` analyzes what it returned. `--shots <dir>` saves a screenshot per width.
- **P2** False alarms cut before release on getcrisp.design: closed `<details>` content, display letters whose font box grazes the line below, inline code padding, inline links wrapping in prose, and the WCAG 2.5.8 spacing exception for small targets.
- **P2** 14 unit tests run the rules on real snapshots of `tests/fixtures/render-check/{bad,clean}.html`, so no browser is needed in CI.

### New shared blocks
- **P1** `blind-review`: the reviewer gets captures, the URL, a one-line brief and the closest reference, never the builder's plan or reasons; every finding names a capture; a predicted pass is not a pass. Used by /crisp-loop and /crisp-proof.
- **P1** `never-intentional`: the four P1 render-check rules are bugs, never style; clearing one by hiding the element is a new bug; only the user can accept one, in `## Decisions`.
- **P2** `handover`: every report ends with `Captured`, `Not checked`, `Assumptions`, `Unresolved`. An inconclusive capture goes under Not checked. Used by /crisp-loop, /crisp-proof, /crisp-evidence (and inline in /crisp-redesign).
- **P2** `fix-order`: inside one severity, fix layout, then hierarchy, then states and motion, then polish; rank by how much of the screen a fault spoils, not how easy it is to fix. Used by /crisp-audit, /crisp-loop, /crisp-review.

### Skill changes
- **P1** /crisp-loop 1.1.0: runs render-check each iteration; one blind review must find no new P0 or P1 before `TARGET MET`; a `STALLED` loop runs one blind review before handing back.
- **P1** /crisp-proof 1.1.0: render-check on Before and After, a new P1 render finding on After means `REGRESSED`; the After review runs blind (Step 4b); rule 7 forbids clearing a rendered finding by hiding it.
- **P1** /crisp-design-eng 1.4.0: Mechanical Pre-Flight Check 12, rendered layout (`Pre-flight: 12/12 pass`); new "poster frame" and "endpoints prove nothing" rules; new `references/teaching-pairs.md` with 15 motion, 15 still and 6 style bad/good pairs.
- **P2** /crisp-review 1.4.0: render-check on live URLs, Blind Mode for callers, ranking inside a severity, and a "Faults that come back" list of 8.
- **P2** /crisp-audit 1.4.0: neither assessment sees the builder's reasons; render-check in Assessment B; Benchmark Comparison starts with the closest `ref:` capture and names the one biggest difference.
- **P2** /crisp-teach 1.6.0: asks for one reference screen per surface type and writes `ref:` lines under `## Benchmarks`.
- **P2** /crisp-redesign 1.2.0: captures the `ref:` screen before work, re-reviews in Blind Mode, ends with handover lines.
- **P3** /crisp-improve-ui 1.2.0: a render-check finding counts as Runtime proof for a layout finding. /crisp-evidence 1.1.0: handover lines.

## [1.11.1] - 2026-10-08

### Install fix
- **P0** `npx skills add laith-wallace/crisp` skipped 8 skills with a YAML parse error: /crisp, /crisp-audit, /crisp-brief, /crisp-design-eng, /crisp-research, /crisp-review, /crisp-teach, and /feature-design. Their unquoted `description` contained ": ". Those descriptions are now in double quotes, so all 29 skills install.
- **P1** Sync lint fails when an unquoted description contains ": " or " #", so this cannot come back.

## [1.11.0] - 2026-10-06

### Shipping (everyone gets the real pack)
- **P0** Every skill is now a folder: `skills/<name>/SKILL.md`, the [Agent Skills](https://agentskills.io/specification) layout. 18 skills were flat files, so a Claude Code plugin install loaded only 7 of them. All 29 now load on every route.
- **P0** The npm installer copied `<skill>.md` files that no longer existed and listed only 12 skills. It now reads the skill list from `skills/` and copies whole folders to Claude Code, the shared `~/.agents/skills` folder (Codex, Copilot, Antigravity), Cursor, and Gemini CLI.
- **P0** `.claude-plugin/plugin.json` and `marketplace.json` pinned version 1.0.0, which held plugin users on 1.0.0. `npm run sync` now writes the package version into both, and `npm run check` fails when they disagree. `tags` replaced by `keywords`; `license`, `repository`, and `homepage` added. Both pass `claude plugin validate --strict`.
- **P1** Cursor and Gemini CLI now get skill folders (`.cursor/skills/`, `.gemini/skills/`) instead of flattened files they did not load as skills. Bundled scripts such as `crisp-evidence/scripts/evidence.sh` now reach every platform. `.cursor/rules/` is removed.
- **P1** Frontmatter: `version` moved under `metadata`, the default `user-invocable: true` removed. Sync lints every skill: name matches folder, description under 1024 characters with a "Use when" trigger clause, `metadata.version` present. Trigger clauses added to `/crisp`, `/crisp-brief`, `/crisp-research`, `/crisp-teach`, and `/feature-design`.
- **P2** Removed stale copies and stray files: `files/`, `files.zip`, `funnel-kit/`, `skills/*.skill`, root `crisp-design-eng.html`, and the third-party `GSAPskills/`.

### Design detector
- **P1** 14 rules grow to 43, each with positive and negative unit tests. New slop tells: glow-halo, decorative-blur-blob, hero-pill-badge, icon-tile-stack, template-copy, aphoristic-cadence, cream-generic-sans, grid-pattern-background, repeating-stripes-gradient, thin-border-wide-shadow, hover-zoom, pulsing-dot, logo-marquee, emoji-heading-icon. New quality and accessibility rules: tiny-text, viewport-zoom-disabled, positive-tabindex, clickable-div, icon-button-no-label, placeholder-as-label, autoplay-unmuted-video, transition-all, missing-reduced-motion, heading-level-skip, lorem-ipsum, dead-href, z-index-arms-race, low-contrast-pair (WCAG ratio computed per rule block), paragraph-tight-leading. `numbered-section-label` also catches 3+ `01 / 02 / 03` text nodes.
- **P1** Three false positives fixed in v1 rules: `background-color: #fff` read as text colour, `disabled={isSubmitting}` read as a pre-disabled submit, `.card .card-title` read as nested cards.
- **P1** The PostToolUse hook now reports only findings the edit added. The pre-edit text is rebuilt from the Edit or MultiEdit input, or read from `git HEAD` for Write, so old problems never repeat on every edit.
- **P1** New Stop hook (`crisp hook --stop`): one full pass over every changed UI file against `git HEAD` before the agent stops. New P0/P1 findings block the stop once; a second stop always passes.
- **P1** Plugin installs register both hooks automatically through `hooks/hooks.json`. The npm installer offers both for Claude Code projects.
- **P2** `crisp detect --json` no longer truncates output over 64KB when piped.

### DESIGN.md
- **P1** `crisp design-md lint` and `crisp design-md diff` for [Google's DESIGN.md format](https://github.com/google-labs-code/design.md): broken and circular token references, invalid values, and contrast. `diff --git <ref>` compares with a commit. Zero dependencies.
- **P1** Detector rule `off-token-color`: with a `DESIGN.md` in the repo, hex colours outside the token set are flagged.
- **P2** `/crisp-teach` reads tokens from `DESIGN.md` when it exists instead of asking for them.

### New skills
- **P1** `/crisp-study` - extracts the design DNA of a URL, screenshot, or codebase into a linted `DESIGN.md` with provenance for every token. Study, not clone. Inspired by nutlope/hallmark `study`.
- **P1** `/crisp-tune` - `bolder`, `quieter`, `simpler` as fixed, countable moves, plus VARIANCE, MOTION, and DENSITY dials (1-10), all on-token, checked by the detector. Inspired by impeccable and taste-skill.
- **P1** `/crisp-stress` - 16-case worst-data matrix with a binary pass condition per case and P0-P3 severity; `--fix` repairs P0/P1 only. Inspired by emilkowalski/skills `break-ui`.
- **P1** `/crisp-variants` - 2 to 5 genuinely different variants of one component behind a dev-only switcher; picking one deletes the rest with zero dead code. Inspired by emilkowalski/skills `prototype`.
- **P2** `/crisp` router lists all four and explains the always-on detector.

### Tests and evals
- **P1** `npm test`: 146 unit tests (detector rules, hooks, CLI, DESIGN.md) plus the skill lint and drift check. GitHub Actions runs it on Node 18 and 22 and checks that package and plugin versions agree.
- **P1** `evals/` for `claude plugin eval`: one triggering case per skill, 5 negative cases, and 7 graded cases built from `tests/fixtures` and `tests/expected`. See `evals/README.md`.

## [1.10.1] - 2026-10-06

### Slop Check
- **P1** The shared Slop Check grows from 7 to 15 tells. New: off-brand purple-blue gradient, glow halo, hero pill badge, icon tile stack, nested cards, fake sequence labels (01, 02, 03), decorative motion (pulsing dots, bounce easing, hover zoom, scrolling logo strip), and template copy ("supercharge", "world-class"). Hero metric, side-stripe, and cream + generic sans rows are tightened. A purple gradient on a purple brand is not a tell.
- **P1** `/crisp-redesign`, `/crisp-funnel`, and `/crisp-improve-ui` now load the Slop Check. Builds and plans must pass it before delivery, so tells are stopped at build time, not only found later by `/crisp-audit` and `/crisp-review`. `/crisp-improve-ui` uses it to gate plans only; an existing tell still needs a cited contract to be a finding.

### Pre-flight
- **P2** `/crisp-design-eng` Mechanical Pre-Flight Check 11: body copy is 16px or larger at every viewport. Report line is now `Pre-flight: 11/11 pass`.

## [1.10.0] - 2026-10-03

### Shared blocks (one source of truth)
- **P0** `/crisp-review` and `/crisp-audit` disagreed on grading while both claimed to share one mapping: review graded one P0 as D, audit capped any P0 at C. Both now read one count rule (A: zero P0 and P1; B: one or two P1; C: three or more P1; D: one P0; F: two or more P0). Audit takes the lower of its /50 grade and the count grade, so an audit with one P0 now grades D, not C. `tests/expected/bad-dashboard.md` updated to match.
- **P1** `skills/_shared/` holds rules that several skills state: `severity`, `grade-scale`, `slop-tells`, `evidence-gate`, `decisions`. Skills mark the region with `<!-- crisp:shared name -->` and `npm run sync` rewrites it in place before the platform copy. `npm run check` exits 1 when a skill's copy has drifted, a marker names an unknown block, or markers are unbalanced. Pattern adapted from gstack's template resolvers, kept in place so `skills/*.md` stays readable without a build.
- **P2** `/crisp-review` now defines P0-P3 itself instead of pointing at a scale it never stated.

### Evidence gate
- **P1** `/crisp-review`, `/crisp-audit`, `/crisp-a11y`, `/crisp-ai`: every finding quotes its evidence, names the broken principle, and carries a 1-10 confidence score. No quoted evidence caps confidence at 4, which keeps the finding out of the main output (listed under `Unverified` only when it would be a P0). 5-7 reports with a `(verify: ...)` note. "Feels off" is not a finding. Adapted from gstack's confidence calibration.

### Settled decisions
- **P1** `.crisp.md` gains an optional `## Decisions` section. `/crisp-review`, `/crisp-audit`, `/crisp-a11y`, `/crisp-ai`, and `/crisp-improve-ui` skip a finding the team already accepted for that surface, report `Suppressed by decisions: N`, and reopen a decision only on new evidence. A line is appended only when the user rejects a finding in explicit words, never on the agent's judgement. Adapted from gstack's learnings and decision log.
- **P2** `/crisp-teach` writes the empty section. `crisp doctor --fix` appends it to older files.
- **P2** Eval fixture `tests/fixtures/decisions/.crisp.md` with `tests/expected/decisions.md`: one decision must suppress, one scoped to `marketing/` must not.

## [1.9.1] - 2026-10-01

### Skill structure (Anthropic skill authoring best practices)
- **P2** Contents lists added to the top of every reference file over 100 lines, so a partial read (`head -100`) still shows the full scope: `crisp-design-eng/references/component-craft.md`, `crisp-design-eng/references/motion-recipes.md`, `crisp-funnel/references/build-mode.md`, `crisp-production-ready/references/playbook.md`, `crisp-unslop/references/patterns.md`.
- **P2** `/crisp-evidence` now gives the ffmpeg install command next to the recorder instead of assuming it is installed.

## [1.9.0] — 2026-09-14

### New Skills in the Pack
- **P1** `/crisp-unslop` - the Slop Check for words. Edit mode makes the minimum effective edit to prose (landing copy, blog posts, docs, release notes, emails, PR bodies) and keeps the writer's voice via a three-line Voice Card that must survive verbatim; Detect mode names each pattern by id with the quoted line and a fix, and never scores or claims AI authorship. Nine pattern families (45 ids) in `references/patterns.md`, a 25-check binary eval in `references/eval.md`, and a grep-based mechanical pre-check (dash count, banned words with inflections, bold-label lines, recap openers) that runs before any reading for meaning. Adapted from cursor/plugins pstack `unslop` and petergyang `no-ai-slop` (both MIT), merged and deduped. UI strings stay with `/crisp-copy`.
- **P1** `/crisp-proof` - visual evidence for a design change. Before/after screenshot pairs across a state and breakpoint matrix (default, empty, loading, error, dense × 1280/375/768 × light/dark × focus-visible, expanded by what the change touched), `/crisp-review` grades on both sides, the detector on After, and a binary IMPROVED / NO CHANGE / REGRESSED verdict that leads the report. Six hard rules: never switch branches to manufacture a Before, never assume Before, never reuse a capture from another commit, never capture secrets, never full-page unless asked, never present a regression as a win. Capture path order: `@vercel/before-and-after` CLI → one-off Playwright → harness browser tools → ask. Workflow adapted from vercel-labs/before-and-after and michaelshimeles/skills evidence-driven-testing; no vendored code.
- **P1** `/crisp-loop` - bounded review-fix-review loop. Runs the detector then `/crisp-review`, fixes only the P0 and P1 issues the review cited with file:line, re-reviews, and stops on one of four named reasons: TARGET MET (default B with zero P0), CAP REACHED (default 5), STALLED (identical top 3 twice), or SCOPE BLOCKED (fix needs a file outside the declared scope list). Never lowers the target, never widens scope, never suppresses detector rules, never edits `.crisp.md` to move the register. `--commit` is opt-in; the build must pass after every fix. Loop shape adapted from greptileai `greploop` (MIT) with Greptile swapped for the pack's own reviewer.
- **P1** `/crisp-agents-md` - generates or refreshes a repo's `AGENTS.md`, the workflow file Codex, Cursor, Copilot, Gemini CLI, and Claude Code (via a `@AGENTS.md` include in `CLAUDE.md`) read at session start. Discovers the installed skill inventory and real repo facts (package manager, scripts, stack, CI, env var names from example files only) and maps them onto the six-beat CRISP workflow chain: Isolate (`/crisp-isolate`), Scope (`/crisp-brief`), Build (`/crisp-structure`), Prove (`/crisp-evidence`), Ship (`/crisp-proof` then `/crisp-loop`), Write (`/crisp-unslop`), with plain-rule fallbacks for any skill not installed and UI extras (`/feature-design`, `/crisp-copy`, `/crisp-a11y`, `/crisp-production-ready`) when the repo has a UI. Four modes: Create, Refresh (rewrites only the four managed blocks: workflow, commands, environment, skills), Adopt (appends managed blocks below an existing hand-written file), Check (drift report, zero writes). Binary rules verified by grep before delivery: zero em dashes, zero phantom slash commands, every listed command exists, env names only, under 200 lines, every gap a marked TODO. Structure inspired by michaelshimeles/skills `AGENTS.md`.
- **P1** `/crisp-structure` - two-layer code structure: actions own the why and when (business rules, auth, state transitions, failure classification), services own the how (explicit inputs, structured returns, zero domain-state writes). Three modes - Audit (findings with file:line for every duplicated mechanic, leaky service, fat component, and single-caller abstraction), Design (placement table for a new feature naming the exact service functions it reuses), Extract (eight-step one-caller-at-a-time migration). Twelve binary rules, a grep evidence pass before judgement, and a UI mapping (routes orchestrate, hooks and clients do, components render). Adapted from michaelshimeles/skills `code-structure`. Fixture: `tests/fixtures/duplicated-actions.ts`.
- **P1** `/crisp-evidence` - runtime proof a change works. The agent drives the app live while `scripts/evidence.sh` (bash, ffmpeg optional) records the screen and stamps `setup` / `test_start` / `assertion` annotations (passed, failed, untested; 80-char max) into the video, then writes `report.md` and `manifest.json` with the commit and branch. `doctor` reports toolchain and capture readiness; `--source none` keeps the annotation protocol and report on headless paths paired with numbered Playwright captures. Guardrails: never scripted playback as evidence, never secrets on screen, bug fixes capture the failure before the fix. Adapted from michaelshimeles/skills `evidence-driven-testing`; recorder rewritten from Python to bash.
- **P1** `/crisp-isolate` - one task, one worktree, one branch cut from `origin/main`. Scope check against open PRs (`gh pr diff --name-only`) and other agents' uncommitted work with a binary stop-and-ask on overlap, gitignored worktree directory verified with `git check-ignore`, fresh dependency install, port ownership check, and an Isolation receipt printed before any code. Harness deltas for Claude Code and Cursor, which manage worktrees themselves. Multi-agent rules: never `--force`, `--force-with-lease` only on your own branch, regenerate lockfiles. Adapted from michaelshimeles/skills `new-feature`.

### Router and tests
- **P2** `/crisp` router gains an **Isolate** row (`/crisp-isolate`), a **Build** row (`/crisp-structure`), a **Prove** row (`/crisp-evidence`), **Ship** rows for `/crisp-loop` and `/crisp-proof`, and a specialist row for `/crisp-unslop`. Together with `/crisp-agents-md` this completes the Isolate → Build → Prove → Ship agent workflow.
- **P2** New regression fixtures `tests/fixtures/duplicated-actions.ts` (for `/crisp-structure`, 7 findings and 3 must-not-flag traps) and `tests/fixtures/slop-prose.md` with `tests/expected/slop-prose.md` (19 pattern rows, 4 mechanical counts, 2 must-not-flag traps, Edit-mode additions).

---

## [1.8.0] — 2026-08-05

### New Skills in the Pack
- **P1** `/crisp-doctor` - reports and repairs drift between a project's `.crisp.md` / `.crisp/config.json` and what the installed pack version expects. Three severity tiers (`auto` auto-fixes with `--fix`, `mention` states it, `route` names the command to run). Honest about what it can't know: an unstamped `.crisp.md` is reported as unknown vintage, never assumed current or assumed broken.

### Deterministic Detector (new)
- **P1** `crisp detect <path>` - a dependency-free CLI (zero new npm packages) that scans HTML/CSS/JS/JSX/TSX/Vue/Svelte/Astro source for 14 anti-pattern tells that were previously LLM-judgment-only in the AI Slop Check tables: gradient-clipped text, purple-to-blue gradients, side-stripe borders, kicker/eyebrow labels, bounce/elastic easing, pure black/white text, generic-only font stacks, pre-disabled submit buttons, missing alt text, `outline: none` without a `:focus-visible` replacement, marquee/blink, nested `.card` selectors, decorative section numbering, and em-dash overuse. `--json` for CI, exit code 0/2.
- **P1** Suppression at both scopes: inline `<!-- crisp-disable[-line|-next-line] <rule-id>: reason -->` comments (any comment syntax) and a repo-level `.crisp/config.json` (`ignoreRules`, `ignoreFiles` glob patterns, `ignoreValues` named exceptions) managed via `crisp ignores list|add-file|add-value`.
- **P1** `/crisp-audit` and `/crisp-review` now run the detector as their first evidence-gathering step instead of relying solely on LLM pattern-matching against the Slop Check table.

### Dual-Agent Critique + Per-Surface Register
- **P1** `/crisp-audit` now mandates two isolated sub-agents (Assessment A: design review, Assessment B: code + detector evidence) that never see each other's output before synthesis, with a required report-header banner (`Method: dual-agent (...)` or `⚠️ DEGRADED: single-context (<reason>)`) so a single-context fallback is never silent.
- **P2** `/crisp-audit` and `/crisp-review` no longer trust `.crisp.md`'s project-level `Register` blindly - both infer the *surface's* actual register from the target's path/content first (a Product-registered project can still have a Brand-surface landing page), asking only when genuinely ambiguous.

### Per-Surface Critique Snapshots
- **P2** `crisp critique write/trend` persists one frontmatter-tagged snapshot per audited/reviewed target to `.crisp/critique/<slug>--<timestamp>.md`, so score trend for one surface is queryable without parsing prose out of the shared `.crisp.md` History log, which stays as the cheap project-wide timeline.

### Distribution
- **P2** `bin/crisp.mjs` gained non-interactive subcommands (`detect`, `ignores`, `hook`, `critique`, `doctor`) that exit before touching the interactive installer's UI dependencies (`@clack/prompts`, `chalk`, `figlet`), which are now lazy-loaded only on the interactive path - the detector and its siblings have zero dependencies, as intended.
- **P2** `crisp install`'s Claude Code path now offers a project-local `PostToolUse` hook (`.claude/settings.local.json`) that runs the detector after every UI file Edit/Write and surfaces findings via `additionalContext`, idempotent on re-install. Cursor and Gemini CLI hook formats are not implemented yet.
- **P2** `/crisp-teach` now stamps `.crisp.md` with `<!-- crisp-teach: vX.Y.Z -->` so `/crisp-doctor` has a real version to compare against going forward.

---

## [1.7.0] — 2026-07-31

### New Skills in the Pack
- **P1** `/crisp` - router skill for the pack. User-invoked only (`disable-model-invocation: true`, zero per-turn context cost): names every skill, its pipeline stage, and when to reach for it, so one command is enough to remember.

### Context Load Pass (skill-authoring conventions adapted from mattpocock/skills)
- **P1** Every skill description pruned to identity plus distinct trigger branches: synonym triggers collapsed, body-duplicated identity removed, "Triggered by /x" no-ops deleted. The always-loaded description block across the pack shrinks by roughly 40%.
- **P1** `/crisp-teach` is now user-invoked only (`disable-model-invocation: true`) - a once-per-project command no longer pays per-turn context cost, and its description is rewritten human-facing.
- **P1** `/crisp-design-eng` restructured by progressive disclosure: SKILL.md drops from 629 to 348 lines. Colour Strategy and Font Selection Doctrine move to `references/color-typography.md`; the ten Component Craft Rules collapse to a checkable index in SKILL.md with full rationale and code fixes in `references/component-craft.md`. The Mechanical Pre-Flight Checks stay in SKILL.md - they are the cross-skill contract called by `/crisp-redesign` and `/crisp-funnel`.
- **P2** Interview rules added to `/crisp-brief` and `/crisp-teach`: one question at a time, facts looked up in the environment rather than asked, decisions put to the user one by one - no output until shared understanding is confirmed.

---

## [1.6.0] — 2026-07-21

### New Skills in the Pack
- **P1** `/crisp-improve-ui` - evidence-locked improvement audit of an existing UI surface, adapted from ibelick's improve-ui skill and rebuilt for the CRISP pack. Strictly read-only on product source: selects one coherent surface, traces the rendered path, reconstructs the design system that actually governs it (`.crisp.md` is a binding source, register-aware), and keeps only findings that pass a three-proof gate - contract, runtime, correction. Every finding cites file:line, carries a CRISP dimension tag and P0–P3 severity, and survives a six-check binary falsification pass before it may be reported.
- **P1** Countable output contract: at most five findings reported with the withheld count stated, out-of-scope candidates routed to the right skill (`/crisp-a11y`, `/crisp-copy`, `/crisp-design-eng`) instead of silently dropped, and a clean audit is a valid outcome - the gate never lowers to have something to say.
- **P1** Self-contained execution plans in `design-plans/` via `references/plan-template.md`: commit hash, evidence chain, exact reuse names, ordered no-broken-intermediate-state changes, verbatim verification command, and stop conditions. The executor needs zero context from the audit. Writes a `/crisp-improve-ui` History line to `.crisp.md` so drift is trackable run over run.

---

## [1.5.0] — 2026-07-14

### New Skills in the Pack
- **P1** `/crisp-production-ready` - complete production-readiness audit. Builds a full feature inventory, runs the project's own gates, then sweeps repeated passes through 24 lenses (subsystem, attack-class, auth deep-dive, claim-vs-code, data-shape, lifecycle, concurrency and more) until two consecutive passes surface nothing new. Every finding is verified against the real code and pinned to file:line before it is reported.
- **P1** Dual output contract: the flat findings list in chat (the list IS the report) plus `production-playbook.html` at the project root - a self-contained, zero-external-request visual playbook with a binary READY / FIX FIRST / NOT READY verdict, severity scoreboard, gates table, pass ledger, and three remediation waves of checkable finding cards (what's wrong / do this / prove it) with localStorage progress that survives re-audits via stable finding slugs.
- **P1** Playbook design rules are binary and countable, matching the 1.4.0 conventions: 0 external requests, 0 em dashes, 0 gradient text/glassmorphism/side-stripe borders, exactly six functional colors, every card checkable, readable with JS disabled.

---

## [1.4.0] — 2026-07-03

### New Skills in the Pack
- **P1** `/crisp-redesign` and `/crisp-ux-laws` join the repo as canonical sources (previously installed-only). `/crisp-redesign` now defines its VARIANCE / MOTION / DENSITY dials inline.

### Fixed Broken Cross-References
- **P0** `/crisp-design-eng` no longer requires a phantom `CRISP-STYLE-KIT.md` - the motion tokens in the skill are now canonical defaults, with a project-root `CRISP-STYLE-KIT.md` as an optional override. The project-specific `--duration-thread` token is generalised to `--duration-structural`.
- **P0** The **Mechanical Pre-Flight Checks** referenced by `/crisp-redesign` now actually exist in `/crisp-design-eng` - ten countable checks (em-dash count, eyebrow count, zigzag cap, CTA contrast and wrap, palette and radius locks, transition lock, entry scale, press feedback). `/crisp-funnel` also calls them as a quality gate.
- **P0** The **Copy Self-Audit** referenced by `/crisp-redesign` now exists in `/crisp-copy` - seven binary checks run over every touched string.

### Reproducible Scoring
- **P1** `/crisp-audit` scores are now mechanical: 10 - 3/P0 - 2/P1 - 1/P2, floor 1, with a shared /50-to-grade mapping. `/crisp-review` grades follow matching binary rules (A = zero P0/P1 ... F = two or more P0s). Any P0 caps the grade at C. History entries from both commands are now comparable across runs.
- **P1** AI Slop Check is binary in both skills: one or more tells = Fail.

### Evidence-Gathering Protocol
- **P1** `/crisp-audit`, `/crisp-review`, `/crisp-a11y`, and `/crisp-design-eng` now require evidence before judgement when a codebase is available: read the components, enumerate actual states, verify mechanically, cite file:line for every violation.

### Infer-First, Ask-Second
- **P1** `/crisp-copy` (mode + register), `/crisp-ai` (surface type), `/crisp-a11y` (setup), and `/crisp-teach` (new Step 0: scan the codebase and pre-fill a draft .crisp.md for confirmation) now infer from context and only ask what they cannot infer.

### File-Based Pipeline
- **P1** `/crisp-research` writes `.research.md`; `/feature-design` reads `.brief.md` and `.research.md` automatically and skips questions they already answer. The teach → brief → research → feature-design → design-eng → handoff chain no longer relies on manual paste.

### WCAG 2.2 Completion
- **P1** `/crisp-a11y` adds the missing new-in-2.2 criteria (2.4.11 Focus Not Obscured, 2.5.7 Dragging Movements, 3.2.6 Consistent Help, 3.3.7 Redundant Entry, 3.3.8 Accessible Authentication), scopes its coverage claim honestly, and reconciles the 24px WCAG floor with the 44px touch recommendation used in `/handoff`.

### Structure & Consistency
- **P2** `/crisp-design-eng` is now a directory skill: lean SKILL.md core plus `references/motion-recipes.md` (clip-path, springs, gestures) and `references/performance.md` (performance rules, debugging).
- **P2** `/crisp-research`: source-fallback rules for auth-walled/thin sources, `[verified via search]` vs `[from knowledge]` labels, redundant bottom risk guide merged into Step 2.
- **P2** `/crisp-funnel`: funnel-native benchmark exemplars (Hims/Ro, Typeform, Calendly, Lemonade) for direct-response offers alongside the SaaS defaults.
- **P2** Frontmatter standardised: `user-invocable` and `version` on every skill. Natural-language trigger phrases added to weak descriptions (design-eng, review, audit, handoff, copy, a11y).
- **P2** Voice: British English across the pack (`/crisp-ux-laws` spellings corrected); em dashes replaced with spaced hyphens in all skill sources; History dates must come from the `date` command, never from memory.

### Infrastructure
- **P1** `scripts/install.mjs` now derives the skill list from canonical `skills/` sources (flat + directory skills) instead of `files/`, which only contained one skill and silently skipped the rest.
- **P2** New `tests/` directory: three seeded fixtures (janky component CSS, weak copy strings, bad dashboard description) with expected-findings files, so skill revisions can be regression-checked.

---

## [1.3.0] — 2026-07-02

### Improvements to Existing Skills
- **P1** `/crisp-funnel` v2.0.0 - Merged the Funnel Architect methodology into the funnel skill. One skill now builds and critiques. New in this release:
  - **Critique mode** - choke-point analysis from stage-by-stage numbers, kit-section leak mapping, P0-P3 severity findings, 80/20 above-the-fold rule, benchmark-and-show guidance.
  - **Strategy layer in build mode** - research-first inputs (insight surveys, sales-call mining, journal mining), five explicit strategy decisions (awareness stage, offer type, format, named mechanism, transformation line), ad angles, and tracking instrumentation (CAC and ROI, not CPL).
  - **Two formats** - step funnel from the ten-section kit, or long-form landing page via the eight-block hierarchy.
  - **Progressive disclosure structure** - lean SKILL.md core plus `references/` for build mode, critique mode, and landing-page/copy/ads/forms patterns.
  - Supersedes the separate `funnel-architect` skill draft, which is fully absorbed.

### Infrastructure
- **P2** `scripts/sync.mjs` now supports directory-based skills (`skills/[name]/SKILL.md` plus `references/` and assets). The full tree syncs to Claude Code and Antigravity; Cursor and Gemini receive SKILL.md and references flattened into a single file. Flat `skills/[name].md` skills keep working unchanged.
- **P2** `skills/crisp-funnel.md` and `skills/crisp-funnel-kit.html` moved into the directory skill `skills/crisp-funnel/`.

---

## [1.2.0] — 2026-06-23

### New Skills
- **P1** `/crisp-funnel` - Funnel assembly from a brief. Classifies the funnel type (appointment, application, webinar, direct sale, email list), sequences sections from the CRISP Funnel Kit (10 tested sections) to the audience's awareness level, writes the copy, and runs `/crisp-review` before delivery, so no funnel ships unaudited. Ships with the `crisp-funnel-kit.html` section library.

### Infrastructure
- **P2** Migrated the canonical skill source directory from `files/` to `skills/`. Updated `scripts/sync.mjs` and the `package.json` `files` array accordingly.
- **P2** `scripts/sync.mjs` now carries a skill's companion `.html` asset (e.g. `crisp-funnel-kit.html`) into each platform directory alongside the skill, so library-backed skills stay self-contained.

---

## [1.1.0] — 2026-03-31

### New Skills
- **P1** `/crisp-brief` — Design brief generator. Converts vague requests into structured `.brief.md` with problem statement, observable success criteria, scope, and CRISP dimension priority. Reads `.crisp.md` for project context.
- **P1** `/crisp-copy` — UX microcopy specialist. Two modes: audit existing copy or generate new copy. Produces an audit table and a committable copy system reference. Grounded in cognitive load research.
- **P1** `/crisp-a11y` — Full WCAG 2.2 AA accessibility audit. Covers all four WCAG principles with exact code-level fixes and P0–P3 severity. Outputs `a11y-checklist.md` for committing to the project.
- **P1** `/crisp-ai` — AI UI design patterns. Evaluates AI-native surfaces (chat, agents, generative UI, inline assist) across 6 dimensions mapped to the CRISP framework.

### Improvements to Existing Skills
- **P1** `/crisp-teach` — Added product type selection (B2B SaaS / Consumer / E-commerce / Internal Tool / AI-Native). Product type pre-configures CRISP dimension priority and default benchmarks. Updated `.crisp.md` output format to include `Type`, `Extensions`, and `## History` section.
- **P2** `/crisp-audit` — Now appends a dated score summary to `.crisp.md` History section after each run. Calls out dimension regressions when prior history exists.
- **P2** `/crisp-review` — Now appends a dated grade summary to `.crisp.md` History section after each run.

### Infrastructure
- **P2** Added `BENCHMARKS.md` — curated catalog of benchmark products with specific patterns and rationale. Updated with patch releases independently of skill content.
- **P2** Added `CONTRIBUTING.md` — three-tier contribution model for benchmarks, skills, and framework changes.
- **P2** Added `scripts/sync.mjs` — platform sync script. Run via `npm run sync` or automatically before `npm publish` via `prepublishOnly` hook. Eliminates drift between `files/` and platform directories.
- **P3** Added `--version` flag to CLI (`npx @laith-wallace/crisp --version`).

### CRISP Extensions model
- Introduced the concept of CRISP Extensions: named evaluation lenses that apply on top of the five core dimensions for specific contexts (`CRISP + AI`, `CRISP + a11y`, `CRISP + Motion`, `CRISP + Mobile`). The five core dimensions are unchanged.

---

## [1.0.1] — 2026-03-31

- **P3** Fixed: Restructured skills to use `SKILL.md` subdirectory format for Claude Code compatibility.

## [1.0.0] — 2026-03-31

Initial release with five skills: `/crisp-teach`, `/crisp-review`, `/crisp-audit`, `/feature-design`, `/handoff`.
