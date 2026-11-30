# CURRENT — Universal Monitoring Design System Kit

2026-11-30 — Core v1.1 RC / Map v1.2 candidate, not stable.
Verified main baseline: `2a0c633ed95f55ba5e0d7e80b99958c5e02e8e1f` (PR #9 merged).
[Main CI](https://github.com/eznzz/UMDS-kit/actions/runs/46445655172): Core static/browser PASS (54/54); Map static/browser PASS (84/84 + 30/30 repeated spatial layer cases); 6 local dependency files verified. [Pages deployment](https://github.com/eznzz/UMDS-kit/actions/runs/46445654136) successful.
The prior SVG renderer was replaced by locally pinned Leaflet + MarkerCluster and deterministic opaque Canvas. Exact layer restore is green in Chromium, Firefox and WebKit; preserve both backing-buffer and displayed-frame assertions.

Approved standards: framework-free HTML/CSS/JS, canonical UMDS namespace, documented compatibility only; Flat UI, Inter 400/500/600/700, Font Awesome Free 6.5.2, shared Light/Dark geometry and one Data Grid family. Map occupies available workspace, all panels inside map; no adjacent persistent sidebar. Separate UI, reference engine, fixture and host-owned data contracts.

Current scope: UMDS Map only. [Map conformance audit](docs/MAP_CONFORMANCE_AUDIT.md) maps all M01–M36 to evidence and gaps: 6 reference behaviors implemented, 28 partial, 2 specimens/placeholders. This is not a release-acceptance score. Next: reusable lifecycle and P0 workspace, then data/state contracts, P1 polish, P2 tools, manual acceptance. No stable tag until evidence reviewed.

Canonical standards: docs/DESIGN_SYSTEM_CONSTITUTION.md, docs/foundations.md, docs/typography.md, docs/components.md, docs/qa.md, docs/maps.md, docs/MAP_DESIGN_MANIFEST.md, docs/map-qa.md, AGENTS.md and CHANGELOG.md. Historical CI diagnostics remain in map-qa.md. Physical mobile, screenshot review, screen readers, zoom/reflow, contrast and host integration remain open.

Workspace & Lifecycle candidate (PR #11): root-scoped mount/destroy, namespaced DOM, container-responsive compact toolbar and sheet, safe anchored placement/fallback, exclusive fullscreen and cleanup. New QA expects 99 map browser cases + 30 repeat, not yet measured. Rendering and exact comparisons unchanged. See docs/maps.md for mount API and docs/MAP_CONFORMANCE_AUDIT.md for open findings.

PR #11 CI 46452455200: Map browser 99/99 + 30/30 repeat, Core static/browser green (54/54). Map static failed on missing map-only embedded minimum-height token. Registered the existing 32rem default without changing the layout or tests; follow-up CI pending.

Embedded container sizing follow-up: independent width/height CSS tokens and setSize API, parent-fill mode, auto-height default and interactive catalog form. Expected Map browser 105 + 30 repeat; CI pending. No fixed 512px minimum on explicitly sized hosts.

Main merge 94b899d97a2c18fd2476ef318995f1bcb7769446: Foundations push CI 46457997760 and Pages 46457996481 both reported success. User UI feedback requires a visual-refinement increment before Data & State Contracts. See manifest; baseline geometry remains unchanged pending manual review. Candidate browser checks are not yet run.

User refinement: hamburger moves from below reset to the top-right horizontal group, immediately left of fullscreen. Menu opens beneath that group; no spatial geometry changes. New CI pending.

PR #12 run 46463528549: Map browser 106/111, repeat 30/30; correction candidate for waypoint popup placement, explicit pointer hover and capture normalization. User provisionally accepted the corner layout; no spatial geometry changes. New CI pending.

Data workspace integration candidate: actual provider refresh, nonblocking state banner and retry, UTC observation/receipt timestamps, ID reconciliation for complete/partial data and abort on destroy. Dependent on PR #12 regression fixes and PR #13 controller. No renderer geometry changes; async history provider pending.

Object Collection & Registry candidate (M10/M11/M17/M18): category/status/search, reset, separate counts, accessible selected row and dynamic legend. Depends on provider workspace integration; no spatial geometry changes. PR #13 merged; PR #12/#14 capture-mask initialization fixed; CI pending.

Track & Waypoint Contracts candidate: engine-neutral normalization, explicit gaps/dateline policy, planned-only rendering, nearest waypoint and accessible chronological selection. No spatial geometry changes; async history and fit policy next. CI pending.

Async History & Inspector candidate: injected async history provider, cancel/retry/empty, host action callbacks, no transport, prior route retained on failure. CI pending; shared Date Range and manual review open.
