# UMDS Map v1.2 — conformance audit (2026-11-30)

Audited main: `2a0c633ed95f55ba5e0d7e80b99958c5e02e8e1f` (merged PR #9). Scope: UMDS Map only. Canonical [Map Design Manifest](MAP_DESIGN_MANIFEST.md), [foundations](foundations.md), [map tokens](map-tokens.md); actual source in maps/index.html, maps/reference-engine.js, maps/reference-fixture.js, components/map-demo.js, components/map.js, components/map.css, maps/adapters/leaflet.js and tests/maps*. Source-level review; no manual screenshot/device/AT acceptance performed. The previous reference source audit is retained separately.

## Verified baseline
- [Main CI 46445655172](https://github.com/eznzz/UMDS-kit/actions/runs/46445655172): Core static/browser and Map static/browser green; Core 54/54; Map 84/84 + 30/30 repeat; 6/6 local vendor blobs verified.
- [PR CI 46444293243](https://github.com/eznzz/UMDS-kit/actions/runs/46444293243): same Map 84+30; exact Canvas and displayed frame restores zero pixels. [Pages deployment 46445654136](https://github.com/eznzz/UMDS-kit/actions/runs/46445654136) success. Original SVG regression no longer reproduced in new implementation; original browser root cause not established.
- Preserve local Leaflet 1.9.4 + MarkerCluster 1.5.3, full-frame opaque Canvas, shared UI and exact repeat gate. Do not change Core or replace the renderer to address unrelated UI gaps.
- Green CI proves tested scenarios, not full pattern conformance. R = reference behavior implemented, still requires acceptance evidence; P = partial implementation, missing normative behavior; S = visual/state specimen or placeholder rather than complete functional contract. No stable release acceptance assigned. Counts: R 6, P 28, S 2; all 36 accounted for.

## Component matrix

| ID | Priority | Status | Existing evidence | Remaining acceptance work |
| --- | --- | --- | --- | --- |
| M01 | P0 | P | Responsive Leaflet workspace and internal overlays; width matrix passes. | Parent-owned embedded height and true 320px fullscreen reachability, 200% reflow, two actual mounted workspaces. |
| M02 | P0 | R | Native button marker, geographic anchor, aria-label/pressed, selection test. | Add anchor invariance on selection, zero-coordinate fixture, keyboard and touch evidence. |
| M03 | P1 | P | Finite heading rotation and no-heading fallback CSS. | Validate range/reference, negative/360 policy, never substitute course; test dynamic update and fallback. |
| M04 | P0 | P | Caption token, wrapping. | All labels hidden <=600px including selected; implement collision/priority and selected-label retention. |
| M05 | P0 | P | Actual MarkerCluster, 12 members, accessible name, registry equivalent. | Keyboard Enter/Space expansion, collapse/spiderfy and focus return; cluster size/touch and selected member visibility. |
| M06 | P0 | P | Anchored summary with clamping and side choice. | Offscreen anchor and no-space fallback, collision with controls/scale, focus on opening, safe return when filtered/clustered. |
| M07 | P0 | P | Text hover/focus preview and Escape. | aria-describedby, touch policy, dismiss on pan/zoom, vertical collision/attribution and keyboard tests. |
| M08 | P0 | R | Zoom controls, limits, reset and separate refresh action. | Verify min/max and keyboard/touch labels in all modes. |
| M09 | P0 | R | Independent basemap select and route/zone toggles; exact frame tests. | Add objects/optional layers and host provider contract, dark/light matrix; provider imagery not bundled. |
| M10 | P0 | P | Legend with status and line descriptions. | Static legend does not reflect visible layers; success marker not represented; explicit symbols, endpoints and category/health separation. |
| M11 | P0 | P | Filtered object count and selected ID. | Separate total/matching/rendered semantics and accessible selected state; zero results. |
| M12 | P0 | P | Actual/planned paths and exact visibility restoration. | Segment/gap model, planned-only handling, antimeridian policy; no inferred joins, one-point geometry. |
| M13 | P0 | P | Canvas waypoint hit testing and timeline button, UTC/speed/course incl zero. | Accessible chronological waypoint list, stable selected waypoint, nearest hit, missing quality/state fields supplied by host. |
| M14 | P0 | P | Circle start, square end, single-point start. | Text labels and explicit single-point start/end semantics, legend and tests. |
| M15 | P1 | R | Independent polygon layer, outline/fill and opacity; exact tests. | Validate host polygon, contrast and edge cases; editor separately M35. |
| M16 | P1 | R | Event symbol, severity name and specimen. | Add critical/unknown variants to interactive fixture and verify independent category semantics. |
| M17 | P0 | P | Status select and registry text filter. | Reset/apply policy, no-results content, all supported states, categories and filter visibility. |
| M18 | P0 | P | Registry Data Grid and shared selected ID. | Caption/header scopes, current row, empty state, offscreen focus, scroll and long-label tests; no parallel table family. |
| M19 | P1 | P | Fixture timestamps, slider and steps change track/position. | Time labels/aria-valuetext, empty/end controls, explicit selected history target, variable time intervals. |
| M20 | P0 | S | Manual full-canvas message specimens for six states. | State machine; stale/partial/offline retain last map with accessible nonblocking banner; retry and real empty/error separation. |
| M21 | P0 | P | Same instance viewport expansion and resize; desktop state/focus tests. | Native/fullscreen fallback lifecycle and mobile 320px reachability, nested Escape, exit view and focus, two-map coordination. |
| M22 | P0 | P | Safe text parameter/value Data Grid, supplied helper actions. | Host permission/action wiring and live fields, meaningful Details callback, focus on open, missing values. |
| M23 | P0 | P | Responsive summary sheet and expand toggle. | Breakpoint must follow actual container not just viewport, desktop expand visibility, reset expand state, short landscape and safe-area tests. |
| M24 | P0 | P | Native dialog, object-specific UTC fixture, date validation/cancel. | Shared Date Range, async loading/error/retry, request cancellation and focus on validation. |
| M25 | P0 | P | Explicit mode and saved live viewport, restores positions. | History target/selection consistency, no-data outcome, prevent stale responses and accidental history entry; timeline only in history or explicitly labeled preview. |
| M26 | P0 | P | Registry free-text search. | Separate ID Combobox, keyboard selection, no-match state, no forced choice in free text. |
| M27 | P0 | P | Geographic fit selection and reset/fit-all controls. | Fit-all currently fixed fixture bounds; derive from visible host objects, define empty/single/antimeridian behavior and preserve layers. |
| M28 | P0 | S | Refresh redraws fixture and reports demo success; static 12:45 timestamp. | Host callback, pending/success/error/stale timestamps, deduplication, cancellation; no viewport reset. |
| M29 | P1 | P | Leaflet scale, center coordinate readout and fixture attribution. | Copy coordinates, formatting, long labels, unobscured attribution/provider contract. |
| M30 | P1 | P | Opt-in follows selected history target; drag/wheel/keyboard stop. | Live position update contract, manual touch zoom/double click/other pan stop, state and feedback tests. |
| M31 | P1 | P | Shared menu helper, visible button, right-click and Shift+F10 code. | Test right-click, keyboard navigation/escape, focus return, clamp/reposition after viewport changes. |
| M32 | P1 | R | Named zone opacity range and numeric state, tested at 50%. | Expose value and layer identity, hide unsupported sliders, test zero/100 and keyboard. |
| M33 | P1 | P | Play/pause/seek/step with timer. | Rate control, host time-based progression, reduced motion, disabled empty/end states, lifecycle cancellation. |
| M34 | P2 | P | Real Leaflet distance, coordinate inputs and two-point picking, clear. | Area measurement, multiple vertices, cancel/undo, coordinate keyboard equivalent, host calculation interface and units. |
| M35 | P2 | P | Zone width specimen, save/cancel restoring geometry. | Vertex create/move/delete, validation (degenerate/self-intersecting), undo, explicit permissions and commit/cancel. |
| M36 | P2 | P | Local demo JSON view download, no private URL. | Versioned schema, host approval/redaction, import validation or explicitly scoped share, download QA. |

## Cross-cutting findings and gates

| ID | Severity | Source observation | Required correction / verification |
| --- | --- | --- | --- |
| A01 | High | reference-engine create sets fixed canvas/pane IDs; map-demo uses document-wide IDs, window singleton; public adapter is a small separate contract | Root-scoped mount/destroy and two-instance browser test, no duplicate IDs, observer/timer/event cleanup, backward-compatible fullscreen/objectSummary. Separate host engine contract from demo fixture. |
| A02 | High | map-demo state dropdown sets one opaque overlay and text; refresh is redraw/status text | Real asynchronous provider interface using deterministic delayed mock, latest-request-wins/abort, last-good state and timestamps; permissions host-owned. |
| A03 | High | map-demo positionSummary clamps but does not guarantee no overlap with anchor/control or offscreen fallback; CSS hides all labels on narrow viewport; width test only page overflow | Container-based responsive geometry, anchored popup or internal inspector fallback, selected label, controls/scale/attribution collision tests, viewport 320 and landscape. |
| A04 | High | timeline always visible; full-screen flex has minimum canvas basis and overflow:auto; tests do not assert all controls reachable at short mobile heights | Keep canvas primary, disclose secondary controls, timeline scoped to history, verify canvas size and controls reachability without external sidebar. |
| A05 | High | engine route path connects all points; coordinates validator allows poles (Leaflet Web Mercator clamps); no gaps/dateline policy | Explicit valid coordinate and projection contract, segment boundaries, zero/missing, one-point, antimeridian fixtures; do not invent geospatial paths. |
| A06 | Medium | Canvas reallocates backing store and repaints synchronously on move/zoom/resize; test fixture only 16 objects | Profile realistic host-provided fixture, coalesce via RAF if necessary, preserve exact redraw semantics; test DPR 1/2, resize, no memory leak. No performance claim yet. |
| A07 | Medium | static attribution is fictional, independent light/dark basemap; external font/icon CSS still loaded | Actual font delivery, contrast incl host satellite tile example, safe-area and attribution placement; do not bundle unlicensed tiles or claim fully offline fonts. |
| A08 | Medium | shared UI uses 40px controls and touch media; hardcoded JS placement/cluster geometry and accumulated obsolete SVG rules | Consolidate map-only styles and token-derived geometry, no Core change; validate type/radius/flat surfaces and actual 44px touch hit targets. |
| A09 | Medium | main documentation contains superseded SVG status and old schematic descriptions | Replace current status and link this matrix, retain history in QA/changelog; no stable tag before acceptance. |
| A10 | Medium | source-level inspection only; Playwright screenshots attached but not viewed in this audit | Capture and inspect 1280/390 Light/Dark, all overlays, cluster expanded, history, sheet, states, short landscape; physical iOS/Android, screen reader, 200% zoom, RU/EN long labels and reduced motion. |

## Delivery sequence (proposed)

1. P0 workspace and reusable lifecycle: A01, A03, A04, A08; M01/04/06/07/18/21/23/26. Keep current renderer, UI shell and token vocabulary. Add independent instance and fullscreen/touch tests.
2. P0 state/data contracts: A02/A05; M10/11/12/13/14/17/20/22/24/25/27/28. Introduce deterministic host-provider mocks and tests, no real transport.
3. P1 interaction polish: M03/05/15/16/19/29/30/31/32/33; profile A06, verify A07. Include tested reference behavior as regression, not redesign.
4. P2 tools: M34/35/36, explicit validation/permissions, area/vertex/undo/export contracts.
5. Visual/device acceptance A10, full manifest traceability with evidence, release decision. No scope expansion, no weakening of exact pixel or 30-repeat gate.

This audit is documentation only. No runtime fixes or new tests included in this change; the next implementation PR must close named findings and attach test evidence. Priorities are recommendations derived from the manifest, not new approved release criteria.

## Workspace & Lifecycle candidate follow-up
Addresses A01/A03/A04/A08 and part of M01/M03/M04/M06/M07/M18/M21/M23 through root-scoped composition, independent ID namespaces, cleanup, container responsiveness, label prioritization and anchored placement. Five added browser cases per engine plus unit placement checks; existing exact spatial comparisons untouched. Pending CI and visual acceptance; the original audited baseline and counts remain historical evidence, not revised scores. M26 Combobox and async state contracts remain subsequent work; no claim that all P0 findings are closed.

## Object Collection & Registry candidate
M10/M11/M17/M18: dynamic layer legend in the internal layers panel, status/category/search filters, explicit reset, total/matching/engine-assigned counts, no-result distinction, semantic Data Grid caption/header scopes and selected row. Existing spatial geometry and baseline audit counts retained; CI and manual review pending. Engine-assigned counts include clustered objects and are not counts of individual visible markers. Exact viewport fit, advanced category semantics and all visual/AT acceptance remain subsequent work.

## Track & Waypoint Contracts candidate
M12/M13/M14/A05 partial: explicit breaks, dateline discontinuity, Mercator route clipping policy, planned-only path, stable host waypoint IDs/UTC/null values, nearest hit, chronological selector, textual start/end role and timeline synchronization. No automatic interpolation or geodesic calculation. Async history and dateline-aware fit, manual spatial geometry and accessibility acceptance remain open. Original audit ratings unchanged until evidence.
