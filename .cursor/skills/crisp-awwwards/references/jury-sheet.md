# Jury sheet

The scoring sheet for `/crisp-awwwards` Phase 10 and `--review`. Hand this file to the judge with the captures, the recording of the signature moment, the measured numbers and the brief. Nothing else.

The result is a prediction made in this session. It is not a jury result and the report must not present it as one.

## How to score

1. Score each criterion out of 10 in steps of 0.5, using the anchors below.
2. Every score needs evidence: a capture file, a measured number, or a quoted line. A score with no evidence is not counted.
3. Apply the caps. A cap sets the highest score that criterion may get, whatever else is true.
4. Weighted score = Design x 0.4 + Usability x 0.3 + Creativity x 0.2 + Content x 0.1.
5. List the gaps. For each, say which criterion it costs and roughly how much (0.5, 1 or 2).

## Design (40%)

| Question | Look at |
|---|---|
| Is there one clear thing to look at first on every screen? | Home and inner page, 1280 and 375 |
| Was the type chosen for this product, and is the scale a real scale? | Count the sizes and weights in use |
| Does every colour have a role, with one accent in the chrome? | Navigation, buttons, links, borders |
| Is spacing on a rhythm, with equal things equal? | Section gaps, card padding, list rows |
| Does the inner page get the same care as the home page? | Side-by-side capture |
| Is the phone layout designed, or the desktop one shrunk? | 375 capture |

| Score | Anchor |
|---|---|
| 9-10 | Every screen composed, nothing default, the inner page is as good as the home page |
| 7-8 | A clear system held throughout, 1 or 2 weak screens |
| 5-6 | Tidy and consistent, and could belong to any product |
| 3-4 | Default spacing or type visible, hierarchy unclear on some screens |
| 1-2 | No system |

## Usability (30%)

| Question | Look at |
|---|---|
| Can a new visitor say where they are and where to go next within 3 seconds? | First screen, navigation |
| Is it fast on a phone? | Measured LCP, CLS, INP, first view weight |
| Does scrolling stay smooth and under the visitor's control? | Recording, frame rate |
| Does everything work by keyboard, with visible focus? | `/crisp-a11y` result |
| Does it read in full under reduced motion and with JavaScript off? | Phase 9 rows |
| Does every hover interaction have a touch version? | 375 recording |

| Score | Anchor |
|---|---|
| 9-10 | Every budget at target, zero accessibility P0 or P1, navigation obvious |
| 7-8 | Every budget at or better than its floor and most at target, zero P0 |
| 5-6 | One budget under its floor, or navigation takes a moment to find |
| 3-4 | Slow on a phone or scroll fights the visitor |
| 1-2 | Broken at 375 or unusable by keyboard |

## Creativity (20%)

| Question | Look at |
|---|---|
| Can you say the concept in one sentence without naming an effect? | `direction.md`, then the site itself |
| Is there one moment a visitor would describe to someone else? | Recording of the signature moment |
| Does that moment make the concept visible, or is it decoration? | The "Why it belongs" line |
| Does the rest of the site stay quiet around it? | Count the other effects |
| Is the phone version of the moment designed? | 375 recording |

| Score | Anchor |
|---|---|
| 9-10 | One idea, carried through type, picture, motion and copy, with a moment you have not seen before |
| 7-8 | A clear idea and a moment that belongs to it |
| 5-6 | Well-made effects with no idea behind them |
| 3-4 | Effects borrowed from the references |
| 1-2 | No concept |

## Content (10%)

| Question | Look at |
|---|---|
| Is every word real, specific and about this product? | Read the headlines aloud |
| Are the pictures this product's own, or made for it? | Hero and work images, provenance notes |
| Do the words and pictures say the same thing? | Each section |
| Is all proof true? | Logos, quotes, numbers |

| Score | Anchor |
|---|---|
| 9-10 | Copy only this product could use, original pictures, art direction and words in step |
| 7-8 | Real, specific copy and fitting pictures |
| 5-6 | Correct but generic copy, or stock pictures |
| 3-4 | Hype words, vague claims |
| 1-2 | Placeholder text or invented proof |

## Caps

| Found | Cap |
|---|---|
| Placeholder text, lorem ipsum, or an empty labelled image slot | Content 3 |
| Invented customers, logos, quotes or numbers | Content 2 |
| Any Phase 3 floor missed on a throttled phone profile | Usability 5 |
| Content hidden under reduced motion or with JavaScript off | Usability 5 |
| Keyboard cannot reach a control, or focus is invisible | Usability 5 |
| Layout broken or horizontally scrolling at 375 | Usability 4, Design 5 |
| Scroll taken from the visitor (locked, hijacked, or no way past an intro) | Usability 5 |
| More than 2 type families plus mono, or more than 1 accent in the chrome | Design 6 |
| Inner page visibly below the home page's standard | Design 6 |
| The page passes the template check (another product's name fits) | Design 6, Creativity 5 |
| More than 1 competing "signature" effect | Creativity 6 |
| The signature moment copies a reference's effect | Creativity 4 |
| Motion that shows nothing about the content, on more than 3 elements | Creativity 6 |

## Score killers, in the order a juror meets them

1. A loader that runs longer than 2 seconds or shows fake progress.
2. An intro that must finish before the visitor can read or click.
3. A centred hero with one heading, one line and one button, on a gradient.
4. Scroll that feels heavier or slower than the visitor's own.
5. A cursor effect that hides the pointer or lags behind it.
6. Text that fades in so slowly the visitor scrolls past it.
7. Gradient text, glow, glass on everything, decorative blobs, a bento grid with nothing to say.
8. A second page that looks like a different site.
9. A phone layout where the signature moment is simply switched off.
10. A footer and a 404 page nobody designed.

## Judge's output

```
Design: [n] - [evidence]
Usability: [n] - [evidence]
Creativity: [n] - [evidence]
Content: [n] - [evidence]
Caps applied: [list or none]
Weighted: [n]

Gaps, biggest first
1. [gap] - costs [criterion] about [0.5 / 1 / 2] - [capture or number]
2. ...

Concept: [is the idea the ceiling? one blunt line]
```
