---
name: crisp-variants
description: Build N (default 3, max 5) genuinely different design variants of one component or section in the real codebase, behind a dev-only variant switcher (?variant= or a small floating toggle), so the user compares them live; each variant has a one-line thesis and differs on at least 2 of layout, hierarchy, density, typography, and colour use; when one is picked, the others and the switcher are deleted with zero dead code left. Use when "show me options", "give me 3 versions", "explore variants", "A/B this hero", "I can't decide how this should look", or "prototype a few directions". Designing a new feature from a problem belongs to /feature-design; adjusting the tone of one existing design belongs to /crisp-tune; production A/B testing with real traffic is out of scope.
metadata:
  version: "1.0.1"
  checked: "2026-11-22"
  checked-with: "claude-opus-5-5"
  author: Laith Wallace - FlowConverts
  adapted-from: workflow inspired by emilkowalski/skills prototype and impeccable live/generate (no vendored code)
---

# /crisp-variants - Compare Live, Then Delete

Mockups lie: they skip real data, real breakpoints, and real neighbours. Three variants rendered inside the actual app, one keypress apart, settle a design argument faster than any description. The cost is dead code, so this skill owns both halves: build the variants behind a dev-only switcher, then, once a choice is authorised, delete everything that lost.

Load `.crisp.md` if it exists. Its register and Named Rules bound every variant. Load `DESIGN.md` if it exists; every variant uses its tokens. Read `## Decisions`: a variant may not reintroduce a pattern the team accepted removing.

## When to use / not use

| Use this | Use the neighbour instead |
|---|---|
| One component or section, several plausible directions | A new feature from a problem statement -> `/feature-design` |
| The user wants to see options in the real app | One design that needs louder or quieter tone -> `/crisp-tune` |
| A design argument that words have not settled | Real-traffic A/B testing -> the product's experiment tooling (out of scope) |
| | Before/after proof of the chosen one -> `/crisp-proof` |

## Inputs

| Input | Default | Notes |
|---|---|---|
| Target | required | One component or one section. Never a whole page or the app |
| `--n` | `3` | 2-5. Above 5 the user cannot hold them in mind; refuse and cap at 5 |
| `--switcher` | `query` | `query` (`?variant=a`) or `floating` (small dev-only toggle, bottom corner) |
| `--brief` | inferred | One line on what the variants should explore; otherwise inferred from the request |
| Pick | none | Later: `/crisp-variants pick b` to keep one and clean up |

## The difference test

Each variant must differ from every other variant on **at least 2** of these axes. Record which, per pair:

| Axis | Counts as different when |
|---|---|
| Layout | Different grid structure, order, or alignment (stacked vs split vs inline) |
| Hierarchy | A different element is the primary focal point |
| Density | Spacing or items-per-viewport differ by at least one token step / band |
| Typography | Different type token for the primary text, or a different scale ratio |
| Colour use | Accent applied to a different element, or fill vs outline vs neutral treatment |

A variant that only changes colour, or only reorders two items, is a tweak, not a variant. Replace it.

## Steps

### Build phase

1. **Load context.** `.crisp.md`, `DESIGN.md`, Decisions. State register and token source.
2. **Record the start.** `git rev-parse --short HEAD` and `git status --porcelain`. The original component is variant `a` (the control) unless the user says otherwise; it is never edited.
3. **Write the theses.** One line per new variant: what it bets on and for whom. Example: `b - Proof first: lead with the customer logo row, CTA second, for sceptical buyers`. Show the theses before writing code.
4. **Build the variants** as sibling files next to the target (`Hero.variant-b.tsx`, `Hero.variant-c.tsx`), or as sibling components in the same file only when the framework forces it. Same props interface as the original. Existing tokens only.
5. **Add the switcher** at the single place the target is rendered. Guard it so it is unreachable in production: `process.env.NODE_ENV !== 'production'`, `import.meta.env.DEV`, `dev` from `$app/environment`, or an existing dev flag. Code patterns are in `references/switcher.md`. In production the original renders, always.
6. **Check every variant.** For each one, run the Slop Check and the detector, and confirm the build:
   ```bash
   npx @laith-wallace/crisp detect <variant files>
   npm run build
   ```
   Fix verified regressions before handover. Document advisory findings separately.
7. **Prove the guard.** Run a production build and grep the output for the variant file names or the switcher marker (`data-crisp-variants`). Zero hits, or the guard is wrong.
8. **Record and hand over.** Write `.crisp/variants.json` with the target, start commit, switcher file, and every variant file path, because the pick may come in a later session that has none of this context. Then give the Build report below. For options only, recommend a winner and wait. When selection and delivery are delegated, choose using brief fit, accessibility, responsive behaviour and test evidence. State the rationale and continue to Pick.

### Pick phase

Read `.crisp/variants.json` first; if it is missing, rebuild the list from `git status` and the `data-crisp-variants` marker, and state that you did.

Before changing anything, check ownership and diffs for every file involved. If cleanup would discard subsequent edits or ownership is uncertain, stop with `CLEANUP BLOCKED`, identify the files and preserve the experiment. Never claim a clean pick until step 11 passes.

9. **Keep the chosen variant.** If it is not `a`, move its implementation into the original file (same name, same export) so imports elsewhere are untouched.
10. **Clean up only unchanged artifacts created for this experiment.** Preserve unrelated or subsequently edited work. Check ownership before removing each losing variant file, the switcher, the guard, any helper added in step 5, and `.crisp/variants.json`.
11. **Prove zero dead code.**
    ```bash
    grep -rn "data-crisp-variants\|crisp-variant" <src dirs>                     # must print nothing
    grep -rnF "<each losing variant file's basename from .crisp/variants.json>" <src dirs>   # must print nothing
    git diff --stat <start commit> && git status --porcelain --untracked-files=all # only the target's files, plus .crisp.md (History) and .crisp/lessons.md
    ```
12. **Re-run** the detector and the build on the kept file. Report the diff with the Pick report.

## Slop Check

Run on every variant before handover.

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

## Binary rules

1. 2 <= N <= 5. The original counts as variant `a`.
2. Every variant has a one-line thesis.
3. Every pair of variants differs on >= 2 axes of the difference test, and the report names them.
4. Every variant passes contextual review and introduces no verified defects.
5. Zero off-token values in any variant.
6. Every variant keeps the original's props interface, copy source, tracked labels, and anchor IDs. Copy may be rearranged, not rewritten, unless the brief asks for copy variants.
7. The switcher is unreachable in production: the production build contains 0 references to variant files or the switcher marker.
8. Limit changes to the target, experiment files, switcher site, `.crisp/variants.json` and, when authorised, one History entry and a durable lesson. Respect project memory settings.
9. After the pick: `grep` for variant markers returns 0 lines, and `git diff --stat` against the start commit plus `git status --porcelain --untracked-files=all` list only the target's files, plus `.crisp.md` (its one History line) and `.crisp/lessons.md` when a lesson was logged.
10. Build passes at handover and after the pick.

## Stop conditions

| Condition | Stop reason |
|---|---|
| Variants checked, guard proven, choice reserved | `READY TO COMPARE` - recommend one and await the pick |
| Pick applied and cleanup proven | `PICKED <id>` |
| Fewer than 2 variants pass the difference test and the Slop Check after one replacement each | `NOT ENOUGH DISTINCT VARIANTS` - show what passed and why the rest failed |
| The target has no single render site to host the switcher | `NO SWITCH POINT` - ask where it renders |
| The production guard cannot be proven (no build, unknown env flag) | `GUARD UNPROVEN` - do not hand over; say what is missing |
| The user abandons ("none of them") | Delete all new variants and the switcher, prove zero dead code, report `REVERTED` |

## Output format

Build report:

```
## crisp-variants: <target>

**Stop reason:** READY TO COMPARE
**Switcher:** http://localhost:3000/pricing?variant=a|b|c   (dev only, guard: NODE_ENV)
**Start commit:** abc1234

| Id | Thesis | Differs from a on | Slop | Detector |
|---|---|---|---|---|
| a | Control - current hero | - | Pass | 0 |
| b | Proof first: logos lead, CTA second, for sceptical buyers | layout, hierarchy | Pass | 0 |
| c | One sentence and one button: dense, type-led, for returning users | density, typography, colour use | Pass | 0 |

**Pairwise:** b vs c - layout, density, typography
**Guard proof:** production build, 0 hits for variant files and data-crisp-variants
**Build:** pass

Next: /crisp-variants pick <id> - choose the variant to keep
```

Pick report:

```
## crisp-variants: <target> - picked <id>

**Stop reason:** PICKED c
**Deleted:** Hero.variant-b.tsx, Hero.variant-c.tsx, switcher in app/pricing/page.tsx
**Dead-code check:** 0 matches for variant markers
**Diff vs abc1234:** 1 file changed, +34 -41 (src/components/Hero.tsx)
**Detector:** 0   **Build:** pass
Next: <command> - <why>
```

## Self-check before delivery

- [ ] Every thesis is one line and names a bet, not a style word
- [ ] Every pair differs on >= 2 axes, written in the report
- [ ] Slop and detector results are quoted from this run
- [ ] Production build grep run, result quoted
- [ ] After the pick: dead-code grep prints nothing and the diff stat is shown
- [ ] Zero em dashes in the report and in any variant copy

## Longitudinal tracking

<!-- crisp:shared history -->
**Optional history.** Only log directly requested runs when project memory is enabled and writes are in scope. Skip all History, Decisions and critique writes in read-only work. Nested calls return evidence and any explicitly requested durable decision to the caller for a single authorised write.
<!-- /crisp:shared history -->

Only when logging is authorised by the project memory rules, append one line to `## History` in `.crisp.md` if it exists, after the pick. Date from `date +%Y-%m-%d`:

```
- [YYYY-MM-DD] | /crisp-variants | [surface] | [N] variants, picked [id]: [thesis]
```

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

- READY TO COMPARE: `/crisp-variants pick <id>` when the user chooses or delegates selection
- A variant was picked: `/crisp-proof` for the before and after
- The picked variant still shows issues: `/crisp-review`
- NOT ENOUGH DISTINCT VARIANTS: `/crisp-worlds` when the problem is direction, not one component
- NO SWITCH POINT or GUARD UNPROVEN: `/crisp-variants` again once the user names the render site or the env flag
- REVERTED: `/crisp-review` on the original to decide what to change instead
