# Universal Monitoring Design System Kit — Map QA

Automated tests: status/coordinate helper contract, mock selection, safe text, filters, independent theme and basemap, layer toggles, timeline, state, native-or-fallback fullscreen and forced fallback, Escape/focus restoration, width matrix. Browser tests run Chromium, Firefox, WebKit with local HTTP server. No external tile request.

Manual review still required: real iOS Safari and Android Chrome, native fullscreen permissions, keyboard and assistive technology, zoom/reflow, contrast on satellite and other provider tiles, popup placement and collision, overlapping marker hit targets, map dragging alternatives, selected object visibility, attribution, reduced motion, visual baselines. The reference Leaflet adapter is an integration contract and scoped CSS, not a bundled engine; verify with the host's pinned Leaflet version. No claim of WCAG certification, GIS correctness or production monitoring readiness.
