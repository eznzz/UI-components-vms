# CURRENT — Universal Monitoring Design System Kit

2026-11-30 — v1.1 RC, not stable. PR #9, design-system/manifest-conformance.
Approved main baseline: 87ea1ac00af594fc311e4403bdc928c837e42395 (99/99 browser).
Last measured candidate before this change: 76205edc8a6488d880833adbb51bdb21aabfdcfd.
PR and push static passed; both browser runs 121/123; two Chromium SVG layer restore failures in each. Repeat gate skipped on both. No Core browser failure recorded. New independent CI results pending.
[PR CI](https://github.com/eznzz/UMDS-kit/actions/runs/46409291876) · [Push CI](https://github.com/eznzz/UMDS-kit/actions/runs/46409281792).

Approved: framework-free HTML/CSS/JS, canonical UMDS namespace, documented VMS compatibility only; Flat UI, Inter 400/500/600/700, Font Awesome Free 6.5.2, shared Light/Dark geometry, one Data Grid family, free-text Autocomplete versus ID Combobox, multi-open Accordion default. No redesign or new component families.

Core and Map now have independent QA gates. Review actual Core screenshots at 390/1280 in both themes, verify font delivery, clipping, contrast and focus. Physical mobile, screen reader and WCAG review remain open. Map regression stays strict; no GIS/live data claim. Map work resumes after Core changes; diagnose Chromium restore discrepancy before accepting Map.

Monitoring Project and WordPress unchanged in this cycle. Consumer adoption requires separately reviewed pinned local Core files with manifest SHA/blob hashes, preserving business VMS, local adapters, mobile date frames and product logic. Do not merge the old integration branch wholesale.

Canonical standards: docs/DESIGN_SYSTEM_CONSTITUTION.md, docs/foundations.md, docs/typography.md, docs/components.md, docs/qa.md, docs/maps.md, docs/map-qa.md, AGENTS.md and CHANGELOG.md.

Core/Map separation committed as e3eb7044eff40ba04a29cab843063da8e3ce421b. Independent Core static and Map static passed in PR run 46410718249; browser jobs in progress when checked. Map diagnostic follow-up adds ordinary-toggle versus DOM-reinsert comparisons; new CI evidence and visual approval pending.

Map Design Manifest v1.2 proposal added: docs/MAP_DESIGN_MANIFEST.md and docs/map-reference-audit.md. Based on static review of provided WordPress map files and canonical Core. 36 patterns inventoried/planned; implementation and visual acceptance pending. WordPress untouched. Existing strict Map CI remains unchanged.

User-approved layout correction: map fills workspace; no adjacent panel. All panels open within canvas/fullscreen. v1.2 schematic candidate implemented in one commit; strict CI and visual/real-engine acceptance pending. No consumer edits.

Correction after run 46412957973: Core passed, Map static failed and browser 68/72. Heading default, viewport fullscreen and deterministic screen-space SVG capture correction committed; new CI pending.

Monitoring Project Core integration and visual review confirmed by consumer. No consumer edits in this map increment. Run 46414228597 Core and Map static passed; Map browser 70/72. New candidate changes capture mechanics (actual fullscreen, stable mask and clip, exact comparisons retained) and keeps selection while opening tools, adds fit-all/reset origin and clears invalid follow/selection. Root cause and new CI not confirmed. Real engine integration remains pending.

Run 46434734510: Core and Map static green; Map repeat 20/30, Chromium geometry invariant but pixel mismatch persists. Candidate isolates basemap, zone and route SVG paint roots, retains exact full viewport comparison and adds spatial difference localization. No consumer changes. CI pending.

Reference reset: run 46439985508 Map browser 73/75; exact Chromium SVG mismatch remains after independent roots. Replace schematic renderer with local Leaflet/MarkerCluster + opaque Canvas full-frame painting, fixture/layer store separation, actual map view, clustering, geographic history and measurement. Retain exact pixel acceptance (both buffer and displayed viewport) and repeat gate. CI not yet verified. M34 area and M35 full vertex editor, real host service integration, manual visual/device acceptance remain open.
