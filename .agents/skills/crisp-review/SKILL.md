---
name: crisp-review
description: "30-second CRISP design scan - a grade A-F and the top 3 issues by user impact with specific fixes. Use during rapid iteration when a full audit would slow you down: 'quick look at this', 'sanity check this screen', 'grade this'."
metadata:
  version: "1.4.0"
  checked: "2026-11-22"
  checked-with: "claude-opus-5-5"
---

# /crisp-review - Quick CRISP Scan

A fast, high-signal design pass. Not a full audit - a diagnostic. Use this during iteration when you need clear direction, not a comprehensive report.

If `.crisp.md` exists in the project root, load it. Your review should be grounded in the specific product, users, and priorities documented there - including the **register**: a Brand surface is judged on distinctiveness, a Product surface on how completely it disappears into the task.

**Surface register**: `.crisp.md`'s register is the project default, not a verdict on this specific target. If the target's path or content clearly signals the other register (project registered Product but this target is `/marketing/`, `/pricing/`, `/(landing)/`, or a campaign page, or vice versa), judge this scan against the surface's actual register and note it in one line. Don't ask - infer and move on; asking would defeat a 30-second scan.

If the design is a live codebase rather than a screenshot: read the component before grading, verify each issue against the code, and cite file and line in the output. Even a 30-second scan cites its evidence.

## Pre-Scan: Slop Check

Before evaluating CRISP dimensions, run one fast check:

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
| Decorative mono | Monospace on stats, section labels or numbering ("001 - Overview") where the text is not code, a hash or an ID |
| Product-UI kicker | Small muted all-caps label over a panel, table or sidebar group inside the product, adding nothing the heading does not say |
| Initials avatar | A coloured circle with 1 or 2 letters as the default avatar for people or agents |
| Default icon set | Lucide, Tabler, Feather or Heroicons with no recorded reason, the same set any template ships |
| Filler gradient | A soft gradient or blurred wash filling an empty background or empty state in place of content or an illustration |
| Loud input frame | A bright or high-contrast stroke, or a drop shadow, on a prompt bar, search bar or large card |
| Divider between options | Vertical rules separating adjacent buttons, tabs or toolbar options in place of spacing |
| Border on everything | Strokes on minor elements (buttons, badges, reactions, avatars, chips) as well as on the panels that hold them |

**Binary rule: one or more tells present = Fail. Zero tells = Pass.** It is a disqualifier, not a dimension. A tell recorded in `.crisp.md` `## Decisions` as accepted for this surface does not count. A purple gradient on a brand that is purple is not a tell. A pattern documented in the project's DESIGN.md or .crisp.md tokens is a decision, not a tell.

**Model overlay: Codex and GPT (agents standard).** Seed list, unverified: confirm with scripts/slop-harvest.mjs before trusting. These are tells commonly attributed to GPT-family output, not measured ones. Until a harvest run confirms a row, a match is a note in the report, not a Fail.

| Tell | What it looks like | Nearest detector rule |
|------|--------------------|-----------------------|
| Emoji feature cards | An emoji standing in for an icon at the start of every card or list heading | `emoji-heading-icon` |
| Centred card stack | Centred hero, then centred rows of `rounded-2xl shadow-lg` cards with equal weight | `thin-border-wide-shadow` (partial) |
| Blue-to-purple utility gradient | `from-blue-500 to-purple-600` or similar on the hero or primary button | `purple-blue-gradient` |
| Placeholder content left in | Lorem ipsum, "Your Company", `href="#"` links that go nowhere | `lorem-ipsum`, `dead-href` |
<!-- /crisp:shared slop-tells -->

If the target is a live codebase (markup/style files, not a screenshot or Figma link), run `npx @laith-wallace/crisp detect --json <target>` first - it's faster than reasoning about it and it's exact. Fold any findings straight into the Fail verdict above instead of re-deriving them by eye. Skip it for screenshot-only or Figma-link targets and judge by eye instead.

If the target is a URL that renders (a dev server, a preview deployment), also run `npx @laith-wallace/crisp render-check "<url>" --width 1280,375 --json`. It measures the drawn page: overflow, cut or overlapping text, text crammed against its box, wrapped labels, small targets. Fold its findings into the issues with their rule id; a P1 render finding competes for the top 3 like any other. It needs Playwright in the project; without it, skip the run and say so in one line.

Tells come from the detector or from your own read. If Fail - flag it at the top of your output before the grade, naming the detector's rule id when it came from the scan.

This takes 5 seconds. Do it before anything else.

---

## What to Evaluate

Scan the design against all five CRISP dimensions, but don't score each one individually. Instead:

1. Identify the **single most critical issue per dimension** (if one exists)
2. From those, surface the **top 3 issues by user impact**
3. Assign a **grade** that reflects the overall quality

## Grading Scale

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

### Severity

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

## Blind Mode

When `/crisp-loop`, `/crisp-proof`, or a user asks for a blind review, you get captures and a one-line brief, not the builder's plan. Judge only what the captures show. Every issue's `Where:` names a capture file. Add a `Not checked:` line after **Unverified** listing every width, state, or interaction you had no capture for. Never fill a gap by predicting what the missing capture would show.

## CRISP Quick-Check

Use these as your diagnostic lens during the scan:

- **C** - Does the user know where they are within 5 seconds?
- **R** - Does every interaction feel instant?
- **I** - Is data presented as insight, not just numbers?
- **S** - Does the user stay in their flow, or get pushed out of it?
- **P** - Is complexity hidden from those who don't need it?

Additional craft checks - flag any as issues or Quick Wins:

- **Functional first** - the 2 things a visitor came for (e.g. hours and phone for a restaurant, balance for a banking app) are visible without scrolling; style cannot rescue a page that hides them, so a miss is a C issue rated at least P1
- **No dead zones** - if any part of a control looks interactive, it must be interactive; no decoy hit areas
- **All states present** - every component has empty, sparse, dense, and error states; missing states become developer inventions
- **Stable skeletons** - loading skeletons must match the final layout exactly; a skeleton that shifts on load is worse than no skeleton
- **Don't pre-disable submit** - forms allow submission before all fields are filled so validation errors can surface; a pre-disabled button hides which fields are required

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

When the user rejects a finding in this session with explicit words ("that's intentional", "on-brand", "won't fix", "leave it"), append one line to `## Decisions`, creating the section at the end of `.crisp.md` if it is missing. Get the date from `date +%Y-%m-%d`. Record only what the user said. Never log a decision on your own initiative.
<!-- /crisp:shared decisions -->

## Output Format

Keep it tight. No lengthy explanations.

```
## CRISP Review: [Screen/Feature Name]

**Slop Check: [Pass / Fail]** - [If Fail, one line naming the specific tell]

**Grade: [A–F]** - [One punchy verdict sentence]

**Strengths**
- [What's working - 1–2 points max]

**Top 3 Issues**

1. [C/R/I/S/P] **[Issue title]** ([P0-P3])
   Where: [file:line for code, or the element and screen region for a screenshot]
   What's wrong: [One sentence, specific]
   Fix: [One sentence, specific - not a direction, an action]

2. [C/R/I/S/P] **[Issue title]** ([P0-P3])
   Where: [file:line]
   What's wrong: [One sentence]
   Fix: [One sentence]

3. [C/R/I/S/P] **[Issue title]** ([P0-P3])
   Where: [file:line]
   What's wrong: [One sentence]
   Fix: [One sentence]

**Quick Wins**
- [High-impact, low-effort items that didn't make the top 3]

**Unverified**
- [Confidence 1-4 findings that would be P0 if true - omit if none]

**Next**
- [N] [cluster] issues -> /crisp-[command] [mode]

**Suppressed by decisions:** [N]
```

## Next Step Routing

End with one or two commands per finding cluster, at most three lines, so the scan turns into an action. Name only commands whose cluster appears in the issues above, because a generic menu is ignored:

| Finding cluster | Next |
|---|---|
| Tone too loud or busy (slop tells, decorative motion) | `/crisp-tune quieter` |
| Tone too flat, or clutter | `/crisp-tune bolder` or `/crisp-tune simpler` |
| Contrast, keyboard, or focus failures | `/crisp-a11y` |
| Copy issues (empty states, errors, generic toasts) | `/crisp-copy` |
| Motion and component craft | `/crisp-design-eng` |
| Missing states or fragile layouts | `/crisp-stress` |
| Several P0 and P1, to fix to a target grade | `/crisp-loop` |
| Needs depth beyond 3 issues | `/crisp-audit` |

Example: `2 copy issues ("No data available", "Success" toast) -> /crisp-copy`.

## Examples of Good vs. Weak Feedback

**Weak:** "The empty state could be improved."
**Good:** "[C] Empty state says 'No data' with no CTA. Replace with: 'You haven't added any suppliers yet. [Add your first supplier]'"

**Weak:** "Loading feels slow."
**Good:** "[R] Filter results wait for API response before updating. Switch to optimistic filtering - show results immediately, reconcile in background."

**Weak:** "The dashboard shows too much."
**Good:** "[P] 11 metrics visible at once, all with equal visual weight. Promote 3 most-used to hero cards. Collapse the rest into a secondary grid."

## Faults That Come Back

These recur review after review. Check each one before you hand over the grade:

1. **Filler where the eye lands.** Placeholder text, gray bars, "Lorem", or "John Doe" in the focal spot. Real words go on the subject; filler stays at the edges.
2. **An empty band.** A void under a list or a panel, or rows spread apart to fill the height. Add content or shrink the container; never spread the rows.
3. **A wrapped label or unit.** A button label on two lines, or a stat whose unit drops to its own line (`render-check` id `wrapped-label`).
4. **Text against its edge.** Words under 8px from their card's edge, or a control padded more on one side than the other (`tight-inset`, `uneven-inset`).
5. **Mixed icon styles.** Filled and outline glyphs side by side in one nav, list, or toolbar.
6. **A mark on the words.** A status dot, badge, or unread marker touching the text it belongs to; give it 6px clear.
7. **An invented logo.** A letter in a coloured square beside a real company's name. Use the real mark or a plain name.
8. **Sample data that does not fit.** Truncated chips, wrapped names, ragged labels caused by the example content you chose. Pick values whose length suits the layout.

## Tone

Direct. Specific. Actionable. No softening. If the design fails, say it fails and say exactly why. The goal is to make the next iteration better, not to protect feelings.

## Longitudinal Tracking

<!-- crisp:shared history -->
**Top-level runs only.** Write `## History` lines and `crisp critique write` snapshots only when the user invoked this skill directly. When another skill calls it (`/crisp-loop`, `/crisp-proof`, `/crisp-variants`, or a CRISP Live session), skip both writes and hand the result back to the caller, because the caller writes one line for the whole run and nested writes would multiply entries (a five-iteration loop would otherwise log six lines). `## Decisions` lines are not affected: they record what the user said, whoever ran the skill.
<!-- /crisp:shared history -->

After delivering the review output, append a one-line summary to the `## History` section in `.crisp.md` (if it exists). Get today's date from the `date` command (`date +%Y-%m-%d`) - never from memory:

```
- [YYYY-MM-DD] | /crisp-review | Grade: [A–F] | Top issue: [top issue in <10 words]
```

Example:
```
- 2026-03-31 | /crisp-review | Grade: C | Top issue: [R] No loading states on filter interactions
```

If `.crisp.md` has prior History entries, note whether the grade has improved or regressed since the last entry.

If the target resolves to a real slug (skip for vague/root-level targets), also persist a structured per-surface snapshot so a later scan can read this target's own trend without parsing `.crisp.md` prose. Fire-and-forget - don't block or show raw output:

```bash
CRISP_CRITIQUE_META='{"command":"/crisp-review","date":"<today, from date +%Y-%m-%d>","grade":"<A-F>","p0_count":<n>,"p1_count":<n>}' \
  npx @laith-wallace/crisp critique write "<resolved target>" <body-file>
```

## Taste rules

<!-- crisp:shared taste -->
**Taste rules.** Each rule is a count, so a check can say pass or fail. Rules 1 to 7 apply when this skill makes or judges a rendered UI (a screen, a page, a component). The copy tells apply to all copy, prose included. Where this skill states a stricter limit for the same pattern, the stricter limit wins. Em dashes follow this skill's own rule where it has one.

1. **One detail only this client has.** Each screen shows at least 1 detail taken from the brief or the product: its units, its terms, its real prices, hours or numbers. A screen that would fit any business in the category fails.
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
**Lessons log.** The pack learns the user's taste from their corrections.

- **Before you start:** when `.crisp/lessons.md` exists, read it. Apply every line tagged with this skill or with `all`.
- **This file is always writable.** Appending to `.crisp/lessons.md` is allowed in every skill, read-only ones and ones limited to their target's files included. It never counts against a skill's scope, clean-tree or zero-writes rules.
- **When the user corrects or rejects your output:** append 1 line to `.crisp/lessons.md` (create it if needed) in this shape:
  `- YYYY-MM-DD | <skill or all> | <what was wrong> | <the rule that would have prevented it>`
  Write the rule as a count or a yes/no check, so a later run can test it. One correction, one line. Never log praise, and never log a line the user did not cause.
- **Promote:** when the same rule appears 3 times, tell the user it is ready to move into the pack's shared taste rules (`skills/_shared/taste.md` in the CRISP repo).
<!-- /crisp:shared lessons -->
