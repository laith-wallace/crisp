## Judgement

The checklist finds candidates. These three steps decide what each one is worth.

**1. Frame the task before rating anything.** Write one line: who the user is and what they are trying to finish, how often they do it, and what a mistake costs them. Take it from `.crisp.md` and the target. Mark anything you inferred as `(assumed)` and carry on; do not stop to interview.

- **Frequency weighs effort.** Extra steps in a task done many times a day rate higher. A missing shortcut on a screen used once a month is P3.
- **Cost weighs protection.** A confirm step on a cheap, reversible action is friction. The same step before a large payment or a permanent delete is protection, so it is not a finding.
- **Neither one lowers** a finding that blocks the user, loses their data or money, or fails accessibility.

**2. Read the team's judged examples.** If `.crisp/judgement/rules.md` exists, apply its rules, skip any marked `RETIRED`, and cite the rule id when one changes a severity. Read the files in `.crisp/judgement/examples/` that match this surface type. Never open `.crisp/judgement/held-out/`: those screens test this skill. Current instructions and `## Decisions` win over a judgement rule.

**3. Challenge every P0 and P1 once, after rating and before scoring.** State the strongest case that the design is right, using evidence from the target or `.crisp.md`. Then keep, downgrade or drop the finding. An excuse you can only imagine is not evidence, so it changes nothing. Do this in one pass, not finding by finding as you go.
