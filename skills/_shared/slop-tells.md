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
