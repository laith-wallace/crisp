---
name: crisp-brand
description: Build a website brand page or an app design system and offline showcase from an existing visual direction. Use when asked to document a brand or implement a token and component library. Use crisp-worlds for choosing a direction and crisp-study for extracting one from references.
license: MIT
metadata:
  version: "1.0.0"
  checked: "2026-11-22"
  checked-with: "claude-opus-5-5"
  author: Laith Wallace
---

# /crisp-brand - Brand Page or Design System

A chosen direction is only useful once the team can see it and build with it. A website needs a `/brand` page that shows the brand to people. An app needs a design system that developers build with, and a page that shows it. Build the requested deliverable from the tokens you already chose.

## When to use / not use

| Use this | Use the neighbour instead |
|---|---|
| A look is chosen (a token file or design file exists) and the team needs it in one place | No look yet -> `/crisp-worlds` |
| A website needs a public or internal `/brand` page | Copy a reference site's look into tokens -> `/crisp-study` |
| An app needs tokens, core components and a showcase page | Restyle a live surface to the tokens -> `/crisp-redesign` |
| Components drifted and need one source again | Spec one new feature -> `/feature-design` |

## Step 0: resolve the route

Use the requested deliverable and project evidence. A website gets a `/brand` page. An app gets tokens, components and `design-system.html`. If both are requested, run the route-specific steps and output template separately for each. Only ask when the distinction remains ambiguous and changes the deliverable. Keep unresolved work pending without blocking independent checks.

## Inputs

| Input | Default | Notes |
|---|---|---|
| Route | resolved in Step 0 | `website` or `app` |
| Token source | the project's token file in code (CSS variables, `@theme`, `tailwind.config.*`) | Else the first of `DESIGN.md`, `DESIGN.worlds.md`, `DESIGN.study.md` at the repo root: this is the design file below. None of the four found: stop with `NO TOKENS` |
| Brand facts | `.crisp.md`, `.brief.md` | Name, logo files, voice. Missing facts are asked for once, in one message |
| `--out` | by route and stack | See the route steps. An existing file is overwritten only after the user says so |

## Steps

1. **Resolve the route** (Step 0). State the choice.
2. **Load the tokens.** Read the token source. List every token by role: colours, type styles, spacing, radius, shadow, motion. Note which have a dark value. The token file in code wins over the design file for values (the Inputs order), and any difference between them goes in the report as drift.
3. **Load the brand facts.** From `.crisp.md` and `.brief.md`: the brand name, the logo files that exist in the repo (search for `logo`, `wordmark`, `mark` in svg, png and webp files), and the voice rules. Batch only essential missing facts. Omit optional gaps. Whatever is still missing after that is left out, never invented, and listed in the report.
4. **Detect the stack.** Next.js app router, Next.js pages router, Astro, SvelteKit, Vue or Nuxt, Vite with React, plain HTML, or Tailwind on top of any of them. Build in the stack and conventions the project already uses.
5. **Build the route** (below).
6. **Check.** Run the finish check below on the built page. Then the binary rules. Fix and re-check, at most 3 rounds.
7. **Report** in the format below, ending with the Next line.

### Website route: the `/brand` page

**Where:** the project's route for `/brand`: `app/brand/page.tsx`, `pages/brand.tsx`, `src/pages/brand.astro`, `src/routes/brand/+page.svelte`, or `brand/index.html`. Link it from the footer only if the user agrees.

**Sections, in this order.** Leave out a section that has no real material, and say so in the report:

1. **Name and one line.** The brand name and its one-line description from `.crisp.md` or the brief.
2. **Logo.** Each logo file that exists, on light and on dark grounds, with its clear space (the cap height of the wordmark, unless the design file sets one) and its minimum size. A download link for each file. Logo don'ts only when a logo file exists, drawn with the real file.
3. **Colour.** One swatch per colour token: role name, value (OKLCH and hex), and the text colour that reads on it, with the contrast ratio and AA pass or fail written out. Colours grouped by role: brand, surface, text, state.
4. **Type.** Each type style set in real copy from the brand, with its family, size, weight and line height. The pairing reason from the design file, in one sentence.
5. **Voice.** 3 to 5 do and don't pairs from the voice rules. With no voice rules, leave this section out; never write a voice for the client.
6. **Buttons and links.** The primary and secondary button and a text link, each in default, hover, focus and disabled, built from the real components when they exist.
7. **Imagery.** Only when the design file has imagery rules, with real examples from the repo.

**One source.** The page reads the project's tokens (CSS variables or the Tailwind theme). Zero colour, size or font values are typed into the page itself. With no token file in code yet, first write one from the design file exactly as the app route's Tokens step does, then build the page on it.

### App route: design system plus `design-system.html`

**Tokens.** One token file in the stack's format: `src/styles/tokens.css` as CSS custom properties (with a dark block when dark values exist), plus the Tailwind `@theme` or config mapping when Tailwind is present. If a token file already exists, update it in place and keep its names.

**Components.** The core set, built in the project's component folder and framework, each with every state it supports:

| Component | States |
|---|---|
| Button (primary, secondary, ghost, destructive) | default, hover, focus-visible, active, disabled, loading |
| Text input (with label, hint and error) | default, focus-visible, filled, error, disabled |
| Select, checkbox, radio, switch | default, focus-visible, checked or open, disabled |
| Card | default, linked with hover |
| Badge and alert | info, success, warning, danger |
| Modal or dialog | open, with focus trapped and Escape to close |
| Table row | default, hover, selected |
| Empty state | names what is missing and gives 1 action |

Reuse a component that already exists: restyle it to the tokens, never duplicate it. Build only what is missing.

**Showcase.** One self-contained `design-system.html` at the repo root (or in `docs/` when the repo has one): every token as a swatch or specimen with its name and value, and every component in every state from the table. It works offline: tokens inlined from the token file, no build step. Its first line is a comment naming the token file, the date it was generated, and how to regenerate it: run `/crisp-brand` again, answer `app`, and approve the overwrite when asked; it rewrites the inlined tokens and states from the token file. With dark values, a light and dark toggle. Each state is labelled with its name, so a reviewer can find it.

## Binary rules

1. Ground the route in the request or project evidence. Ask only about unresolved ambiguity.
2. Zero invented tokens: every colour, type, spacing and radius value on the page traces to the token source.
3. Zero invented brand facts: no logo, voice line, tagline or history the files and the user did not give. Placeholders are listed in the report.
4. Website route: every colour swatch shows its value and a contrast ratio with AA pass or fail. Zero values typed into the page instead of read from tokens.
5. App route: the count of tokens in the showcase equals the count in the token file, and every component shows every state in its row of the table.
6. Every text and background pair on the page reaches 4.5:1 (3:1 for text 24px and up, or 18.66px bold and up).
7. The page passes the finish check: render-check exit 0, or `untested` with the reason.
8. Zero em dashes on the page.

## Stop conditions

| Condition | Stop reason |
|---|---|
| No answer to the route question | `WAITING: route` |
| No token file and no design file (`DESIGN.md`, `DESIGN.worlds.md`, `DESIGN.study.md`) | `NO TOKENS` - suggest `/crisp-worlds` (no look yet) or `/crisp-study .` (a look exists in the code) |
| The target file exists and the user has not approved overwrite | `WAITING: overwrite` |
| All binary rules pass | `DONE` |
| 3 check rounds used with rules still failing | `CAP REACHED` - list what fails |

## Output format

```
## crisp-brand: <project> - <website | app>

**Stop reason:** <DONE | WAITING: route | WAITING: overwrite | NO TOKENS | CAP REACHED>
**Token source:** <token file or design file> (12 colours, 6 type styles, 5 spacing, 3 radius; dark values: yes)
**Built:** app/brand/page.tsx   (or: src/styles/tokens.css, 9 components, design-system.html)
**Contrast:** 18 pairs, 18 pass AA
**Finish check:** render-check exit 0 at 1280 and 375   (or: untested - <reason>)
**Left out:** Imagery (no rules in the design file), Voice (no voice rules given)
**Placeholders:** <omit if none>
**Drift:** <token file vs design file differences, omit if none>

Next: <command> - <why>
```

## Longitudinal tracking

Only when logging is authorised by the project memory rules, append one line to `## History` in `.crisp.md` if it exists. Date from `date +%Y-%m-%d`:

`- YYYY-MM-DD | /crisp-brand | <website or app> | <stop reason> | <file built>`

## Finish check

<!-- crisp:shared finish-check -->
**Finish check.** Measure changed pages in the browser. Use a fresh private temporary directory for each run. Keep captures local and exclude secrets. Store project evidence only within scope. Never clear earlier runs.

```bash
shots=$(mktemp -d) || exit 1
printf 'Capture directory: %s\n' "$shots"
npx @laith-wallace/crisp render-check "<local url>" --width 1280,375 --shots "$shots"
```

- Exit 0: clean. Say so in the report.
- Exit 2: findings. `page-overflow-x`, `overlapping-text`, `text-cut` and `text-spills` are bugs, never style choices. Fix them and run it again, at most 3 rounds.
- Exit 3 (inconclusive), exit 1 (no URL, no Playwright, or the page did not load), or no local URL to give it: report `render-check: untested` with the reason. Never report the page as checked, and open no screenshots: an untested or inconclusive run proves nothing about the layout.

Only after exit 0 or 2, open `$shots/render-1280.png` and `$shots/render-375.png` (the directory is unique, so both are from this run) and look at them once against the taste rules. A clean exit code proves the layout holds, not that the page has taste.
<!-- /crisp:shared finish-check -->

For the app route's `design-system.html`, serve its folder first (`python3 -m http.server 4321`) and pass `http://localhost:4321/design-system.html` as the URL.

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

- WAITING: route or WAITING: overwrite: `/crisp-brand` again once the user answers
- NO TOKENS: `/crisp-worlds`, or `/crisp-study .` when the look already lives in the code
- CAP REACHED: `/crisp-review` on the page to decide how to clear what still fails
- render-check untested: `/crisp-brand` again once a local URL and Playwright are available
- Website route, pages still in the old look: `/crisp-redesign` to apply the brand, or `/crisp-funnel` for a landing page
- App route, first screen to build: `/feature-design`
- App route, existing screens: `/crisp-audit --plans` to find where they drift from the tokens
- Built and checked, nothing else pending: `/crisp-review` on the page
