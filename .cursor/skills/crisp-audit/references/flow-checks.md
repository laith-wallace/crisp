# Flow checks

Loaded by `/crisp-audit` Step 3b when the target includes a high-stakes moment.

## Emotional Journey Check

After scoring the CRISP dimensions, check the emotional arc of the user's experience. This is a short, targeted check - not a full journey map.

**Peak-end rule**: Users judge an experience primarily by its emotional peak (highest or lowest point) and its ending. A technically competent design can fail if the highest-anxiety moment gets no reassurance, or if the flow ends without confirming success.

Ask:
- **Where does user anxiety peak?** (Destructive action, payment, form submission, irreversible decision)
- **Does the design provide reassurance at that exact moment?** (Confirmation copy, undo, preview, progress indicator)
- **What does the user feel when the flow ends?** (Success state - specific or generic? Any signal of what changed?)

Flag as a violation if:
- A high-stakes action has no reassurance mechanism (no confirmation, no preview, no undo)
- The success state is generic ("Done" rather than what specifically changed)
- The ending leaves the user uncertain about what happened

Add to output:
```
### Emotional Journey
Anxiety peak: [Where in the flow does anxiety spike]
Reassurance present: [Yes / No - and what form it takes]
Ending quality: [What the user feels when the flow completes]
Gap: [Any moment that feels unaddressed - or "None identified"]
```
