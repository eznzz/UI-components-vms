# CURRENT — Universal Monitoring Design System Kit

2026-11-30 — v1.1 release candidate, not stable. Scope: shared foundations, dashboard shell, components, patterns and charts. All 17 approved expansion components remain in scope. Existing Core implementation and tests retained. Approved standards: framework-free HTML/CSS/JS, canonical UMDS namespace, Flat UI, Inter 400/500/600/700, Font Awesome Free 6.5.2, shared Light/Dark geometry and one Data Grid family.

Next: Core static/browser CI, manual visual and accessibility review, then explicit release approval. No stable tag or consumer synchronization until review. See docs/DESIGN_SYSTEM_CONSTITUTION.md, docs/ROADMAP.md, docs/qa.md and CHANGELOG.md.

2026-12-01 — Compact Shell layout accepted by owner; now canonical at index.html, Classic compatibility at classic.html. Decorative shell borders removed. [Compact Shell specification](docs/compact-shell.md); PR #21 revised implementation QA pending. Initial static CI passed; initial browser CI: 54 passed, 6 new Compact theme persistence cases failed because test initialization reset storage on reload. Corrected initialization and added storage/cross-shell assertions; corrected run 46619728528 passed; canonical/borderless revision requires new CI. No consumer synchronization.

2026-12-01 — PR #21 merged; candidate CI 60/60 browser tests passed (run 46620543516). Owner approved fixed 98px Compact rail across all widths/themes; removed demo width selector. New revision QA pending; Classic compatibility and consumer repositories unchanged.

2026-12-01 — PR #22 merged; main CI and Pages deployment passed (46622876682 / 46622875170). Minimal Enterprise palette and typography approved by owner; candidate implementation and contrast regression checks added. New CI and visual acceptance pending. No consumer changes or stable tag.

2026-12-01 — PR #23 merged and Pages deployment passed (46625871363); PR browser CI 66/66 passed (46624746433). Owner approved Analytical Edition — Graphite & Midnight Blue and Solid Active; candidate palette, CSS, catalog and regression tests updated. Manual and new CI acceptance pending. No consumer changes.

2026-12-01 — PR #24 merged; main static/browser CI and Pages deployment passed (46628004476 / 46628002883). Owner approved lighter Light surface-subtle #EFF0F3 globally. Candidate QA pending.

2026-12-01 — PR #25 merged; main CI and Pages passed (46629285343 / 46629284369). Owner requested two named text fonts and strict reference conformity; normalization candidate and regression checks added. CI/manual review pending.

2026-12-01 — PR #26 merged; CI and Pages passed (46630595227 / 46630593452). Owner approved Inactive Module reference state; candidate tests pending.

2026-12-01 — PR #27 merged; CI/Pages passed (46631731165 / 46631728868). Owner approved responsive desktop rail and mobile Burger, 16px icons, 9+ badge and account-scoped preference. Implementation candidate; new CI and visual review pending.

2026-12-01 — PR #29 merged, Pages succeeded (46634917153); static job passed, browser run 46634918652: 76 passed, 8 failed (mobile focus after fragment navigation; Firefox hover visibility). Owner approved 112px expanded rail, adaptive label sizing and internal toggle after nav. Candidate addresses these errors; CI pending.

2026-12-01 — PR #30 merged at 7826785; Pages passed (46636556271), all 84 browser tests passed, static validator failed on unregistered runtime rail-label-width (46636558986). Candidate registers the token and alias without changing visual behavior. CI pending.

2026-12-01 — PR #31 head CI passed (46637812318, 46637801478); notification and Unseen candidate builds on its token fix. New CI pending.
