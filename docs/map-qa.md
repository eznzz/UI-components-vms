# Universal Monitoring Design System Kit — Map QA

Automated tests: status/coordinate helper contract, mock selection, safe text, filters, independent theme and basemap, layer toggles, timeline, state, native-or-fallback fullscreen and forced fallback, Escape/focus restoration, width matrix. Browser tests run Chromium, Firefox, WebKit with local HTTP server. No external tile request.

Manual review still required: real iOS Safari and Android Chrome, native fullscreen permissions, keyboard and assistive technology, zoom/reflow, contrast on satellite and other provider tiles, popup placement and collision, overlapping marker hit targets, map dragging alternatives, selected object visibility, attribution, reduced motion, visual baselines. The reference Leaflet adapter is an integration contract and scoped CSS, not a bundled engine; verify with the host's pinned Leaflet version. No claim of WCAG certification, GIS correctness or production monitoring readiness.

## Cross-browser layer regression
PR #6 main CI: 83/84 passed; Chromium failed at SVG route-group visibility. The follow-up uses explicit SVG display attributes and scoped CSS, synchronizes initial/input/change state, tests both hide and restore on rendered child geometry, and splits the previous compound scenario into independent tests. Fullscreen regression also checks zoom and layer state. The original log does not establish whether the prior failure was rendering or locator behavior. New CI evidence is required before consumer synchronization.

## Rendered layer verification (follow-up)
PR #7 main: 95/99 passed. The four failures were child SVG toBeHidden checks in Chromium and WebKit, after checkbox state, SVG display attribute and computed display:none all passed. The follow-up retains those state assertions and replaces the unreliable child geometry proxy with same-run screenshot pixel comparison. For each layer independently: visible pixels must change on hide; the hidden scene must exactly match a reference with that SVG group temporarily removed; restoring the same group and enabling the control must reproduce the original image. The other layer must remain enabled. Screenshots are attached to test results; no cross-browser golden images or external tile dependencies. Runtime code remains unchanged until rendering evidence demonstrates a defect. CI required before downstream adoption.

## Manifest conformance follow-up
Audit identified separate catalog shell, missing Inter/Font Awesome imports, unweighted heading roles, raw glyph controls, native unstyled form fields, noncanonical spacing and duplicate table presentation. Candidate reuses catalog shell, canonical controls and Data Grid; map-only layout CSS is scoped. Automated checks compare computed typography/control height and font/icon stylesheet declarations, and attach screenshots in both themes and desktop/mobile sizes. Actual CDN font delivery, visual acceptance and physical-device checks remain manual gates.

## Stable spatial captures — PR #9
One run passed 123/123, the other 122/123: Chromium zone restore differed by 19 pixels, while hidden vs removed passed. Root cause is unconfirmed. The regression now waits for fonts, captures the SVG viewport with HTML marker labels excluded only during screenshot, disables transitions/animations, and requires two consecutive identical frames within a bounded capture loop. No pixel tolerance is added: hide must still change >100 pixels, hidden must exactly equal removed, restored must exactly equal visible. Full-map UI screenshots remain separate. CI repeats both layer scenarios five times in each engine (30 additional executions, no retries) and publishes both HTML reports. Manual visual review remains required.

## Chromium restore diagnosis — 2026-11-30
Both runs at 76205ed ended 121/123: Chromium route and zone restoration failed (PR: 962 and 942 changed pixels respectively). Hidden-versus-removed passed. Separate real UI hide/show and repeated hide from the test-only removal/reinsertion reference. Capture all states and attach geometry, screen CTM, scroll position, device pixel ratio and per-phase exact pixel differences. All existing zero-difference assertions remain; new ordinary toggle and repeated-hide assertions are also exact. No runtime defect is assumed until new evidence identifies it.

The [Map Design Manifest](MAP_DESIGN_MANIFEST.md) defines additional acceptance cases for future increments. Existing strict regression and repeat checks remain unchanged; no new component is accepted by documentation alone.

## v1.2 candidate
New fullscreen overlay geometry, search, history validation, opacity, fictional measurement and Escape tests; existing exact comparisons retained. Pixel capture now explicitly scrolls SVG into view before initial capture; whether this resolves Chromium discrepancy is unverified. Actual Leaflet runtime and visual/device acceptance pending.
