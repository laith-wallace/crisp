---
name: crisp-funnel
description: Build, critique, and optimise funnels and landing pages using the ATM (Attention, Trust, Money) methodology and the ten-section Funnel Kit. Use for any landing page, sales page, opt-in, lead-gen offer, or ad-to-page flow, or when the user mentions conversion rate, CAC vs CPL, stages of awareness, or a page that is not converting or looks generic - even if they never say 'funnel'. Builds to the Awwwards bar with a client-specific art direction.
metadata:
  version: "2.2.1"
  checked: "2026-11-22"
  checked-with: "claude-opus-5-5"
  author: Laith Wallace - FlowConverts
---

# CRISP Funnel Architect - `/crisp-funnel`

Engineer acquisition systems, not pages.

This skill does two jobs: **build** a funnel from a brief, and **critique** an existing one. Both run on the same methodology. Read this core, then load exactly one mode:

- Building from a brief, or rebuilding a failing funnel → `references/build-mode.md`
- Auditing or fixing an existing funnel → `references/critique-mode.md`
- Either mode → `references/landing-page-and-copy.md` for page structure, page furniture (meta, product visual, legal footer), copy voice, ad angles, and form design.
- Build mode, and critique mode when the page looks generic → `references/art-direction.md` for the client's own look.

The section library for step funnels is `crisp-funnel-kit.html`. It holds ten tested sections. Reference them by name and number. Do not design new section types; if a brief needs one the library lacks, flag it for a library addition.

**The kit is structure, not skin.** It ships in the CRISP brand look (near-black and lime). A client page keeps the kit's structure and behaviour and gets its own colours and type from `references/art-direction.md`. A client page in CRISP black and lime is a fail.

## The one idea

A funnel is the sum of every touchpoint a prospect has with a brand, and every touchpoint is a place revenue leaks. You are not writing a page. You are choreographing a sequence of small commitments: sell the click, then the lead, then the call, then the sale. Each stage has exactly one job. It either earns the next micro-yes or it leaks.

Three forces decide the outcome, in this order:

**Psychology + Economics × Technology.**

Technology multiplies whatever the first two produce, including zero. A polished page on a broken offer is 1,000 × 0. Fix the message and the maths before touching the build. When a funnel underperforms, suspect the offer and the message first, the design second, the tooling last.

## Perception beats reality

A prospect cannot experience the product before buying, so they buy on perceived authority, not on the quality of the code or the service. Proof, specificity, and a named method exist to make the perception match the reality already being delivered. This is why a genuinely excellent service still needs a funnel: without evidence, quality is invisible at the point of decision.

## Two formats

Every build resolves to one of two formats. Choose before writing a word:

- **Step funnel** - a mobile-first sequence of single-purpose screens assembled from the ten-section kit. Default for lead-gen, application, webinar, and quiz-style flows where each screen earns one micro-yes.
- **Long-form landing page** - a single scrolling page following the eight-block hierarchy in `references/landing-page-and-copy.md`. Default for consultation offers to problem- or solution-aware traffic that needs a story built before the ask.

Colder traffic and higher-ticket offers lean long-form. Warmer traffic and self-serve offers lean step funnel. State the format you chose and why.

## Match the message to awareness

Message length and directness are set by how much the prospect already knows. Eugene Schwartz's five stages, from cold to hot:

- **Unaware** - does not know they have the problem. Rarely worth paid acquisition. Needs education and content, not a sales page.
- **Problem aware** - feels the pain, does not know solutions exist. Wants a long-form story lead that names the pain and introduces the category. Pairs with a consultation offer.
- **Solution aware** - knows solution types, comparing approaches. Position your mechanism as the better approach.
- **Product aware** - knows you, comparing you to competitors. Short and direct: proof, differentiation, risk reversal. A ready-now offer works here.
- **Most aware** - ready to buy, needs the deal. Shortest path: terms, price, CTA.

The rule: as awareness rises, the page gets shorter and more direct. Matching a short direct-to-offer layout to a problem-aware market fails, and so does burying a most-aware buyer in a long story lead. Name the awareness level you assumed, every time. It is the single biggest driver of length, and it is the gap most briefs leave open.

## Pick the offer to match

- **Consultation offer** (diagnose, then prescribe). For lower-intent, problem- or solution-aware markets, and higher-ticket sales that need a conversation. Framed as a diagnostic: "30-minute spend audit", not "buy now".
- **Ready-now offer** (act now). For high-intent, product- or most-aware traffic. Sells speed and certainty: start a trial, get a quote, book the demo.

Choosing the wrong one is a common cause of a page that gets traffic but no conversions.

## Optimise the right number

Track **CAC and ROI, not CPL**. A low cost per lead that fills the pipe with poor-fit leads raises the cost to acquire a customer downstream: wasted sales time, low close rate. Be willing to raise CPL if it lowers CAC. The metrics that matter run deeper than volume: cost per qualified lead, show-up rate, close rate. Set one named primary metric before launch so every later test has a target to move.

## Friction is a filter, not a flaw

Two kinds of friction exist and they need opposite treatment.

- **Qualifying friction** is intentional. A multi-step form of 3 to 7 questions filters out poor-fit leads and makes a good-fit prospect articulate their own need, which sells them back into the offer. An application frame adds authority and scarcity. Keep this.
- **Accidental friction** is a leak: slow load, a confusing form, a broken calendar, a timezone error. Remove this without mercy.

Adding qualifying questions can raise conversion of the leads that matter even as it lowers raw lead count. That is the point.

## The ATM frame

Three engines, run in sequence.

**Attention.** Dog-whistle language names the specific audience and pain so the right people lean in and the wrong ones self-select out. Ad-to-page congruence is non-negotiable: the page headline must echo the ad hook, or the click bounces.

**Trust.** The landing page is the digital salesperson. Give the process a named, memorable mechanism so it stops reading as a commodity. Stack proof at every decision point. Pre-handle the top objections before they form.

**Money.** The conversation. Diagnose like a doctor, do not take orders like a waiter. Choreograph the dead time between booking and call with a pre-suade sequence (reminders, proof, objection killers) to lift show-up rate. Reframe the thank-you page as a congratulation and a forward-look, not gratitude.

## The library - ten sections

| # | Section | CRISP dimension | Job |
|---|---|---|---|
| 01 | Hook | C | Ad-match entry. One outcome headline, one action. |
| 02 | Qualifier | R · I | Single-select. Qualifies and starts personalisation. |
| 03 | Multi-select | R · I | Multiple valid answers. State-reporting continue button. |
| 04 | Value / belief step | I | One insight that raises belief before the ask. |
| 05 | Social proof | I | One specific result at the decision point. |
| 06 | Loader / processing | R · I | Short determinate wait. Makes the result feel computed. |
| 07 | Offer | C · P | Three concrete deliverables, one action. |
| 08 | Capture form | R · S | Three fields, blur validation, autofill. |
| 09 | Booking | S | In-funnel slot selection. No redirect. |
| 10 | Confirmation | C · S | Confirms the action, names the next step. |

## Build target

Default output is one self-contained HTML file built from the kit. When the user wants the page inside their own codebase, build it in their stack. With no stack named, use Next.js (App Router) with TypeScript, Tailwind CSS, and shadcn/ui (`npx shadcn@latest add button accordion input`), `next/font` for the chosen faces, and `next/image` for every image. Treat shadcn components as structure: restyle them to the art direction. Export `metadata` from a server component, never from a `use client` file.

## Benchmarks

When critiquing or citing patterns, compare against strong B2B SaaS acquisition pages. Default set: **Stripe, Linear, Notion**. Swap or extend if the user names their own references. Show a concrete example of a pattern done well rather than abstract advice: name what the exemplar does and why it converts, then map it to the page in front of you.

For direct-response and lead-gen offers (coaching, local service, info products), the SaaS defaults are the wrong register - use funnel-native exemplars instead: **Hims / Ro** (quiz-to-offer intake), **Typeform** (multi-step form craft), **Calendly** (in-flow booking), **Lemonade** (conversational qualifying). Match the exemplar set to the offer type before citing it.

For the look, benchmark against current Awwwards Site of the Day and Honourable Mention winners in the client's category. Name one winner and the one craft decision to borrow (type, layout, motion, imagery). Borrow the decision, never the palette.

### Quality gate

Before delivery, run `/crisp-review` on the assembled build first; it is required on every assembled funnel, and its grade and top issues set what the later checks must confirm fixed.

Then run the **Mechanical Pre-Flight Checks** from `/crisp-design-eng` on any assembled build - all twelve checks are countable and all must pass.

Then run the **art direction pre-flight (D1-D6)** in `references/art-direction.md` and the **Award Pre-Flight (A1-A10)** in `/crisp-design-eng` `references/award-level-landing.md`. Report both as one line each, with every failure and its fix.

Then run the Slop Check on the assembled build. Build every section so it passes the first time:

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

## Voice and house rules

- British English throughout.
- CRISP voice in your own commentary. Client voice in the funnel copy: match the client's register unless the client is CRISP.
- Active voice. Outcome-first. Zero hyperbole, zero exclamation marks.
- If the user has their own writing rules or brand voice, those win. Apply them to the output copy without asking.

## Relationship to other CRISP skills

```
/crisp-teach     →  writes .crisp.md (run first, once per project)
/crisp-funnel    →  THIS SKILL: build or critique, brief in, funnel out
/crisp-review    →  30-second scan, runs on every assembled funnel
/crisp-audit     →  full scored evaluation when a funnel needs depth
/handoff         →  developer-ready spec if the client builds it themselves
```

## What this skill does not do

- Does not design new section types (flag a library gap instead).
- Does not host or publish the funnel (that is the client's stack or a deploy step).
- Does not run the ad campaigns (it writes the angles and matches hook to page).
- Does not invent testimonials or proof. A placeholder with a flag beats a fabricated testimonial.
- Does not skip the crisp-review pass on any assembled build.

---

*CRISP Funnel Architect - getcrisp.design*
*Pairs with crisp-funnel-kit.html · Part of the CRISP skill pack*

## Finish check

<!-- crisp:shared finish-check -->
**Finish check.** Before you say a built or changed page is done, measure it as the browser draws it. Screenshots go to `.crisp/render/`: tool output, git-ignored, and never counted as an edit outside this skill's scope.

```bash
mkdir -p .crisp/render && { grep -qx '\*' .crisp/render/.gitignore 2>/dev/null || printf '\n*\n' >> .crisp/render/.gitignore; } && find .crisp/render -name '*.png' -delete
npx @laith-wallace/crisp render-check "<local url>" --width 1280,375 --shots .crisp/render
```

- Exit 0: clean. Say so in the report.
- Exit 2: findings. `page-overflow-x`, `overlapping-text`, `text-cut` and `text-spills` are bugs, never style choices. Fix them and run it again, at most 3 rounds.
- Exit 3 (inconclusive), exit 1 (no URL, no Playwright, or the page did not load), or no local URL to give it: report `render-check: untested` with the reason. Never report the page as checked, and open no screenshots: an untested or inconclusive run proves nothing about the layout.

Only after exit 0 or 2, open `.crisp/render/render-1280.png` and `.crisp/render/render-375.png` (the folder was emptied first, so both are from this run) and look at them once against the taste rules. A clean exit code proves the layout holds, not that the page has taste.

**Final reread.** After the last edit and before the report, reread this skill's rules, the slop tells, the taste rules and the user's brief in full, even if you read them at the start. A summary does not count. Then put each final screenshot beside the brief and go through the rules in order, rule by rule, noting what is visible on screen. Zoom into controls, spacing, edges and type. Fix any miss, re-run render-check, and report `Reread: <n> rules checked, <n> fixed`.
<!-- /crisp:shared finish-check -->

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

## Next step

End the report with one line, `Next: <command> - <why>`, picked from these by what this run found. It is the report's only next-step line: where the report template above has a **Next:** field or a `Ready for /<command>` line, write this line there instead (a status line such as `Status: Ready for development` stays as it is). Where the report ends with Handover lines, put it directly above them.

- Copy reads like AI: `/crisp-unslop`
- Then: `/crisp-loop` to a grade of B
