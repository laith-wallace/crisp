# Build rules

The rules `/crisp-awwwards` holds for Phases 6 to 8. Each one is a thing that has broken a build or cost a score. When the project's own `DESIGN.md` or `.crisp.md` says otherwise, the project wins.

## Type and colour

1. One display family and one body family, with a mono for figures only when the design uses figures. Pick the display face for the Character words in `direction.md`. A default nobody chose is not a choice.
2. Load only the weights in use, preload the display face, and set `font-display: swap` with a fallback whose metrics are close, so the first screen does not jump.
3. Fluid type with `clamp()`. No text under 11px at 375.
4. Build colour as named roles (`--bg`, `--surface`, `--ink`, `--ink-muted`, `--accent`), from one neutral ramp tinted toward the World line. Never pure black or pure white.
5. For a client with a live site, read the palette from a capture of that site. Never guess a brand's colours.
6. Check every text and background pair. Body text needs 4.5:1, large text 3:1. Write the pairs that fail and their fix into the report.
7. One accent in the chrome. Rich colour belongs to the moment from Phase 3.

## The first screen

1. It works as a still picture: with JavaScript off, media blocked and motion reduced, the message, the action and the navigation are all there.
2. The headline sits on calm space left for it. Long headlines align left. Centre only 1 or 2 short lines.
3. One primary action, at most one secondary. Everything else leaves the first screen.
4. Fill the viewport as one composition. No dead empty band, and let the next section show at the bottom edge so the visitor knows there is more.
5. The first screen's main picture or text is the largest content paint. Never make a canvas or a late-loading video the largest thing above the fold.

## Scroll and motion

1. Choose one smooth-scroll engine, or none. Native scroll with scroll-driven CSS is a valid choice and costs nothing. Two engines in one page is always a bug.
2. Create the engine once at the app root. Drive it and the motion library from the same frame loop, refresh scroll measurements after fonts and images load and after a route change, and destroy both on unmount.
3. Never change the speed, direction or distance of the visitor's scroll outside a pinned section, and keep pinned sections under 3 viewport heights.
4. Animate `transform` and `opacity`. Never animate width, height, top, left, margins or a large blur.
5. One easing curve and 3 durations for the whole site, kept as tokens: short for feedback (about 150ms), medium for reveals (about 400ms), long for the signature moment.
6. Reveal a heading once, as it enters. Supporting copy follows with a small stagger (40 to 80ms). Nothing re-animates when the visitor scrolls back up.
7. No looping motion on anything that is not live. No parallax on body text.
8. Pause every timeline and frame loop when the tab is hidden or the section is off screen.
9. Pointer effects are additive: they work with a mouse, do nothing harmful on touch, and never leave the page half-animated when the window loses focus.

## Split text

1. Put the full sentence on the parent as its accessible name and mark the split pieces `aria-hidden`.
2. Never split a link, a button label or inline markup that carries meaning.
3. The unsplit text is visible with JavaScript off. Split it in the browser, after fonts load, and split again after a resize.
4. Gradient or clipped text with per-letter splitting turns invisible, because each piece inherits a transparent colour with no background. Animate the whole word as one piece, or drop the gradient.

## Canvas and WebGL

1. One canvas, with one job. It sits behind or beside real HTML content and never holds the only copy of a word.
2. Mount it after the first paint. The hero text is already on screen.
3. Cap the device pixel ratio at 2, and at 1.5 on phones. Lower it when frames fall behind.
4. Stop rendering when the canvas is off screen or the tab is hidden. Throttle pointer input to the frame loop. Allocate nothing per frame.
5. Ship a still poster of the same framing. Show it under reduced motion, on WebGL failure and on context loss.
6. On cleanup, cancel the frame loop and dispose listeners, observers, render targets, textures, geometries, materials and the renderer.
7. A shiny or iridescent material looks flat without an environment map. Give it one, even a simple generated gradient.

## Honest material

1. Use the user's own photographs and footage first, then pictures made for this site, then licensed media. Keep a provenance note for every picture in the source.
2. No stock pictures that could sit on any site, no watermarks, no copied mock-ups, no picture without a job in the story.
3. People shown as customers, staff or endorsers are real people in real photographs. Never generated faces, initials in circles or grey silhouettes standing in for them.
4. Real company logos appear only where the relationship is true. No logo wall without proof. Leave the section out.
5. No invented quotes, numbers, awards or partnerships. A claim the user cannot confirm is removed and listed in the report.
6. Every picture has a set aspect ratio, a planned crop at 375, alt text, lazy loading below the fold and a fallback when it fails to load.
7. Interface icons come from one set at one size and stroke. No emoji as icons.

## Craft details

1. Nested corners: inner radius = outer radius minus the padding between them, never under 4.
2. Hover is a quick colour or surface change, press is a small scale down, and a menu opens from where it was triggered.
3. Focus is always visible, inside the palette, and follows reading order. The page has a skip link.
4. A custom cursor adds to the native pointer and is off on touch devices.
5. Sound is off until the visitor turns it on.
6. A page transition covers the wait, lasts under 600ms, and never blocks the back button.

## Before you call it done

| Search for | Must find |
|---|---|
| `lorem`, `placeholder`, `TODO`, `[X]`, `example.com` in source and rendered text | 0 |
| The 2 references' names, copy and class names | 0 |
| Smooth-scroll packages in `package.json` | 1 or 0 |
| `transition: all`, `transition-all` | 0 |
| Images without `alt`, `width` and `height` | 0 |
| `prefers-reduced-motion` handling | present for every animated surface |
| `aria-hidden` on split text pieces | present wherever text is split |
