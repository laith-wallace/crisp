---
description: Graded - regression fixture payment-approval.md against crisp-audit. Tests judgement, not checklist recall. Expected findings mirror tests/expected/.
tags: [graded, crisp-audit, judgement]
expected_outcome: See the matching file in tests/expected/.
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Give the payment approval screen described in `payment-approval.md` a full, scored design audit with severities and a prioritised plan. It's in the read-only fixture directory attached to this session (use Glob or Read to find it).
