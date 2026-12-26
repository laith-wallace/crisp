# /crisp-audit --calibrate - Teach and Test the Judgement

The audit's checklist is shared by everyone. Judgement is not: it lives in the calls a senior designer makes and rarely writes down. This mode records those calls, then measures whether the audit agrees with them.

The user's calls are the standard here. Never invent, guess or fill in a score, a severity or a reason on their behalf. If one is missing, ask for it or leave the field as `TODO`.

## Pick the job

| The user has | Job |
|---|---|
| A screen and their own critique of it (typed, or a voice-note transcript) | 1. Record an example |
| A disagreement with a finding this audit made | 2. Record a correction |
| Held-out screens they have already scored | 3. Test agreement |
| A question about consistency: "would it score the same twice?" | 4. Test spread |
| Analytics, recordings or user tests from after an audit | 5. Record an outcome |

Asking for this mode is permission to write under `.crisp/judgement/` and nowhere else. If the project is read-only, return the file contents in the reply.

```
.crisp/judgement/
  rules.md        approved rules, applied by every audit and review
  corrections.md  one line per disagreement
  outcomes.md     what really happened after a prediction
  examples/       screens the audit learns from
  held-out/       screens that test it, never read during a normal audit
```

Aim for about 20 screens: strong, weak and in between, across the surface types the team ships. Keep about 5 of them in `held-out/`. Leave out client names, personal data and anything under NDA.

## 1. Record an example

Turn the user's critique into one file, `examples/<surface-type>-<slug>.md`. Keep their reasons in their words, because the reason teaches more than the number.

```
# <screen>
Surface: <list / form / dashboard / landing page / ...>
Source: <screenshot path or URL>
Task: <who, doing what> | Frequency: <...> | Cost of a mistake: <...>
Grade: <A-F> | Judged from: <still image / live page / recording> | Not tested: <dimensions, or none>

## Findings, most important first
1. [<pattern id or dimension>] <problem> | <P0-P3> | <the user's reason>

## Not a problem
- <what a checklist would flag> | <why it is right here>

## Trade-off
<which principle won, which lost, and why>
```

Ask for "Not a problem" and "Trade-off" if the critique skipped them. They hold most of the judgement. Read the file back and save it once the user agrees it is what they meant.

For a held-out screen, use the same format and save it to `held-out/` **before** any audit of that screen runs. If one has already run, save it to `examples/` instead, because a score given after an audit cannot test it.

## 2. Record a correction

Append one line to `corrections.md`, with the date from `date +%Y-%m-%d`:

```
- YYYY-MM-DD | <surface> | audit said: <finding, severity> | user says: <finding, severity, or "not a problem"> | because: <reason>
```

One correction is an example, not a rule. When a second correction gives the same reason, propose a rule and ask the user to approve the wording. Only approved rules go into `rules.md`:

```
- J-01 | <when it applies> | <what to do> | <why> | from: <dates of the corrections>
```

Example: `- J-01 | Screens used monthly or less | Rate missing shortcuts P3 | Nobody learns a shortcut they use 12 times a year | from: 2026-01-10, 2026-01-22`

If two rules conflict, show both to the user and ask which wins. Write the answer into the losing rule's "when it applies", or retire it. A retired rule keeps its line, marked `- J-02 | RETIRED YYYY-MM-DD | <reason>`, so audits skip it and its number is never reused.

Accepting a finding the team already has belongs in `.crisp.md` `## Decisions`. This mode does not write there: give the user the line and let them add it, or ask for it as a separate step. A rule belongs here only when it should change the rating on screens nobody has seen yet.

## 3. Test agreement

1. Take only the `Surface`, `Source` and `Task` lines from each held-out file, without reading the rest: `grep -hE '^(Surface|Source|Task):' <file>`. The grade and findings below them are the answers.
2. Run the default audit on each `Source` in a fresh sub-agent. Give it those three lines, `.crisp.md` and the normal audit files. Never give it the held-out file or its path, and tell it not to open `held-out/` or `corrections.md`. With no sub-agent tool, run it in this context before opening the user's file, and mark the result `degraded (same context)`. If the user's answers are already in this conversation, a same-context run tests nothing, so stop and say so.
3. Open the user's file and compare:

| Measure | How to count it |
|---|---|
| Top 3 match | How many of the user's top 3 are in the audit's top 3, in any order |
| Severity match | Of the findings both named, the share with the same severity |
| False alarms | Audit P0s and P1s the user lists under "Not a problem" or rejects |
| Misses | User P0s and P1s the audit did not report |
| Grade match | Same grade, or how many steps apart. Only when both tested the same dimensions; otherwise write `not comparable` |

4. Report per screen and in total, with the counts beside any percentage ("7 of 12", not only "58%"). Five screens is a small sample, so describe it as a check and not as an accuracy rate.
5. For each miss and false alarm, name the example or rule that would have prevented it. Offer it as a correction. Do not add it yourself.

Once the team uses a held-out screen to write a rule, it no longer tests anything. Move it to `examples/` and ask for a new one.

## 4. Test spread

Run the default audit three times on one unchanged target, each in a fresh sub-agent. With no sub-agent tool, run them in sequence and mark the result `degraded (same context)`, because later runs have seen the earlier ones. Report the lowest and highest total only when all three runs tested the same dimensions; otherwise write `totals not comparable`. Always report the range for each dimension, and how many of the top 3 findings appear in all three runs. To compare two versions of CRISP, use the same target and the same model for both, and name each version.

A dimension that is `Not tested` in one run and scored in another is a finding about the audit. Report it.

## 5. Record an outcome

Audits predict what a problem will cause. Append what happened to `outcomes.md`:

```
- YYYY-MM-DD | <surface> | <pattern id> | predicted: <...> | saw: <measure, before and after, period> | confirmed / not seen / unclear
```

Write `unclear` when other changes shipped in the same period or the numbers are too small to tell. A pattern that is `not seen` more than once is a reason to ask the user whether its severity is right.

## Report

```
## CRISP Calibration: <job>
Files changed: <paths, or none>
Result: <the table or counts above>
Method: <fresh sub-agents / degraded (same context)>
Proposed for your approval: <corrections or rules, or none>
Next: <command> - <why>
```
