# Changelog

## Unreleased — Map workspace visual refinement
- Consolidate reference map controls into an internal hamburger grouped horizontally with fullscreen at the top right, keep labels horizontal, and fill popup action rows.
- Gate timeline by selected visible multi-point history; add temporary hover scaling for DOM objects and controls. Preserve baseline spatial geometry and exact frame assertions. CI/manual review pending.

## Unreleased — Adjustable embedded map container
- Host-owned width and height, parent fill and setSize API; compact layout for short embedded blocks and catalog sizing controls. Fullscreen restores embedded dimensions. Add resize and independent instance regressions; exact spatial tests unchanged.

## Unreleased — Map workspace & lifecycle
- Extract reusable reference workspace from catalog bootstrap, namespace DOM and ID references, clean up mounted state and isolate fullscreen ownership.
- Use container-responsive compact layout, selected marker label priority and collision-aware anchored popup/tooltip placement with inspector/sheet fallback. Remove obsolete schematic SVG rules.
- Add lifecycle, two-instance, short fullscreen and keyboard focus regression checks; exact Canvas and screenshot checks unchanged. CI pending.

## Unreleased — Map v1.2 conformance audit
- Record verified post-merge baseline (Map 84+30, Core 54), classify M01–M36 and prioritize lifecycle/workspace/data contracts before optional tools. Documentation only; no runtime or test changes.

## Unreleased — Map reference architecture reset
- Replace the schematic SVG catalog engine with pinned local Leaflet and MarkerCluster, geographic fixture and independent logical layers rendered into an opaque full-frame Canvas. Preserve UMDS internal overlays and exact visual regression requirements; add backing-buffer checks, actual pan/zoom/cluster, geographic history, waypoint data, distance and zone cancellation. No remote map service. CI and visual/device acceptance pending.

## Unreleased — Independent map paint roots
- Separate schematic basemap, zone and track SVG surfaces with shared projection; add pixel difference localization and per-root geometry checks. Exact assertions retained; CI pending.

## Unreleased — Map workspace stabilization
- Keep selected object when opening tools, add fit-all and reset transform origin, clear selection/follow when filtered out, and keep selection feedback inside workspace.
- Test actual fullscreen spatial captures with persistent overlay mask and exact pixel checks; log diagnostics on differences. CI pending; no confirmed Chromium fix yet.

## Unreleased — Map QA correction
- Declare directional heading default, use viewport fullscreen for catalog overlays and preserve focus/Escape ordering. Stabilize actual SVG screen-space capture without weakening exact pixel assertions. CI pending.

## Unreleased — v1.2 map workspace candidate
- Full-width canvas with internal registry, summary, tools and history dialog; preserve fullscreen state. Add schematic search, timeline/playback, opacity, measure/zone edit, export and adapter view/layer contracts. Extend browser tests without relaxing pixel checks. CI, real-engine integration and visual review pending.

## Proposed — Map Design Manifest v1.2
- Audit provided WordPress VMS map CSS/JS/PHP as functional reference; specify unified visual roles, responsive workspace, semantic channels and 36 map patterns with staged acceptance. Documentation only; no runtime or consumer changes.

## Unreleased — Map restore diagnosis
- Distinguish ordinary layer toggling from test-only DOM removal/reinsertion; attach geometry and exact pixel differences for each phase. Retain existing strict assertions and add repeated-hide and ordinary-restore checks. Runtime unchanged; CI pending.

## Unreleased — v1.1 RC Core acceptance
- Separate Core and Map static/browser gates and report artifacts; retain strict Map pixel comparisons and run the 30-execution repeat step even after initial Map failures.
- Align current documentation with the approved Flat UI, typography, component catalog and independent acceptance policy. Visual approval and new CI evidence remain pending.

## Unreleased — v1.0 RC
- Consolidate table pagination, focus, density and semantic table variants; add Page Header and safe Confirmation pattern.
- Preserve existing dashboard shell; prevent tabbing into closed mobile sidebar.
- Add integration and QA documentation and browser smoke test suite. Stable release and consumer migration pending.

## Unreleased — v0.8.2
- Add reusable Error Page pattern and 403/404/500/503 catalog variants.

## Unreleased — v0.8.1
- Add Notification Center and Context Menu, sharing menu behavior.

## Unreleased — v0.8.0
- Add local file selection, validation and preview components with download fallback.

## Unreleased — v0.7.2
- Add standalone Accordion, Stepper and Tree View with separate demos.

## Unreleased — v0.7.1
- Add shared picker and menu primitives and four advanced control demos.

## Unreleased — v0.7.0 candidate
- Add five basic components, independent styles and helpers, catalog demos, documentation and pagination unit checks.
- Existing Data Table pagination is preserved; integration and browser/AT QA pending.

## Unreleased — foundations follow-up
- Add semantic state pairs, elevation, icon sizing, layer and density tokens; migrate common spacing and radii.
- Add catalog specimens and narrow-screen/touch safeguards without converting tables to cards.
- Add static regression checks; browser and assistive-technology QA remains pending.

## v0.6.8 candidate
- Add semantic typography roles and shared spacing, control-size and radius tokens.
- Adopt role tokens in Dashboard, catalog controls, table and chart specimens; preserve original palette and theme storage.
- Add typography catalog section, constitution, agent rules and roadmap for the approved 17 components.
- Retain CDN fonts and existing demo URLs.
- Pending: complete remaining foundations and migrate geometry, browser/AT validation, component implementation, consumer adoption.

## v0.6.5
- Existing chart catalog and KPI examples (see README).

## v1.1 RC — Map Visualization
- Add engine-neutral map tokens, primitives, schematic catalog, fullscreen and safe object summary.
- Add spatial specimens, registry/filter/layer interactions, timeline and state demonstrations, layout sketches and optional Leaflet adapter contract.
- Add map QA and browser tests. Not a stable release; real engine, mobile and assistive technology validation pending.

## v1.1 RC — layer visibility follow-up
- Explicit SVG layer visibility and initial state synchronization for routes and zones.
- Independent browser regression tests for layer hide/restore, filtering, timeline, state and fullscreen retention. Pending CI.

## v1.1 RC — rendered map layer QA
- Preserve 99 browser scenarios and replace unreliable SVG descendant visibility checks with actual rendered pixel comparisons against a removed-layer reference and restored state.
- Keep checkbox, SVG attributes, computed CSS and independent layer assertions; attach diagnostic screenshots. No runtime changes. Pending CI.

## v1.1 RC — manifest conformance
- Distinguish free-text Autocomplete from list-only Combobox, allow multi-open Accordion, use Font Awesome Free notification/context icons.
- Retire separate table specimens in favor of Data Grid; retain compatibility helpers.
- Reuse canonical catalog shell, Inter, shared control roles, Data Grid and token-based map spacing; preserve mock map data and fullscreen behavior. Visual acceptance pending.

- Synchronize Combobox Font Awesome chevron with disclosure state; remove misleading decorative shadow from radius specimens. Existing elevation tokens retained pending policy review.

- Adopt normative Flat UI; remove dashboard card/topbar/switch decorative shadows, retain optional overlay shadows and focus rings; legacy panel elevation resolves to none. Add visual review artifacts and acceptance gate.

- Stabilize SVG layer visual regression with font readiness, spatial-only captures and consecutive identical frames; keep exact pixel comparisons and add a 30-execution repeat gate. No runtime changes.

## Unreleased — Map data lifecycle foundation
- Add an isolated engine-neutral provider/state controller and local scripted provider with request cancellation, deduplication, latest-request-wins, last-good snapshot, timestamp and freshness semantics. Add unit coverage and contract documentation; workspace UI integration remains pending.

## Unreleased — Map provider workspace integration
- Connect provider state, refresh/retry, freshness and stable-ID object reconciliation to the reference workspace. Retain prior data on errors, preserve viewport, and isolate instance lifecycle. Add browser cases; CI pending.

## Unreleased — Map object collection and registry
- Add combined category/status/search filters, filter-only reset, total/matching/engine-assigned counts, accessible selected row and empty states, and synchronized internal layer legend. Preserve spatial geometry and strict pixel comparisons.

## Unreleased — Map track and waypoint contracts
- Add engine-neutral route normalization and gap policy, independent planned paths, nearest waypoint hit, endpoint semantics and chronological selection synchronized with history timeline. Keep baseline geometry and exact regression assertions.

## Unreleased — Async history and inspector
- Add cancellable async history provider with UTC range validation, pending/error/retry and empty success. Host owns object action permissions and details callback. Preserve spatial geometry and exact regression tests.
