---
name: crisp-awwwards
description: Build or score a website to award-jury standard as one chain - brief, two references, a six-line direction the user approves, tokens, one signature moment specified before code, a complete static page first, then motion on a single scroll engine, a craft pass, speed and accessibility hardening, and a blind jury score out of 10 weighted Design 40, Usability 30, Creativity 20, Content 10. Calls the existing CRISP skills in order and holds the rules none of them hold. Use when "awwwards-level site", "award-winning website", "agency-grade", "make this portfolio / studio / brand / launch site feel premium", "site of the day quality", "is my site awwwards-worthy", or "score my site like a jury". Not for a site that is one 3D scene (use /crisp-3d), a page whose only job is conversion (use /crisp-funnel), app screens and dashboards (use /crisp-redesign or /crisp-audit --plans), or one effect in an existing page (use /crisp-design-eng).
license: MIT
metadata:
  version: "1.0.0"
  author: Laith Wallace - FlowConverts
  adapted-from: Ideas only, rewritten, no code or text taken - SandroHub013/awwwards-skill (jury weights as a build method, one signature moment), MengTo/Skills build-awwwards-quality-sites (direction before code, honest assets, one scroll engine, static first frame), Ga14ctic/awwwards-skill (one committed register, a motion lens per surface, build gotchas), Z4YT0N/awwwards-skill (static direction approved before motion, blunt review that ends in a fix order), and unslop by Damir Sokolovsky @heydamir, github.com/heydamir/unslop, CC BY 4.0 (the five direction lines, quiet chrome around one bright moment, the template check)
---

# /crisp-awwwards - One Idea, Built to a Jury's Score

An award jury does not score a style. It scores four things with fixed weights, and it clicks through to the inner pages. This skill turns those weights into a build order, chains the CRISP skills that already do each part, and adds the rules none of them hold.

| Criterion | Weight | What the jury looks at |
|---|---|---|
| Design | 40% | Hierarchy, type, colour with intent, spacing, and the same care on every page |
| Usability | 30% | Clear navigation, speed, phone layout, keyboard and screen reader access |
| Creativity | 20% | One idea people can say out loud, one interaction they have not seen |
| Content | 10% | Real copy, real pictures, art direction that fits the words |

Two things follow, and every phase below serves them:

1. **Usability is a design constraint, not a QA phase.** A beautiful page that loads in 5 seconds and breaks on a phone scores below a plain fast one. Speed and access are decided in Phase 3, not found in Phase 9.
2. **One signature moment, not twenty effects.** Scattered effects cost points in Design and in Usability. One moment gets the motion budget. Everything else stays quiet.

This is an acceptance bar. Never call the result award-winning, award-level or jury-approved in the site, the copy or the report. The score in Phase 10 is a prediction by a judge in this session, and the report says so.

You are the manager. The agent builds. You pick the references, approve the direction, and decide when it is good enough. This skill never makes those three calls for an attended user.

Load `.crisp.md` if it exists.

## When to use / not use

| Use this | Use the neighbour instead |
|---|---|
| A portfolio, studio, brand or launch site that has to look and feel premium | A page whose only job is conversion -> `/crisp-funnel` |
| "Is my site awwwards-worthy?" (`--review`) | A quick grade of any UI -> `/crisp-review` |
| A site with one scroll or motion idea at its centre | A site that is one 3D scene -> `/crisp-3d` |
| | Admin screens, dashboards, settings -> `/crisp-redesign` or `/crisp-audit --plans` |
| | One hover or one canvas effect in an existing page -> `/crisp-design-eng` |

If the target is a dashboard, a CRUD screen or a settings page, say this skill is the wrong tool, name the neighbour, and stop.

## Inputs

| Input | Default | Notes |
|---|---|---|
| What it is | required | One line: what the site is for and who visits it |
| References | ask | 2 sites or captures. Without them, `/crisp-research` finds them in Phase 2 |
| `--review <url or path>` | off | Score an existing site. Runs Phases 9 and 10 only and changes no files |
| `--target-score` | `7.0` | Weighted jury score that ends the loop. Usability alone must also reach 7 |
| `--max-rounds` | `5` | Hard cap on score-and-fix rounds |
| `--stack` | inferred | The project's framework, or one self-contained HTML file for a pitch |

## The chain

Run the phases in order. Each phase writes a file the next phase reads. Skip a phase only when its file already exists and the user says it still holds.

| Phase | Skill | Writes | The next phase needs |
|---|---|---|---|
| 1 Brief | `/crisp-brief` | `.brief.md` | Who visits, what they must feel, the pages, the one action |
| 2 References | `/crisp-research`, or `/crisp-study --canvas` per reference | `.research.md` | 2 references, each seen, one idea taken from each |
| 3 Direction | this skill | `.crisp/awwwards/direction.md` | Six lines and the budgets, approved by the user |
| 4 System | `/crisp-worlds --refs`, or `/crisp-study` for an existing brand | `DESIGN.md` | Type, colour roles, grid, spacing, one easing curve |
| 5 Signature | this skill | `.crisp/awwwards/signature.md` | Trigger, phases, timing, phone version, still version |
| 6 Static build | this skill, `/crisp-copy` | the site, no motion | Every page complete and usable with JavaScript off |
| 7 Motion | this skill, `/crisp-design-eng` | the site, with motion | One scroll engine, the signature moment, quiet reveals |
| 8 Craft pass | `/crisp-design-eng`, `/crisp-copy` | the site | Every state, 404, favicon, share image, inner pages to home standard |
| 9 Hardening | `crisp render-check`, `/crisp-a11y`, `/crisp-stress` | report rows | Budgets met on a throttled phone profile, zero P0 |
| 10 Jury score | this skill, with a fresh judge | `.crisp/awwwards/score.md` | Weighted score at or above target, or an honest stop |
| 11 Proof | `/crisp-proof` | `.artifacts/proof/` | First build against final, same pages, same widths |

## Phase 2 - references the agent can see

A link is not a reference until the agent has looked at the picture.

- Pick exactly 2. For each, write the one idea you take, as a noun phrase: "one long image the type sits inside", "navigation that is a table of contents".
- Take pacing, contrast, image treatment and motion principle. Never take a reference's layout, copy, images, logo, code or its signature effect.
- When `.crisp/taste-bank/` holds a fitting reference, use it and say so.

## Phase 3 - the direction, then stop

Write `.crisp/awwwards/direction.md` before any markup. Six lines, each drawn from what the product does and who it is for, never from a trend.

| Line | What it says |
|---|---|
| Product | What it does and for whom, in one plain sentence |
| Concept | The one idea, in one sentence that is not about animation. "A studio site you read like a contact sheet" passes. "It has smooth scroll and 3D" fails |
| Character | 2 or 3 concrete words. `clean`, `modern`, `sleek`, `minimal` and `premium` are not allowed |
| World | The place or material the product belongs to. It sets the tint of the neutrals, the accent and the pictures |
| Moment | The one place that gets the motion, colour and craft budget. Phase 5 specifies it |
| Signature detail | One small thing only this product would have, used the same way everywhere. One, not five |

Then pick one register and hold it: brutal, editorial, kinetic, quiet luxury, retro-tech, organic, playful or industrial. Two registers on one page read as indecision.

Add the budgets to the same file. They are design decisions made here, because they limit what Phase 5 may ask for.

| Budget | Target | Floor (below this is a P0) |
|---|---|---|
| Largest content paint, throttled phone | 1.8s | 2.5s |
| Layout shift | 0.05 | 0.1 |
| Response to input | 100ms | 200ms |
| First view weight | 1.5MB | 3MB |
| Scroll frame rate on a mid-range phone | 60fps | 50fps |
| Display typefaces | 1, plus 1 body | 3 families in total |
| Motion libraries | 1 | 2 |
| Smooth-scroll engines | 1 | 1 |

Show the user the six lines, the register and the 2 references, and wait for a yes before Phase 4. Use a question tool when one exists. Skip the wait only when the user already said to carry on without asking. Headless runs state each pick as an assumption.

## Phase 5 - the signature moment

Write `.crisp/awwwards/signature.md` before building it. One moment, specified so that a second developer could build the same thing:

```
Moment: [name, and which page and section it lives in]
Why it belongs: [the concept line it makes visible]
Trigger: [load / scroll range / pointer / click]
Phases: [1. ... 2. ... 3. ...] with a duration or scroll length each
Easing: [the one curve from DESIGN.md]
Phone (375px, touch): [what it becomes - a designed version, not a smaller one]
Still: [what shows under reduced motion, with JavaScript off, or when WebGL fails]
Cost: [libraries and bytes it adds, against the Phase 3 budgets]
```

Pick the medium by what the concept needs: CSS, the motion library, video, or WebGL. Use WebGL only when depth, displacement or pointer response carries the concept. A shader as background decoration is not a signature moment. When the moment is a whole scene the camera moves through, hand the build to `/crisp-3d` and return here at Phase 8.

## Phase 6 - the whole page, static

Build every page with no motion and get it right before anything moves. Motion hides weak layout, and a jury sees the layout when the motion ends.

1. A complete site, not a hero: navigation, every section in order, a final action, a footer, and at least one inner page built to the home page's standard.
2. The first screen is the strongest composed moment on the site: the message, one primary action and at most one secondary, on space left calm for them.
3. Quiet chrome. Navigation, buttons and body text use tinted neutrals and one accent. Colour and material go to the moment from Phase 3.
4. Real copy from `/crisp-copy`. Every headline passes the "so what?" test: it says what this is for whom, in plain words, from facts the user gave.
5. Honest material. The rules are in `references/build-rules.md`. In short: no invented customers, logos, quotes or numbers, no faces presented as real people, and no logo wall without real proof.
6. Template check. Swap in another product's name. If the page still fits, push the concept harder in the copy, the picture and the signature detail.

Capture 1280 and 375 and show the user before Phase 7. A direction that is wrong is cheap to change now and dear after the motion is built.

## Phase 7 - motion

Follow `references/build-rules.md`. The rules that break builds most:

1. One motion library and one smooth-scroll engine, initialised once, wired to each other, refreshed after fonts and media load, and destroyed on cleanup.
2. The page is readable and usable before any intro finishes. Navigation, the message and the primary action never wait on an animation.
3. Give each surface one motion lens: restraint (most of the page), polish (the first screen and transitions), or play (the signature moment only).
4. Under `prefers-reduced-motion: reduce`, show the final state at once and turn off smooth scroll and scrubbed timelines. Shorter animations are not a reduced-motion version.
5. Split text keeps one unsplit accessible name, hides the split pieces from screen readers, and never splits a link.
6. CSS handles hover, focus and press. The motion library handles sequences. Two systems never drive the same property.
7. Mount any canvas after the first paint, with the hero text already on screen as HTML.

## Phase 8 - craft pass

This phase is where a clean site becomes a memorable one. Run `/crisp-design-eng` over the whole site, then check each row.

| Detail | Done when |
|---|---|
| States | Hover, focus, pressed, loading, disabled, error and empty exist for every control, inside the palette |
| Page change | Moving between pages has one designed transition, or none. Never a flash of unstyled content |
| Loader | Only when the first view truly needs one, under 2 seconds, and it shows real progress |
| Cursor and pointer effects | Add to the native behaviour, never replace it. Off on touch |
| Inner pages | Same type scale, spacing and care as the home page |
| Edges | 404 page, favicon, share image, page titles, a print-safe contact detail |
| Copy | No placeholder text, no hype words, no trailing full stops on short strings |

## Phase 9 - hardening

| Check | Command or skill | Pass |
|---|---|---|
| Rendered layout | `npx @laith-wallace/crisp render-check "<url>" --width 1280,375 --json` per page | 0 findings, or each one fixed |
| Speed | measured in a real browser with a throttled phone profile, per page | within the Phase 3 targets, never under a floor |
| Accessibility | `/crisp-a11y` | zero P0, a skip link, visible focus, keyboard reaches everything |
| Reduced motion | load with `prefers-reduced-motion: reduce` | all content visible, nothing scrubs or flies |
| JavaScript off | load with scripts disabled | every word and link is there |
| Worst-case content | `/crisp-stress` on the pages with user or CMS content | no P0 |
| Honesty search | search source and rendered text for placeholders, reference names, unsupported claims, uncredited media | 0 hits |
| Build | the project's build and `tsc --noEmit` where present | passes |

Measure. Never write a speed or frame number you did not read from a tool, and never report a desktop number as the phone result.

## Phase 10 - the jury score

Score with `references/jury-sheet.md`. The judge is a fresh sub-agent that sees only the captures at 1280 and 375 for the home page and one inner page, a screen recording or frame set of the signature moment, the measured numbers from Phase 9, and the brief. It does not see the code or this conversation.

```
Weighted score = Design x 0.4 + Usability x 0.3 + Creativity x 0.2 + Content x 0.1
```

Then loop, with a hard cap. Each round fixes the 3 gaps that move the weighted score most, re-runs the Phase 9 rows those fixes touch, captures again, and sends the new captures to a new judge. Write every round's scores to `.crisp/awwwards/score.md`. Stop at the target, at `--max-rounds`, or when a round changes the weighted score by less than 0.2. `/crisp-loop` is not the engine here, because its grade mode counts faults with `/crisp-review` and this loop scores against the jury sheet. Its scope rule still applies: list the files the loop may edit before round 1, and edit nothing outside them.

Two honest outcomes matter more than the number:

- **Concept ceiling.** When Creativity stays under 6 after 2 rounds, polish will not lift it. Stop, say the concept is the limit, and send the user back to Phase 3.
- **No gap found.** When the site already meets the target, say so plainly and list at most 3 small refinements with exact values. Never change a good site to show work.

## --review mode

For "is my site awwwards-worthy?". Changes no files.

1. Capture the home page and one inner page at 1280 and 375, and record the strongest interaction.
2. Run the Phase 9 measurements against the live URL.
3. Score with the jury sheet.
4. Report each criterion's score, the 3 fixes that move the weighted score most with the predicted score after them, and a blunt line on whether the concept is the ceiling.
5. End with a fix order: "Fix X first, then Y, then Z."

## Binary rules

1. No markup before `direction.md` holds all six lines, one register and the budgets.
2. The concept line contains no animation, scroll, 3D or effect word.
3. Exactly 2 references, each seen, each with one named idea taken.
4. Exactly 1 signature moment, specified in `signature.md` with a phone version and a still version before it is built.
5. The static build is complete at 1280 and 375 and shown to the user before any motion code.
6. 1 smooth-scroll engine and at most 2 motion libraries in `package.json` and in the page.
7. Every page reads in full with JavaScript off and under reduced motion.
8. Zero invented proof: customers, logos, quotes, numbers, partnerships.
9. At least 1 inner page is built and scored, not only the home page.
10. Every speed number in the report was measured this run on a throttled phone profile.
11. The judge is a fresh sub-agent. Without one, the report says `Judge: degraded (same context)`.
12. The words award-winning, award-level and jury-approved appear nowhere in the site or the report.
13. The user picks the references, approves the direction, and decides when it is good enough.

## Stop conditions

| Condition | Report |
|---|---|
| Weighted score and Usability at or above target, Phase 9 passes | `DONE` |
| Round cap reached | `CAPPED` with the best score and the top 3 gaps |
| Creativity under 6 after 2 rounds | `CONCEPT CEILING` - back to Phase 3, with what the judge said was missing |
| A budget cannot be met without cutting the signature moment | `BUDGET BLOCKED` - name the cost and ask |
| No real copy or pictures, and the user has none to give | `NO CONTENT` - build stops at Phase 6 with the slots named |
| Target is a dashboard or app screen | `WRONG TOOL` - name the neighbour skill |

## Report

```
## crisp-awwwards: [site name]

**Status:** DONE   (or CAPPED / CONCEPT CEILING / BUDGET BLOCKED / NO CONTENT / WRONG TOOL)
**Concept:** [one line]   **Register:** [one]   **Signature moment:** [name]
**References:** [A] - [idea]; [B] - [idea]
**Judge:** fresh sub-agent   (predicted score, not a jury result)

| Criterion | Weight | Start | End | Biggest change |
|---|---|---|---|---|
| Design | 40% | 5.5 | 7.5 | inner pages brought to the home page's type scale |
| Usability | 30% | 4.0 | 7.5 | canvas mounted after first paint, LCP 3.9s -> 1.7s |
| Creativity | 20% | 6.0 | 7.0 | signature moment given a designed phone version |
| Content | 10% | 5.0 | 7.0 | stock hero replaced with the studio's own photographs |
| **Weighted** | | **5.1** | **7.4** | |

| Page | LCP (phone) | CLS | INP | Weight | Render 1280 / 375 |
|---|---|---|---|---|---|
| Home | 1.7s | 0.02 | 90ms | 1.3MB | clean / clean |
| Work detail | 1.5s | 0.01 | 80ms | 0.9MB | clean / clean |

**Remaining**
- [gap] ([capture file or file:line])

**Weakest part:** [one line]   **What I would cut:** [one line]

**Next:** /crisp-proof for the before/after table
```

<!-- crisp:shared handover -->
## Handover Lines

End every report with these four lines. Each is a list or `none`; never omit a line.

```
Captured: [widths, themes, states and interactions you actually saw]
Not checked: [what you did not see, and why - "none" only when the Captured line covers every row of the evidence matrix]
Assumptions: [what you took as true without checking]
Unresolved: [findings still open, each with file:line or capture file]
```

An empty, failed, or `inconclusive` capture goes under `Not checked`, never under `Captured`. Ten green checks on a capture you did not look at are still not checked.
<!-- /crisp:shared handover -->

## Taste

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

## Longitudinal tracking

<!-- crisp:shared history -->
**Top-level runs only.** Write `## History` lines and `crisp critique write` snapshots only when the user invoked this skill directly. When another skill calls it (`/crisp-loop`, `/crisp-proof`, `/crisp-variants`, or a CRISP Live session), skip both writes and hand the result back to the caller, because the caller writes one line for the whole run and nested writes would multiply entries (a five-iteration loop would otherwise log six lines). `## Decisions` lines are not affected: they record what the user said, whoever ran the skill.
<!-- /crisp:shared history -->

Append one line to `## History` in `.crisp.md` if it exists. Date from `date +%Y-%m-%d`, never memory:

```
- [YYYY-MM-DD] | /crisp-awwwards | weighted [start] -> [end], usability [end] | [status] | [site]
```

The nested skill runs write no History lines of their own.
