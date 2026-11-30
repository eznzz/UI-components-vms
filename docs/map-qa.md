# Universal Monitoring Design System Kit — Map QA

Automated tests: status/coordinate helper contract, mock selection, safe text, filters, independent theme and basemap, layer toggles, timeline, state, native-or-fallback fullscreen and forced fallback, Escape/focus restoration, width matrix. Browser tests run Chromium, Firefox, WebKit with local HTTP server. No external tile request.

Manual review still required: real iOS Safari and Android Chrome, native fullscreen permissions, keyboard and assistive technology, zoom/reflow, contrast on satellite and other provider tiles, popup placement and collision, overlapping marker hit targets, map dragging alternatives, selected object visibility, attribution, reduced motion, visual baselines. The reference Leaflet adapter is an integration contract and scoped CSS, not a bundled engine; verify with the host's pinned Leaflet version. No claim of WCAG certification, GIS correctness or production monitoring readiness.

## Cross-browser layer regression
PR #6 main CI: 83/84 passed; Chromium failed at SVG route-group visibility. The follow-up uses explicit SVG display attributes and scoped CSS, synchronizes initial/input/change state, tests both hide and restore on rendered child geometry, and splits the previous compound scenario into independent tests. Fullscreen regression also checks zoom and layer state. The original log does not establish whether the prior failure was rendering or locator behavior. New CI evidence is required before consumer synchronization.
