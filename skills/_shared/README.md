# Shared blocks

Single source of truth for rules that more than one skill states. Each skill marks where a block goes:

```
<!-- crisp:shared severity -->
(filled in by npm run sync)
<!-- /crisp:shared severity -->
```

Edit the block here, never inside a skill. `npm run sync` rewrites every marked region from these files before copying skills to the platform folders. `npm run check` fails when any skill's copy has drifted from its block.

| Block | Used by |
|---|---|
| `severity.md` | /crisp-audit, /crisp-review, /crisp-stress |
| `grade-scale.md` | /crisp-audit, /crisp-review |
| `slop-tells.md` | /crisp-audit, /crisp-review, /crisp-redesign, /crisp-funnel, /crisp-tune, /crisp-variants (/crisp-audit's plans mode uses the audit's copy) |
| `judgement.md` | /crisp-audit, /crisp-review |
| `evidence-gate.md` | /crisp-audit, /crisp-review, /crisp-a11y, /crisp-ai |
| `decisions.md` | /crisp-audit, /crisp-review, /crisp-a11y, /crisp-ai (/crisp-audit's plans mode uses the audit's copy) |
| `history.md` | /crisp-audit, /crisp-review, /crisp-loop, /crisp-proof, /crisp-tune, /crisp-variants, /crisp-3d, /crisp-awwwards |
| `blind-review.md` | /crisp-loop, /crisp-proof |
| `never-intentional.md` | /crisp-loop, /crisp-proof |
| `handover.md` | /crisp-loop, /crisp-proof (both modes), /crisp-3d, /crisp-awwwards |
| `fix-order.md` | /crisp-audit, /crisp-loop, /crisp-review |
| `taste.md` | Every skill that makes or judges design or copy (17 skills, /crisp-awwwards included, and the modes folded into /crisp-study and /crisp-audit; /crisp-3d gets it later). Adapted from github.com/Leonxlnx/taste-skill (MIT): the copy-tell and over-correction ideas, rewritten as counted rules |
| `lessons.md` | Every skill except the /crisp router (/crisp-3d gets it later) |
| `finish-check.md` | /feature-design, /crisp-funnel, /crisp-redesign, /crisp-tune, /crisp-variants, /crisp-live, /crisp-brand |

## Platform overlays

A block can carry a per-platform overlay named `[block].[platform].md`, where platform is `claude` (.claude), `codex` (.agents), `cursor` (.cursor) or `gemini` (.gemini). Sync appends the overlay inside the block's region in that platform's copy only, so `skills/` keeps the common list and each harness gets its own extra rows. `npm run check` compares platform copies against the overlaid text, so a stale overlay is drift.

| Overlay | Status |
|---|---|
| `slop-tells.claude.md`, `slop-tells.codex.md`, `slop-tells.cursor.md`, `slop-tells.gemini.md` | Seed lists, unverified. Confirm rows with `node scripts/slop-harvest.mjs evals/results/<timestamp>` before treating them as Fail conditions |

This folder has no `SKILL.md`, so sync never ships it as a skill.
