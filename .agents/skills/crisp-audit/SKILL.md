---
name: crisp-audit
description: "Deep evaluation of a UI design, in four modes. Default is the full CRISP audit - scores all five dimensions with P0-P3 severity, benchmarks against world-class products, and delivers a prioritised action plan. With --plans (formerly /crisp-improve-ui) it is an evidence-locked improvement audit of an existing surface - read-only on product source, keeps only findings that pass a three-proof gate and writes plans to design-plans/, preserving the product's identity. With --laws (formerly /crisp-ux-laws) it checks a component or flow against cognitive and perceptual laws (Fitts, Hick, Miller, Von Restorff, Proximity). With --calibrate it records your own design calls and tests the match. Use for a thorough design review - 'audit this', 'score this design', 'how good is this UI, really', 'improve this UI', 'tighten this up without redesigning', 'find design drift', 'why does this page feel inconsistent', 'which UX laws does this break', 'learn how I score this'. For overhauls use /crisp-redesign."
metadata:
  version: "2.1.0"
  checked: "2026-11-22"
  checked-with: "claude-opus-5-5"
---

# /crisp-audit - Full CRISP Evaluation

Analyse the provided design (screenshot, Figma link, description, or live codebase) with the critical eye of a senior product designer. If `.crisp.md` exists in the project root, load it before beginning - your analysis should be grounded in the specific product context, users, and benchmarks documented there.

## Four modes

| The user wants | Mode | Follow |
|---|---|---|
| A score and a grade: "audit this", "how good is this, really" | default | this file |
| Proven problems and plans to fix them, with no redesign: "improve this UI", "tighten this up", "find design drift", or the old `/crisp-improve-ui` command | `--plans` | `references/plans-mode.md`, in full. Its ten boundaries, steps and report replace everything below except Taste rules and Lessons. It never edits product source and never scores |
| A design argument grounded in how people perceive and act: "which UX laws does this break", "why is this hard to click", or the old `/crisp-ux-laws` command | `--laws` | `references/ux-laws.md`. Report with its Output Format, not the audit report below |
| The audit to judge more like the team does: "that severity is wrong, learn it", "here's how I'd score this", "how consistent is the audit" | `--calibrate` | `references/calibrate-mode.md`. It writes only under `.crisp/judgement/` |

When the request could mean a score or a set of plans, ask once: "A scored audit, or proven findings with plans to fix them?"

A full audit also uses the laws: once Step 3 has found a violation, read `references/ux-laws.md` and name the law behind it where one applies, using that file's "Using These Laws in Audits" section. Name a law only when it explains the violation; never add a law to pad a finding.

## Surface Register

`.crisp.md`'s `Register` is the project default, not a verdict on this specific target. Before scoring, check whether the target being audited actually matches it: a Product-registered project can still have a marketing landing page (`/marketing/`, `/pricing/`, `/(landing)/`, a campaign or waitlist page), and a Brand-registered project can still ship an authenticated settings screen. Infer from the target's path and content first. If inference is confident, state the surface register in one line and proceed - don't interrupt the audit to confirm the obvious. If it's genuinely ambiguous (a new route with no clear precedent, a component used in both contexts), ask once before scoring. Score this audit against the surface's actual register, not the project default, when they diverge - and say so explicitly in the output.

## What This Target Can Show

A dimension is scored only when the target gives evidence for or against it. Otherwise it is `Not tested`, because a guessed 7 looks the same as an earned one.

| Target | Usually cannot show |
|---|---|
| Still image or static Figma frame | R (speed, hover, loading), keyboard use, what happens after an action |
| Written description | Anything the text does not state |
| Code that was not run | Real speed, rendered layout, text that is cut or overlaps |
| Live page or recording | States and roles you could not reach, such as pages behind a login |

- A dimension with even one evidenced violation is scored. `Not tested` never hides a finding.
- Silence is not a pass and not a violation. Do not mark a dimension down because the target is quiet about it.
- For each `Not tested` dimension, name the one thing that would settle it: a URL, a test login, a screen recording.

## Assessment Orchestration

A full audit runs two assessments and synthesises them. Whether they run in separate contexts depends on how much independence this audit needs.

- **Assessment A** (design review) and **Assessment B** (evidence: code inspection + the `crisp detect` scan) are both required for every full audit.
- **Split them across two isolated sub-agents when independence is at risk:** this session built or changed the target, or the target is a codebase large enough that reading it would crowd the design review out of context. The two must not see each other's output or reasoning before both finish, because a reviewer who has read the builder's reasoning or the detector's list grades that instead of the screen.
- **Otherwise run both in this context:** Assessment A first, then Assessment B, then synthesise. Auditing a screenshot, a Figma link, or code this session did not write gains little from a second context and pays for loading the target twice.
- If a split is called for and no sub-agent tool is exposed in this session, run them in sequence and mark the report degraded (see Report header provenance under Output Format). A silent degraded run is a failed audit, not a shortcut.
- Only the synthesis step (Output Format) sees both assessments together.
- Neither assessment gets the builder's change list, plan, or reasons for a choice. Hand each one the target and `.crisp.md`; a reviewer told what a change was meant to do grades the intent, not the screen.

## Assessment B: Evidence + Detector Scan

When the design is a live codebase, do not grade from impressions - gather evidence first:

0. Run the deterministic scan before anything else: `npx @laith-wallace/crisp detect --json <target>` (or `crisp detect --json <target>` if the CLI is installed globally). Pass markup/style files or a directory; skip for screenshot-only or Figma-link targets - fall back to items 1-4 for those. Exit code 0 = clean, 2 = findings. Every finding is a candidate, not a verdict - re-open the cited file and verify it before citing it in the report, and name any false positive explicitly.
1. Read the relevant components and enumerate their actual states: does an empty state exist in the code? A loading skeleton? An error branch? A disabled state? A state that exists in code passes; a state that doesn't is a finding, not a guess.
2. Search for mechanical violations: pre-disabled submit buttons, spinner-on-filter patterns, generic "Something went wrong" strings, missing hover/focus states.
3. If the project runs locally, render the surface and screenshot it before scoring. Then measure it: `npx @laith-wallace/crisp render-check "<url>" --width 1280,375 --shots .artifacts/audit --json` (needs Playwright in the project). It reports what only exists at render time - cut, overlapping or spilling text, a page wider than the phone, text crammed against its box, wrapped labels, small targets. Exit 3 is `inconclusive`: say so, never call it clean. Its four P1 rules (`page-overflow-x`, `overlapping-text`, `text-cut`, `text-spills`) are never intentional; report them as at least P1.
4. Cite evidence for every violation: file and line for code, screen region for screenshots. A violation without a citation is an impression, not a finding.

Return this assessment's findings (detector JSON summary + manual evidence) to the synthesis step without editorialising on overall design quality - that judgement belongs to Assessment A.

## Assessment A: Design Review

## Step 0: AI Slop Check

How much of this check to run depends on the target:

- **Screenshot, Figma link or description:** this is the only slop check there is. Run it in full.
- **Live codebase:** the detector scan in Assessment B settles every tell it has a rule for, and it does so the same way every run. Here, judge only what code can't settle: tells you can see in the rendered surface that have no detector rule, and whether a matched pattern is a real brand decision. Do not hunt the code for tells by hand; that repeats the scan and adds nothing to it.

Before evaluating CRISP dimensions, run a rapid anti-monoculture check. This is a disqualifier, not a dimension - it fires before scoring.

<!-- crisp:shared slop-tells -->
**Would someone look at this and immediately say "AI made that"?**

| Tell | What it looks like |
|------|--------------------|
| Hero metric template | Big number, small label, supporting stats below, gradient accent, with no context that explains the product |
| Identical card grid | Same-sized cards repeating icon + heading + text with equal visual weight |
| Side-stripe borders | Coloured left or right border (>1px) on cards or alerts as the primary decorative element, not a real alert or status |
| Gradient text | `background-clip: text` treatment on headings or CTAs |
| Off-brand purple-blue gradient | Purple or indigo to blue gradient on a background, button, or accent when the brand colour is not purple |
| Glassmorphism default | Blur + transparency used as the primary surface treatment, not as a specific elevated element |
| Glow halo | Radial glow, blurred colour blob, or soft spotlight behind a hero or section to show importance |
| Hero pill badge | Pill or eyebrow label above the hero headline ("New", "Introducing", "Now with AI") |
| Icon tile stack | An icon in a rounded-square tile above every card or section heading |
| Nested cards | A bordered or shadowed card inside another bordered or shadowed card |
| Fake sequence labels | Numbered labels (01, 02, 03) on items that are not steps a user follows in order |
| Decorative motion | Pulsing dots, bounce or elastic easing, hover zoom on cards, or an auto-scrolling logo strip where no state changes |
| Template copy | "Supercharge", "world-class", "seamless", or "Not a feature. A platform." in a headline or hero |
| SaaS cream + generic sans | Off-white background with no tint, Inter, Geist, Roboto or DM Sans on every level, zero distinctive colour decision |
| Saturated aesthetic lane | Editorial-typographic (italic display serif + mono labels + ruled separators) used as a default not a deliberate choice |

**Contextual verdict.** A visual pattern or detector hit alone is advisory. Fail only for a demonstrated usability or accessibility defect, misleading content, or a specific conflict with the brief or design system. Cite the evidence. Respect intentional brand choices. Never excuse broken interactions or lost content as style.

**Model overlay: Codex and GPT (agents standard).** Seed list, unverified: confirm with scripts/slop-harvest.mjs before trusting. These are tells commonly attributed to GPT-family output, not measured ones. Until a harvest run confirms a row, a match is a note in the report, not a Fail.

| Tell | What it looks like | Nearest detector rule |
|------|--------------------|-----------------------|
| Emoji feature cards | An emoji standing in for an icon at the start of every card or list heading | `emoji-heading-icon` |
| Centred card stack | Centred hero, then centred rows of `rounded-2xl shadow-lg` cards with equal weight | `thin-border-wide-shadow` (partial) |
| Blue-to-purple utility gradient | `from-blue-500 to-purple-600` or similar on the hero or primary button | `purple-blue-gradient` |
| Placeholder content left in | Lorem ipsum, "Your Company", `href="#"` links that go nowhere | `lorem-ipsum`, `dead-href` |
<!-- /crisp:shared slop-tells -->

If any tells are present:
- Name them explicitly in the audit output
- Flag which CRISP dimension they affect (usually I - lack of insight over raw display, or C - user can't differentiate this from any other product)
- Register-aware: a "saturated aesthetic lane" failure is more serious in Brand register (distinctiveness is the goal); in Product register, over-decoration is the primary failure mode

```
## AI Slop Check
Result: [Pass / Fail]
Tells identified: [List specific tells, or "None"]
Dimension impact: [Which dimensions are affected]
```

If Fail - note it at the top of the audit output, before the grade.

---

## Step 1: 30-Second Scan

Before structured analysis, capture first impressions. No grade yet, because the grade follows from the severity counts in Step 3 and a gut grade anchors them:
- **Strengths**: What works immediately
- **Red Flags**: The most critical issues visible at a glance

<!-- crisp:shared judgement -->
## Judgement

The checklist finds candidates. These three steps decide what each one is worth.

**1. Frame the task before rating anything.** Write one line: who the user is and what they are trying to finish, how often they do it, and what a mistake costs them. Take it from `.crisp.md` and the target. Mark anything you inferred as `(assumed)` and carry on; do not stop to interview.

- **Frequency weighs effort.** Extra steps in a task done many times a day rate higher. A missing shortcut on a screen used once a month is P3.
- **Cost weighs protection.** A confirm step on a cheap, reversible action is friction. The same step before a large payment or a permanent delete is protection, so it is not a finding.
- **Neither one lowers** a finding that blocks the user, loses their data or money, or fails accessibility.

**2. Read the team's judged examples.** If `.crisp/judgement/rules.md` exists, apply its rules, skip any marked `RETIRED`, and cite the rule id when one changes a severity. Read the files in `.crisp/judgement/examples/` that match this surface type. Never open `.crisp/judgement/held-out/`: those screens test this skill. Current instructions and `## Decisions` win over a judgement rule.

**3. Challenge every P0 and P1 once, after rating and before scoring.** State the strongest case that the design is right, using evidence from the target or `.crisp.md`. Then keep, downgrade or drop the finding. An excuse you can only imagine is not evidence, so it changes nothing. Do this in one pass, not finding by finding as you go.
<!-- /crisp:shared judgement -->

**Fresh challenge for client reports.** When the report is going to a client, or the user asks for a second opinion, run step 3 of Judgement in a fresh sub-agent. Give it the target, `.crisp.md`, and each P0 and P1 with its evidence. Leave out the scores, the grade and your reasoning. It returns keep, downgrade or drop with evidence for each, and its evidence decides. Record the result in the `Challenge:` line. With no sub-agent tool, run it here and write `Challenge: degraded (same context)`.

## Step 2: Severity Rating

Rate each violation using this scale:

<!-- crisp:shared severity -->
| Priority | Definition | Example |
|----------|-----------|---------|
| P0 | Blocks the user entirely | Empty state with no recovery path |
| P1 | Major friction - user can work around it but shouldn't have to | Spinner on every filter change |
| P2 | Noticeable degradation in experience | Generic empty state copy |
| P3 | Minor polish issue | Missing hover state on secondary action |
<!-- /crisp:shared severity -->

<!-- crisp:shared fix-order -->
## Fix Order

Severity (P0-P3) says what matters. This order says what to fix first inside one severity, because a later fix is wasted when an earlier layer moves:

1. **Layout and framing** - overflow, cut or overlapping text, a crop that hides the point, empty bands
2. **Hierarchy and density** - what the eye lands on first, competing weights, filler where the subject belongs
3. **States and motion** - missing states, jumps, exits that skip
4. **Polish** - spacing, alignment, icon and type details

Rank a finding by how much of the screen it spoils, never by how easy it is to fix. Fix the largest visible fault, re-capture, then look again from the top: one fix often moves the next fault.
<!-- /crisp:shared fix-order -->

## Step 3: CRISP Dimension Scoring

Rate each dimension 1–10 and identify specific violations. Use the failure indicators below as your diagnostic criteria.

**Scoring rule (mechanical - do not score by feel):** identify the dimension's violations first, rate their severity (Step 2), then compute the score: start at 10, subtract 3 per P0, 2 per P1, and 1 per P2 (P3s subtract nothing), floor at 1. Scores derived this way are reproducible - which is what makes the History tracking in `.crisp.md` meaningful across runs.

**Not tested dimensions.** Leave them out of the total and show what is left, for example `31/40, R not tested`. The /50 table below then does not apply: use the P0/P1 count grade and mark it `provisional`. Never scale a partial total up to 50, and never compare it with a full one.

**Grade mapping (/50, audit only):**

| Total /50 | Grade |
|---|---|
| 45–50 | A |
| 38–44 | B |
| 30–37 | C |
| 20–29 | D |
| ≤ 19 | F |

The P0/P1 count rule caps the /50 grade - take the lower of the two:

<!-- crisp:shared grade-scale -->
Grades are countable, not vibes. Rate every issue P0-P3 first, then the grade follows from the counts:

| Grade | Rule | Meaning |
|-------|------|---------|
| A | Zero P0, zero P1 | World-class. Ship it. Minor polish only. |
| B | Zero P0, one or two P1s | Good. One or two fixable issues. |
| C | Zero P0, three or more P1s | Functional but frustrating. |
| D | One P0 | Users will struggle. Core experience broken. |
| F | Two or more P0s | Blocks users entirely. Don't ship. |

This rule is shared by `/crisp-review` and `/crisp-audit`, so History entries from both are comparable. A skill that also scores dimensions out of 50 takes the lower of its /50 grade and this count grade.
<!-- /crisp:shared grade-scale -->

**Pattern ids.** Each fail indicator has an id. Put it on the finding (`[C-01]`), so the same problem can be counted across audits and matched on the next run. Use the plain dimension tag (`[C]`) when nothing fits, and never invent an id. Ids are permanent: new indicators take the next number and a retired number is not reused.

### C - Contextual
**Test:** Can the user tell where they are and what this page does within 5 seconds?

Fail indicators:
- **C-01** Generic empty states ("No data available" vs. "You haven't added any deals yet. Add your first one to start tracking.")
- **C-02** Missing breadcrumbs or location signals on deep pages
- **C-03** Page title or heading doesn't reflect what the user is doing
- **C-04** No orientation after a user action ("What just happened?")
- **C-05** Missing states - empty, sparse, dense, or error states are undesigned; developers will invent them, and invented states are always wrong

Violation examples:
- Generic "Success" message → Fails C. Tell the user exactly what changed.
- Empty dashboard with no call-to-action → Fails C. Show what they're missing and how to get it.

### R - Responsive
**Test:** Does the UI update immediately on every interaction?

Fail indicators:
- **R-01** Spinner appears on filter changes, tab switches, or any action the user can predict the result of
- **R-02** Click-wait-update patterns where the user has to wait to see their action reflected
- **R-03** No hover feedback on interactive elements
- **R-04** No loading skeleton - blank space appears while content loads
- **R-05** Dead zones - areas that look interactive are not clickable; misleads intent and wastes user actions
- **R-06** Unstable skeletons - loading skeleton layout differs from the final content, causing layout shift on load

Violation examples:
- Spinner on search → Fails R. Use debounced optimistic filtering.
- Page refresh on form submit → Fails R. Update inline, background sync.

### I - Intelligent
**Test:** Are we showing insight, not raw data?

Fail indicators:
- **I-01** Numbers displayed without context, comparison, or suggested action
- **I-02** Blank/empty forms when we already know the user's data
- **I-03** No next-best-action when the user reaches a dead end
- **I-04** We know the user's history but present them a generic experience

Violation examples:
- "1,247" with no label, no comparison, no action → Fails I.
- Empty form when user has done this before → Fails I. Pre-populate from their last session.

### S - Seamless
**Test:** Are we fitting into their day - not forcing them into ours?

Fail indicators:
- **S-01** Redirect to a portal or separate app for a task the user considers routine
- **S-02** Forced login to complete an action that could be handled inline or via email
- **S-03** Custom UI components that break familiar mental models (e.g. a custom dropdown that doesn't behave like a dropdown)
- **S-04** Unnecessary page reloads for contextual tasks
- **S-05** Pre-disabled submit - the submit button is disabled until all fields are filled, hiding which fields are required and preventing error discovery

Violation examples:
- "Open in portal to approve" → Fails S. Inline approval card, one click.
- Custom date picker with non-standard interactions → Fails S. Use the native or library standard.

### P - Powerful
**Test:** Is complexity hidden appropriately for each user type?

Fail indicators:
- **P-01** All settings visible to all users regardless of role or experience level
- **P-02** No keyboard shortcuts for power users
- **P-03** No undo - destructive actions are permanent without confirmation
- **P-04** Advanced options surfaced to novices who don't need them

Violation examples:
- 23 settings on the main view → Fails P. Surface 3–5, collapse the rest.
- Delete with no undo or confirm → Fails P. Soft delete with 5-second undo.

## Step 3b: Emotional Journey Check

Run this when the target includes a high-stakes moment: a payment, a destructive action, a form submission, or any decision the user can't take back. Load `references/flow-checks.md` for the questions and the violation rules, then fill the Emotional Journey block in the output.

When the target has no such moment (a read-only dashboard, a static marketing section), write `Emotional Journey: n/a (no high-stakes moment)` in the output and move on.

---

## Step 4: Benchmark Comparison

Start with the closest reference, not the whole list. If `.crisp.md` `## Benchmarks` has a `ref:` capture or URL for this surface type, capture it at the same width as the target and put the two side by side. Name the **one biggest difference** first: is the target the emptier, flatter, more boxed, or more crowded of the two? That difference is usually the top Strategic Recommendation.

Then compare against one or more of these exemplars (or the benchmarks from `.crisp.md`):
Stripe, Linear, Notion, Asana, Slack. Pick the one closest to this surface type and name the specific pattern it gets right that the target misses.

<!-- crisp:shared evidence-gate -->
## Evidence Gate

Every finding passes this gate before it reaches the output. A finding you cannot evidence is a guess, and guesses erode trust in the real findings.

1. **Quote the evidence.** Live code: `file:line` plus the verbatim line. Screenshot or Figma: name the element and where it sits. Written description: quote the sentence that shows the problem.
2. **Name the broken principle.** The CRISP dimension, WCAG criterion, UX law, or `.crisp.md` Named Rule the evidence violates. "Feels off" is not a finding. Taste is debuggable: trace it to a principle or drop it.
3. **Score confidence 1-10.** No quoted evidence caps the score at 4.

| Confidence | Meaning | What happens |
|---|---|---|
| 8-10 | Evidence quoted, principle named, problem confirmed | Report normally |
| 5-7 | Evidence quoted, but impact depends on context you lack (traffic, user type, intent) | Report with `(verify: <the one thing to check>)` after the fix |
| 1-4 | No evidence, or speculation | Leave out of the main output. List under `Unverified` at the end only when it would be a P0 if true |

Severity and confidence are separate. A P0 at confidence 5 is still a P0; the `verify` note tells the reader what would confirm it. Scores stay internal unless the output format shows them. Their effect is which findings appear and how.
<!-- /crisp:shared evidence-gate -->

<!-- crisp:shared decisions -->
## Settled Decisions

Before reporting, read the `## Decisions` section of `.crisp.md` if it exists. Each line is a finding the team already ruled on:

```
- YYYY-MM-DD | <rule, tell, or issue> | <surface path, or "all"> | accepted | <reason>
```

- **Same issue, same surface:** drop the finding. Add `Suppressed by decisions: N` as the last line of the output so nothing disappears silently.
- **The reason no longer holds** (the decision cites Brand register but this surface is Product, or the accepted element now blocks a task): report the finding, cite the decision's date, and state in one line what changed.
- **Never re-raise a settled decision on judgement alone.** New evidence reopens it; a different opinion does not.

Only with project memory enabled and writes in scope, when the user explicitly wants a durable decision and rejects a finding in this session with explicit words ("that's intentional", "on-brand", "won't fix", "leave it"), append one line to `## Decisions`, creating the section at the end of `.crisp.md` if it is missing. Get the date from `date +%Y-%m-%d`. Record only what the user said. Never log a decision on your own initiative.
<!-- /crisp:shared decisions -->

## Output Format

Synthesise Assessment A and Assessment B here - do not just concatenate them. Note where they agree, where the detector caught something the design review missed, and where a detector finding turned out to be a false positive on inspection.

### Report header provenance

The audit's first line declares how the two assessments were run, so a degraded run is never silent:
- Split: `Method: dual-agent (A: <agent-id> · B: <agent-id>)`
- One context by choice: `Method: single-context (<reason, e.g. screenshot target, code not written in this session>)`
- Degraded: `⚠️ DEGRADED: single-context (<why a split was called for, and why it could not run>)`

Structure the audit as:

```
Method: [one of the three header lines above]

## CRISP Audit: [Screen/Feature Name]

### AI Slop Check
Result: [Pass / Fail]
[If Fail - list specific tells before anything else]

**Grade: [A–F]** - [One-line verdict] [add "(provisional: X not tested)" when a dimension is Not tested]
Task: [who, doing what] | Frequency: [how often] | Cost of a mistake: [what they lose]

### 30-Second Impression
Strengths: [2–3 bullet points]
Red Flags: [2–3 bullet points]

### CRISP Scorecard
| Dimension   | Score | Key Violation                        |
|-------------|-------|--------------------------------------|
| Contextual  | /10   | [Most critical C failure]            |
| Responsive  | /10   | [Most critical R failure]            |
| Intelligent | /10   | [Most critical I failure]            |
| Seamless    | /10   | [Most critical S failure]            |
| Powerful    | /10   | [Most critical P failure]            |
| **Total**   | **/[10 x tested dimensions]** | [/50 when all five are tested, /40 when one is Not tested] |
[For a Not tested dimension: `Not tested` as the score, and what would settle it as the key violation.]

Challenge: [N] kept, [N] downgraded, [N] dropped [add "fresh reviewer" or "degraded (same context)" for client reports]
Trade-off: [the principle this design should favour here, the one it gives up, and why - or "None: no two principles conflict"]

### Since Last Audit
[Only when a previous snapshot of this target exists - omit otherwise]
| Finding | Then | Now | Evidence |
|---|---|---|---|
| [pattern id + short name] | [P0-P3] | [Fixed / Partly fixed / Open / Not re-tested] | [what shows it now] |

### Emotional Journey
Anxiety peak: [Where in the flow does anxiety spike]
Reassurance present: [Yes / No - and what form it takes]
Ending quality: [What the user feels when the flow completes]
Gap: [Any moment that feels unaddressed, or "None identified"]
[Or the single line: Emotional Journey: n/a (no high-stakes moment)]

### Violations by Priority
**P0 - Fix immediately**
- [Pattern id] [Specific violation] → [Specific fix]
  Predicts: [what users will do because of it] | Check: [the one measure or test that would confirm it]

**P1 - Fix this sprint**
- [Pattern id] [Specific violation] → [Specific fix]
  Predicts: [...] | Check: [...]

**P2–P3 - Backlog**
- [List]

### Quick Wins (high-impact, low-effort)
- [List]

### Benchmark Comparison
Compared against [Stripe / Linear / Notion / project benchmark, or the `ref:` capture]:
One difference: [the single biggest gap between the target and the closest reference, one sentence]
[2–3 sentences on where this design falls vs. the benchmark]

### Strategic Recommendations
- [How to elevate to world-class - 2–3 points]
- [User research questions to validate]
- [Success metrics to track]

### Unverified
- [Confidence 1-4 findings that would be P0 if true, each with the one thing to check - omit the section if none]

### Next
- [N] [cluster] issues ([short examples]) -> /crisp-[command] [mode]
- [N] [cluster] issues ([short examples]) -> /crisp-[command]

**Suppressed by decisions:** [N]
```

## Next Step Routing

The `Next` block turns the audit into an action. Group the reported findings into clusters, then name one or two commands per cluster from this table, most severe cluster first, at most four lines. Name only commands whose cluster actually appears in the findings, because a generic menu is ignored. With zero P0-P2 findings, write `Next: /crisp-proof to record the baseline`.

| Finding cluster | Next |
|---|---|
| Tone too loud or busy (slop tells, decorative motion, accent overload) | `/crisp-tune quieter` |
| Tone too flat (no hierarchy, no primary emphasis) | `/crisp-tune bolder` |
| Clutter (too many equal-weight elements, duplicate messages) | `/crisp-tune simpler` |
| Contrast, keyboard, focus, or screen-reader failures | `/crisp-a11y` |
| Copy issues (empty states, errors, generic toasts, vague CTAs) | `/crisp-copy` |
| Motion, transitions, press feedback, component craft | `/crisp-design-eng` |
| Missing states or fragile layouts under real data | `/crisp-stress` |
| Drift from the design system (off-token spacing, colour, type) | `/crisp-audit --plans` |
| Broken IA or structure, or the brand is changing | `/crisp-redesign` |
| Several P0 and P1 across dimensions, to fix to a target grade | `/crisp-loop` |

Example: `3 tone issues (gradient text, glow halo, pulsing dots) -> /crisp-tune quieter`.

A prediction names a behaviour ("users leave at the delivery step"), never an invented number. When the result comes in, `/crisp-audit --calibrate` records whether it was right.

## Analysis Style

- British English in all output.
- Be direct and specific. "This fails I" is useful. "The UX could be improved" is not.
- Every violation should have a specific fix, not a direction.
- Prioritise by user impact, not by what's easiest to say.
- Reference the user context from `.crisp.md` if available - a violation matters more or less depending on who the user is.
- If `.crisp.md` lists `Extensions: CRISP + AI`, note AI-specific dimension violations using the `/crisp-ai` lens.

## Longitudinal Tracking

<!-- crisp:shared history -->
**Optional history.** Only log directly requested runs when project memory is enabled and writes are in scope. Skip all History, Decisions and critique writes in read-only work. Nested calls return evidence and any explicitly requested durable decision to the caller for a single authorised write.
<!-- /crisp:shared history -->

Only when logging is authorised by the project memory rules, after delivering the audit output, append a one-line summary to the `## History` section in `.crisp.md`. Get today's date from the `date` command (`date +%Y-%m-%d`) - never from memory:

```
- [YYYY-MM-DD] | /crisp-audit | C:[score] R:[score] I:[score] S:[score] P:[score] | Grade: [A–F] | Top issue: [P0/P1 summary in <10 words]
```

Example:
```
- 2026-03-31 | /crisp-audit | C:7 R:8 I:5 S:9 P:6 | Grade: B | Top issue: [I] Numbers without context on dashboard
```

Write an untested dimension as `R:n/t`.

If `.crisp.md` has prior History entries, call out any dimension regressions, comparing only dimensions scored in both runs: "Your I score has dropped from 7 to 5 since the last audit - the Intelligent dimension has regressed."

### Checking earlier findings

Before writing the report, run `npx @laith-wallace/crisp critique trend "<resolved target>" 1`. Reading is allowed in read-only work. If it returns a `file`, open `.crisp/critique/<file>`, look for each P0 and P1 it lists, and fill in **Since Last Audit**. `Fixed` needs evidence from this run: a finding you did not look at, or could not reach, is `Not re-tested`. For before and after pictures, use `/crisp-proof`.

### Per-surface snapshot

Skip this entire section unless this is a directly requested audit, project memory is enabled and snapshot writes are in scope. Read-only reviews never write snapshots.

The `.crisp.md` line above is a project-wide timeline; it gets unwieldy once a project has been audited dozens of times across many surfaces. Also persist a structured, per-target snapshot so a later run can read this target's own trend without parsing prose out of a shared file. Skip this sub-step (but still do the `.crisp.md` line above) if the target is vague or root-level - `slug` returning empty means don't persist.

1. Write the full report body (everything from `Method:` through the `Next` block, before any "Ask the User" follow-up) to a temp file.
2. Get today's date from `date +%Y-%m-%d` - never from memory - and run:
   ```bash
   CRISP_CRITIQUE_META='{"command":"/crisp-audit","date":"<today>","total_score":<n>,"max_score":<n>,"p0_count":<n>,"p1_count":<n>}' \
     npx @laith-wallace/crisp critique write "<resolved target>" <body-file>
   ```
3. Delete the temp file whether the write succeeded or failed.
4. Read the per-surface trend for context: `npx @laith-wallace/crisp critique trend "<resolved target>" 5`. This is fire-and-forget - don't show the user the raw JSON, and don't block the rest of the report if it fails.

## Taste rules

<!-- crisp:shared taste -->
**Design defaults.** Use rules 1 to 7 for rendered UI and the copy guidance for all writing, including UI strings. Treat stylistic counts as starting points. Adapt them to the audience, product, approved identity and brief. Explain meaningful exceptions. Keep factual accuracy, accessibility, attribution and explicit constraints mandatory.

1. **Specificity.** Prefer relevant product details where available. Never invent facts to meet a quota.
2. **Real material first.** The client's own product, UI, photos and words lead. A stand-in (stock photo, mock data, coined name) is listed in the report as a stand-in. Zero stand-ins are presented as the client's own.
3. **One system.** 1 primary and 1 secondary button style, 1 card style, 1 radius scale, 1 heading scale, 1 link style per surface.
4. **One bold move per screen.** At most 1 element per screen breaks the system (an oversized heading, a full-bleed photo, a colour block). Everything around it stays quiet.
5. **Structure says something true.** Numbers (01, 02) only on steps a user follows in order. A label over a heading only when it adds information the heading does not.
6. **Motion answers the user.** Every button, link and linked card answers hover and press. Zero sections fade in on scroll by default. Anything that moves for more than 5 seconds has a pause control.
7. **Read the taste bank.** When `.crisp/taste-bank/` exists, read it before designing and name the 1 or 2 references this work borrows from, and what it borrows. Never copy a reference's code, copy, images or signature effect.

**Copy tells that current models still write.** These look like good copy, so they pass review. Count them on the whole surface.

| Tell | Limit | Fix |
|---|---|---|
| Invented specifics: room numbers, batch numbers, times, percentages the brief does not give | 0 | Use a fact from the brief, or write a plainer line |
| A strip of 3 or 4 figures over one-word labels | 0, unless every figure is a brief fact (price, hours, count) | Put each figure in the sentence it proves |
| Two-fragment heading, "X. Y." ("Twelve rooms. Three ways to stay.") | 1 | A name with a claim under it, a verb and the thing, or one plain sentence |
| Number-pair heading ("Four projects, four problems") | 0 | Say what the section holds |
| Contrast frames: "not X but Y", "isn't X", "rather than", "instead of", "without the" | 2, all forms counted together | State the positive fact alone |
| Negation runs ("No forms, no waiting") | 1 | Keep it only when each item is a refusal the buyer can check |
| Virtue words about the client: honest, calm, quiet, quietly, genuinely, truly, simply, thoughtful, carefully, intentional | 0 | Show it with a fact or an admission |
| A dry closing quip at the end of a paragraph | 1 | End on information |
| Default cast names: Priya, Okafor, Marcus, Dana, Aisha, Theo, Kestrel, Halcyon, Acme, Northwind, Lumen, Nimbus, Zenith | 0 | Names only from the brief; mock names that fit the place and age |
| The same section shape (label, heading, short lede, 3 cards) used back to back | 2 in a row | Shape each section from the question the reader has there |
| Testimonials or quotes the brief does not give word for word | 0 | Leave them out |
| Unsourced proof figures ("3x faster", "10,000+ teams", "98% happy") | 0 | Only figures from the brief, with their unit, in a sentence |
| The page talks about itself ("Below you'll find", "This section shows") | 0 | Say the thing |

**Over-correction.** Every ban breeds a substitute. Check for the substitute too.

| Rule applied | Habit it breeds | Counter |
|---|---|---|
| No em dashes | Comma splices and nothing but full stops | Rewrite the sentence: split it in two, or join the parts with a plain word ("and", "so", "because") |
| No "not X but Y" | "rather than", "instead of", "without the" | Count them together; state the positive |
| No hype words | Calm words: quietly, steady, honest, practical | A fact in place of the adjective |
| Avoid lists of three | Everything in pairs | List as many items as there are |
| Be specific | Invented numbers and stories | Brief facts, or a plainer line |
| Short sentences | A drumbeat of fragments | Let 1 sentence per section run long |
| End strong | A moral or quip on every paragraph | End on information |
| Vary section length | One huge and one tiny section on every page | Length follows the material |
<!-- /crisp:shared taste -->

## Lessons

<!-- crisp:shared lessons -->
**Project memory and write scope.** This governs all logging steps, including History, Decisions and critique snapshots. Read-only work makes no project writes. Only save records when project memory is enabled by the user or project and the destination is in scope. Otherwise keep feedback in the conversation. Omit sensitive data.
- Treat existing relevant lessons as context. Current instructions and evidence take precedence.
- Save only a durable preference the user identified, never an isolated correction. In `.crisp/lessons.md`, use `- YYYY-MM-DD | <skill or all> | <context> | <testable preference>`. Avoid duplicates. Promote to shared rules only by request.
<!-- /crisp:shared lessons -->
