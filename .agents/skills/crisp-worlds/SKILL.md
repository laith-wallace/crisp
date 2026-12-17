---
name: crisp-worlds
description: Show 3 genuinely different visual directions before any code is written, picked from a curated library of 30 worlds (each with an OKLCH palette, type pairing, layout grammar and real-world inspiration), next to the category default built on purpose as a baseline, in one local picker page with a Build this button per direction; the recommended direction borrows the best ideas from the others, and the chosen world becomes a linted DESIGN.md. With two references, it blends one idea from each into the recommendation. Use when "show me some directions", "what could this look like", "explore visual directions", "I don't want it to look like every other SaaS site", "moodboard this", or before a new product, homepage, rebrand or redesign has a look. Not for variants of one component in the real code (use /crisp-variants), extracting tokens from an existing site or screenshot (use /crisp-study), changing an existing surface (use /crisp-redesign), or building a landing page that converts (use /crisp-funnel).
license: MIT
metadata:
  version: "1.1.0"
  checked: "2026-11-22"
  checked-with: "claude-opus-5-5"
  author: Laith Wallace
---

# /crisp-worlds - Directions Before Code

The first idea an agent has for a new surface is the category default: the cloud-beige SaaS hero, the fintech blue gradient, three icon cards in a row. Arguing about it after it is built is expensive. This skill shows the default and three real alternatives side by side, before a line of product code exists, and turns the one the user picks into tokens the build can follow.

Directions come from a curated library, `worlds/*.md`, not from a blank prompt, because curated taste is more reliable than improvisation and every world has already passed contrast checks. List them with `npx @laith-wallace/crisp worlds list`.

## When to use / not use

| Use this | Use the neighbour instead |
|---|---|
| A new product, homepage, rebrand or redesign has no look yet | Three versions of one existing component in the codebase -> `/crisp-variants` |
| "Make it not look like every other X" | Copy the look of a site or screenshot into tokens -> `/crisp-study` |
| The team disagrees on direction and words are not settling it | Modernise an existing surface while keeping what works -> `/crisp-redesign` |
| Before `/feature-design` or `/crisp-redesign` overhaul mode | A landing page that has to convert -> `/crisp-funnel` |

## Inputs

| Input | Default | Notes |
|---|---|---|
| Surface | required | One surface: "the homepage", "the invoices dashboard". Ask once if missing |
| Register | from `.crisp.md` | `product` (app screens) or `brand` (marketing, editorial). Picks which worlds qualify |
| `--n` | `3` | Worlds besides the baseline, 2 to 4; the picker holds 5 cards at most |
| `--worlds` | chosen by fit | Force specific world ids, for example `--worlds ledger-book,swiss-timetable` |
| `--serve` | off | Run `crisp worlds serve` so Build this records the choice without copy and paste |
| `--refs` | from `.research.md` | Two references with one idea taken from each (the `REFERENCE BLEND` block `/crisp-research` writes). Enables the reference blend in step 5 |

## Steps

1. **Load context.** Read `.crisp.md` and the brief supplied by the caller, including a named `.brief-<slug>.md`. Otherwise use the relevant project brief. Resolve ambiguous matches before relying on them. If both are missing and the request leaves material gaps, ask at most three questions in one message: what is it and for whom, which surface, and one product they admire or want to avoid. If there is no reply, see Headless below. State the register you will use and why in one line.
2. **Write the category default on purpose.** Name what a typical product in this category ships (for invoicing: centred hero, AI pill badge, icon cards, gradient metrics) and build it as direction `A`, `isBaseline: true`, title "Category default". It is a real option, rendered with the same care, so the cost of doing nothing is visible. Never present it as a straw man with broken layout.
3. **Shortlist worlds.** Run `crisp worlds list --register <register> --json`, and `--fights "<default>"` for the defaults you named in step 2. Pick 3 worlds that suit the brief. Every pair, and each against the baseline, must differ on at least 2 of: layout, type, colour, density (the same difference test as `/crisp-variants`). Write the pairwise axes down. Read each world in full with `crisp worlds show <id>` before using it.
4. **Render previews.** For each direction write one self-contained HTML document: the surface's hero plus one real product surface (the dashboard, a settings panel, a list), with the brief's real copy and plausible data. Use the world's tokens exactly (`crisp worlds show <id> --css` prints them as CSS variables plus the Google Fonts link). Follow its layout grammar and its three signature moves. Rules for preview markup are in `references/world-format.md`.
5. **Challenger pass.** Choose the direction you recommend. Look at the other directions for ideas that would make it stronger without breaking its world (a ledger's red-for-negatives rule, a receipt's dot leaders). Fold in at most 3, update its preview, and record each in `borrowedFrom` as `{from, what, why}`. The picker labels it "Improved by".
   **Reference blend.** With `--refs` or a `REFERENCE BLEND` block in `.research.md`, the recommended direction must carry the one idea taken from each reference, recorded in `borrowedFrom` with the reference name as `from`, and the concept line goes in its description. These two count toward the limit of 3. The world still owns the tokens: a reference gives an idea, never its palette, logo, copy or layout. For a 3D surface, render the preview as a still frame of the first camera stop in HTML and CSS, not WebGL, so the picker sandbox can show it.
6. **Write the spec and picker.** Save `.crisp/worlds/spec.json` (shape in `references/world-format.md`), then:
   ```bash
   npx @laith-wallace/crisp worlds picker .crisp/worlds/spec.json
   npx @laith-wallace/crisp worlds serve        # optional; loopback only
   ```
   Fix any validation error it prints and re-run. Give the user the path or URL and the one-line recommendation.
7. **Resolve the choice.** For exploration only, recommend one and stop at the picker. Accept a stated choice or read `crisp worlds choice --json` for the current picker. When the user delegates selection and delivery, record the best fit with its rationale and proceed. Without an explicit choice or delegated selection, stop at READY TO PICK. Never infer consent from silence. Proceed to steps 8 and 9 only within the requested scope.
8. **Hand off to DESIGN.md.** For a world direction:
   ```bash
   npx @laith-wallace/crisp worlds to-design-md <worldId> --out <design file>
   npx @laith-wallace/crisp design-md lint <design file>
   ```
   The design file is `DESIGN.md`, or `DESIGN.worlds.md` when `DESIGN.md` already exists (say so; never overwrite). Add each `borrowedFrom` idea to its Do's and Don'ts by hand. If the baseline was chosen, write no DESIGN.md and say the category default stands.
9. **Build and prove.** Hand over to `/crisp-redesign` (existing surface, overhaul mode) or `/feature-design` (new surface) with the exact linted path from step 8 as the token source (including `DESIGN.worlds.md`). For the baseline retain the existing token source. After the build, `/crisp-proof` captures baseline vs chosen with `/crisp-review` grades on both sides.

## Headless and missing input

| Situation | What to do |
|---|---|
| No `.crisp.md`, no brief, no reply to the questions | Infer register from the request (a dashboard or settings is product, a homepage or campaign is brand), state the assumption, continue |
| No reply or non-interactive run | Leave the choice pending unless delegated. For a delegated pick record `{id, worldId, chosenAt, auto: true}` in `choice.json` and disclose the selection. |
| No world fits the brief | Use the 2 closest, say which axis is a stretch, and never invent a world inline; propose a new world file instead |
| Browser unavailable | The picker is still a file; give the path. Previews are HTML, so no screenshot is required |
| The surface already has a DESIGN.md the team likes | Stop: this skill is for choosing a direction, and one is chosen. Suggest `/crisp-tune` or `/crisp-redesign` |

## Binary rules

1. Exactly one baseline, labelled "Category default", built on purpose, because without it the user cannot see what the alternatives buy them.
2. 2 to 4 world directions, from `worlds/` only, because uncurated directions bring back the defaults this skill exists to fight.
3. Every pair of directions differs on at least 2 of layout, type, colour and density, written in the report, because two near-identical options hide the real choice.
4. Every preview uses its world's tokens with zero off-token colours and shows a real product surface, not only a hero, because product screens are where most worlds succeed or fail.
5. Every preview passes the Slop Check, except the baseline, which is expected to show the tells it names.
6. At most one recommended direction, and its `borrowedFrom` lists each borrowed idea with a reason, because "improved" without a source is a claim, not evidence.
7. Previews are self-contained: inline CSS, no scripts, no external requests except Google Fonts, because the picker sandboxes them and blocks everything else.
8. No product source file is edited before a choice exists, because this skill decides direction and the build belongs to the next skill.
9. The DESIGN.md written in step 8 lints with 0 findings.

## Slop Check

Run on every world preview before the picker is written.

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

## Stop conditions

| Condition | Stop reason |
|---|---|
| Picker written, waiting for the user | `READY TO PICK` |
| User choice recorded and the design file step 8 wrote linted clean (or the baseline chosen, with no file) | `CHOSEN <id>` |
| Delegated pick recorded and step 8 lint passed or baseline chosen | `AUTO-CHOSEN <id>` |
| Fewer than 2 worlds pass the difference test and the Slop Check | `NOT ENOUGH DISTINCT DIRECTIONS` - say which failed and why |
| `crisp worlds picker` rejects the spec 3 times | `SPEC INVALID` - quote the errors |

## Output format

```
## crisp-worlds: <surface>

**Stop reason:** READY TO PICK
**Register:** product (from .crisp.md)
**Picker:** .crisp/worlds/index.html   (or http://127.0.0.1:4478/)

| Id | Direction | World | Differs from A on |
|---|---|---|---|
| A | Category default | - | - |
| B | Books an accountant would keep | ledger-book | layout, type, colour |
| C | Timetable of what is due (recommended) | swiss-timetable | layout, type, density |
| D | Invoice as receipt | thermal-receipt | layout, type, colour, density |

**Pairwise:** B vs C layout, type; B vs D layout, type, density; C vs D layout, type, colour
**Improved by:** C borrows B's red-for-overdue rule, D's dot leaders on totals
**Slop Check:** B pass, C pass, D pass (A shows 5 tells by design)

Pick in the page, or reply: build A | build B | build C | build D
```

After the choice: report `CHOSEN <id>` for a user pick or `AUTO-CHOSEN <id>` for a delegated pick, then for a world the design file step 8 wrote (`DESIGN.md`, or `DESIGN.worlds.md` when `DESIGN.md` already existed) and its lint line, or for the baseline the line `Category default stands; no DESIGN.md written.`, then the `Next:` line from the Next step list below.

## Self-check before delivery

- [ ] The baseline is present, labelled, and honestly built
- [ ] Pairwise difference axes are written for every pair
- [ ] Every world id came from `crisp worlds list`
- [ ] Each preview shows the hero and one product surface with real copy
- [ ] `borrowedFrom` names the source direction and a reason for each idea
- [ ] The picker command ran and its output is quoted
- [ ] Zero em dashes in the report and preview copy

## Longitudinal tracking

Only when logging is authorised by the project memory rules, append one line to `## History` in `.crisp.md` if it exists, after the choice. Date from `date +%Y-%m-%d`:

```
- [YYYY-MM-DD] | /crisp-worlds | [surface] | [N] directions, chose [id] ([worldId or baseline])
```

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

## Next step

End the report with one line, `Next: <command> - <why>`, picked from these by what this run found. It is the report's only next-step line: where the report template above has a **Next:** field or a `Ready for /<command>` line, write this line there instead (a status line such as `Status: Ready for development` stays as it is). Where the report ends with Handover lines, put it directly above them.

- Waiting for the pick: `build <id>` - the user clicks Build this or types the choice
- The team needs the look in one place: `/crisp-brand` (it asks website or app)
- A landing or sales page: `/crisp-funnel` with the design file step 8 wrote
- An existing site: `/crisp-redesign` with the design file step 8 wrote as the token source, then `/crisp-proof` baseline vs chosen
- A feature: `/feature-design` with the design file step 8 wrote
- Baseline chosen for a new surface: `/feature-design`, or `/crisp-funnel` for a landing page, with the category default as the direction
- Baseline chosen on an existing surface: `/crisp-review`, since the current look stands
