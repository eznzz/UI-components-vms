# UMDS Map Design Manifest — v1.2 proposal

Status: v1.2 candidate reference implementation (Leaflet + Canvas); baseline CI green, full conformance and visual approval pending. 2026-11-30. Extends the v1.1 RC Constitution, Foundations, Typography and Components; those remain authoritative for common UI. Map is an optional engine-neutral family, not a second design system.

## 1. Purpose and reference
Use the working WordPress VMS map as a functional reference, not a CSS or business-logic source. Reference audit: [WordPress map audit](map-reference-audit.md). The kit must support embedded maps, multi-object monitoring, single-object detail, historical tracks and full workspace/fullscreen. Use fictional generic objects in the catalog. No PHP, private endpoints, real object records, contacts, credentials, API fetches or tile-provider dependency in Core.

## 2. Visual rules
All dimensions below are reference px at 16px root; use rem/shared tokens, not fixed root size. Light/Dark geometry and type identical; basemap independent. UI primary #24518F light / #81B4F1 dark; use canonical foreground/background pairs. Never recolor an entire basemap via CSS inversion. Flat permanent controls, registry, canvas frame, toolbar, legend and labels; border/surface separation; only transient popup/tooltip/dialog/sheet may use shared elevation. Spatial outlines/casings and focus rings are not decorative shadows.
Inter 400/500/600/700; Font Awesome Free 6.5.2 for UI icons. Spatial shapes may be SVG/CSS with explicit semantics. No glyph-only unlabeled controls. Reuse Button, Select, Combobox, MultiSelect, Checkbox, Switch, Tabs, Accordion, Alert, Tooltip, Dialog, Date Range, Data Grid, Skeleton and Empty State; no duplicate variants.
| Element | Role / target |
| --- | --- |
| Workspace title | page-title 24/600/32 |
| Object/popup/sheet title | panel 17/600/24 |
| Group title | section 15/600/22 |
| Main text and control | body/input 14/400/20; button 14/600/20 |
| Data rows | compact 13/400/18 or data 14/400/20 |
| Field label | 13/600/18 |
| Marker label, scale, attribution, tooltip caption | caption 12/400/16 |
| Badge / cluster count | badge 12/600/16; count may use data 14/600 with documented optical exception |
| Touch input | 16/400/24 |
Spacing: 4/8/12/16/20/24/32/40/48/64; map edge inset 12 desktop, 8 narrow; panel padding 16 desktop, 12 narrow; gaps 8/12. Controls S32/M40/L48; map default 40, touch target >=44, never scale down controls on mobile. Radii control 6, panel/canvas 8, modal 12, label 4, badges full. Preserve current spatial geometry: marker 16 with 3 border, directional 24, selection reference 28, clusters 32/40/48, route 3/casing 6, waypoint radius 4, zone opacity .12. Treat map-tokens.css as the only map-specific token source; no parallel palette. Proposed popup width 280–320, registry 320–400 when space permits, both clamped to available bounds. No permanent shadow. New layout dimensions are proposals until visual review.

## 3. Semantic model
Keep three independent channels: object kind (point/directional/event/cluster/area), host category (e.g. cargo state) and health (default/success/warning/critical/unknown/offline). Selection, hover, focus, stale timestamp and visibility are separate interaction/data states. Never equate a business category with an alarm; never infer offline from missing data. Host supplies category label, symbol and approved spatial color; examples may use neutral categories A/B. Pair color with shape/text/icon; cluster count is not health severity. No direction arrow without valid host heading; heading and course are distinct host fields, with declared degrees/reference. Preserve zero values. Selected marker remains geographically anchored; no size change moves its coordinate. Labels wrap or declutter, selected label retained where feasible; accessible registry always provides name. Test dual contrast casing on light/dark/gray/satellite backgrounds; UI contrast target 4.5:1 normal text, 3:1 meaningful graphical/control boundaries. No certification before review.

## 4. Workspace and responsive layouts
Desktop workspace: Page Header outside map; map toolbar contains object search, filters, basemap/layers, live/history mode if supported. Canvas occupies the entire available map area. Registry (Data Grid), inspector, tools and history dialog open within the map container as overlays, never beside it; they do not resize the canvas. Zoom +/- and fit/reset controls top-left; fullscreen top-right; optional location/measure controls grouped separately. Avoid duplicate zoom or refresh. Legend and count in a flat compact footer or collapsible panel; attribution always visible and unobscured. Timeline inside the map workspace in history mode, no overlay over attribution. Layout may vary by content, not by theme.
At narrow widths (proposed <=600px map layout), stack toolbar and use disclosure for secondary filters, keep essential actions visible, registry as an internal overlay, Object Summary as non-modal bottom sheet within map. Compact/expanded/closed sheet with accessible buttons; drag optional, never required. Preserve map space, safe-area insets and attribution, scroll sheet content, no page-wide horizontal overflow. At 320px and 200% zoom controls remain reachable. No global .content/.content__card rules; parent controls embedded height; workspace flex/grid min-height:0, canvas resizes via adapter, fullscreen uses 100dvh with fallback and safe areas. Embedded map uses host-supplied height; avoid inline !important conflicts.

## 5. Component contract and roadmap
Status: E = existing schematic/specimen (not production acceptance); R = redesign/complete existing pattern; N = new proposal; P0 mandatory foundation, P1 next, P2 optional host capability.
| ID | Pattern | Status / priority | Acceptance behavior |
| --- | --- | --- | --- |
| M01 | Map Canvas / Workspace | E/R P0 | Responsive container, no shell overrides |
| M02 | Point Marker | E/R P0 | Stable anchor, focus/selection, text alternative |
| M03 | Directional Marker | E/R P1 | Host heading rotation, unknown fallback |
| M04 | Marker Label | E/R P0 | 12px minimum, collision policy, selected label |
| M05 | Cluster | E/R P0 | Count + accessible expand/registry equivalent; host clusters |
| M06 | Anchored Popup | R P0 | Click/keyboard opens, collision/flip, Escape, focus return; no hover-only actions |
| M07 | Rich Tooltip | R P0 | Hover/focus, Escape, no interactive content; touch opens summary |
| M08 | Map Controls | E/R P0 | Zoom +/- with limits, reset separate from refresh |
| M09 | Basemap / Layer Switcher | E/R P0 | Radio/select for basemap; independent checkbox layers |
| M10 | Legend | E/R P0 | Symbols/text/line styles match visible data |
| M11 | Map Summary | E/R P0 | Total/visible/selected counts with explicit meaning |
| M12 | Track / Route | E/R P0 | Actual solid/planned dashed; host-provided gaps; no inferred route |
| M13 | Waypoint | E/R P0 | Focus/select via list, time and data details |
| M14 | Start / End | E/R P0 | Distinct circle/square + text, single-point case |
| M15 | Zone / Geofence | E/R P1 | Outline + fill, visible legend; host geometry |
| M16 | Event Marker | E/R P1 | Symbol and severity text |
| M17 | Filter Panel | E/R P0 | Shared filters, apply/reset, counts, empty state |
| M18 | Object Registry | E/R P0 | Data Grid, search, selection sync, keyboard equivalent |
| M19 | Timeline | E/R P1 | Host timestamps, scrubbing, step, optional play/pause |
| M20 | Map States | E/R P0 | Loading/empty/error/offline/stale/partial; keep last data labeled |
| M21 | Fullscreen | E/R P0 | Same instance, state preserved, resize, exit/Escape/focus |
| M22 | Object Summary / Inspector | E/R P0 | Data Grid parameter/value, permissions host-owned |
| M23 | Mobile Bottom Sheet | E/R P0 | Compact/expanded/closed, accessible controls |
| M24 | History Period Dialog | N P0 | Shared Dialog + Date Range, timezone, validation, cancel/retry |
| M25 | Mode Switch | N P0 | Live/history explicit, keep prior viewport/selection on return |
| M26 | Object Search | N P0 | Combobox for valid IDs, free text search for registry |
| M27 | Fit All / Fit Selection | N P0 | Explicit scope; never clear route or fetch implicitly |
| M28 | Refresh / Freshness | N P0 | Host callback, last update, loading/error, no viewport reset |
| M29 | Scale / Coordinates | N P1 | Host-provided scale/format, copy action, attribution |
| M30 | Follow Selected | N P1 | Opt-in, pause when manual pan, visible active state |
| M31 | Map Context Menu | N P1 | Shared menu, keyboard and visible trigger |
| M32 | Layer Details / Opacity | N P1 | Optional slider for supported layers, named state |
| M33 | Playback Controls | N P1 | Host clock, play/pause, rate, seek, reduced motion |
| M34 | Measure Distance / Area | N P2 | Host computation, units, cancel/clear, keyboard alternative |
| M35 | Drawing / Editing Zones | N P2 | Host permissions, undo/cancel/confirm, validation |
| M36 | Export / Share View | N P2 | Host-approved data/permissions, no private data in URL by default |
Additional capabilities have schematic specimens or host contracts; actual geospatial operations and production integration are not approved. Reuse Core primitives; additions are map compositions, not new general component families.

## 6. Interaction contracts
One selected ID across marker/registry/summary. Pointer hover is preview only; click/tap/Enter selects; Escape dismisses topmost transient UI and returns focus. Popup anchored to object when space allows; flip/clamp/pan via adapter, fall back to inspector/sheet; do not hide selected object beneath popup or attribution. One main summary at a time; no duplicate conflicting details. Use native dialog for history selection, label it, trap focus, restore invoking focus, keep inputs on validation error. All fields and actions supplied by host; render text safely, allow only validated links; no raw HTML injection. History mode labels actual vs planned, period and timezone; return to live explicitly, retain last successful data on failure when appropriate; stale response must not replace newer selection. Empty history is not network error. Distinguish fit, reset, refresh, clear track, and follow. Preserve view/layers/filter/selection/basemap in fullscreen; do not reinitialize engine; adapter invalidates size. Each mounted map has isolated IDs/state/listeners and destroy cleanup.
Host interface proposal (not current JS API): get/setView, fitBounds, setBasemap, setLayerVisible, setSelection, resize, destroy; callbacks onSelect, onFilter, onHistoryRequest, onRefresh, onAction; optional onFollow/onMeasure/onEdit. Host provides data, errors, permissions, actual coordinates, routes, cluster algorithms, attribution/license, timezone and computations. Keep existing UMDSMap.fullscreen/objectSummary APIs compatible; adapter additions incremental, no forced engine.
 
## 7. Delivery and acceptance
P0: resolve existing Chromium strict pixel restore regression, then implement coherent workspace and reference parity: controls, layers, popup, marker/cluster, registry, summary, history dialog and track, touch/fullscreen/freshness. P1: heading, rich spatial workflows, timeline, follow, context menu, measurement display. P2: optional editing/measurement/export contracts only after scope review. Each increment updates catalog, docs, tokens, unit/browser checks and CHANGELOG.
Use offline fictional fixture in UMDS; separate optional Leaflet 1.9.4 + MarkerCluster 1.5.3 reference integration with local deterministic fixtures and no private data. Test Chromium/Firefox/WebKit, 320/360/375/390/428/600/768/1024/1280/1440/1920, desktop/mobile Light/Dark, 200% zoom, RU/EN long labels, keyboard and reduced motion; actual iOS/Android and screen readers manually. Capture actual screenshots at 1280/390 for normal, popup, selected, cluster, layer switcher, history, sheet, fullscreen, loading/error/stale. Verify font/icon delivery, clipping, attribution, contrast, focus and no global style leakage. Test two maps, cleanup, zero/out-of-range coordinates, zero speed/course, no data vs transport error, concurrent requests, one-point track, antimeridian/gaps as host fixtures. Keep existing exact pixel assertions and repeat gate; no tolerance or skip to claim acceptance. Core CI stays independent. No stable tag or consumer migration before reviewed evidence.

## Implementation status
One-commit candidate: in-canvas registry, tools, summary, dialog, mobile sheet, independent basemap and layer opacity, search, history validation, time steps/playback, schematic measure/zone edit and local demo view export. Follow is a state specimen, not moving real objects; measure uses fictional units. Real clustering, anchored geographic popup, provider integration, coordinate/scale conversion, permissions and production editing remain host work. No adjacent persistent panel. Strict layer pixel regression remains a gate; do not claim fixed before CI. Physical device and visual acceptance remain pending.

## Reference architecture reset — implementation direction
The catalog now uses a locally pinned Leaflet + MarkerCluster engine, with fictional geographic coordinates and one deterministic, opaque Canvas renderer for spatial basemap, routes, zones and measurement. Independent logical layer data replace shared SVG groups. HTML/Leaflet marker and cluster interaction, keyboard registry and anchored inspector remain separate from spatial paint. The engine owns projection and viewport; the reference fixture owns data; UI owns selection, panels, filters, history and actions. No remote tiles or real locations are represented. Consumer engine adapters remain independent. Exact browser pixel checks and Canvas buffer checks are mandatory. Full implementation acceptance remains pending CI and manual review. Area measurement, vertex editing, asynchronous production data and true export/share are not yet accepted; zone resize and JSON view export are reference-only specimens.

## Current conformance evidence
See [M01–M36 conformance audit](MAP_CONFORMANCE_AUDIT.md) for current reference implementation status, findings and next delivery sequence. The original roadmap status column above is historical planning terminology, not current acceptance. Baseline main CI is green; manual acceptance and remaining normative behavior are open.

## Workspace & Lifecycle candidate
The optional reference composition exposes UMDSMapWorkspace.mount(root, {fixture, engineFactory}) and idempotent destroy. Stable local part roles replace global IDs; default IDs are unique, and label/ARIA ID references are rewritten. Theme and catalog specimens stay outside the workspace. Compact layout follows the mounted container; fullscreen ownership is exclusive per document. Anchored placement tests reserved rectangles; fallback to inspector/sheet if no safe anchored position. Selected labels have priority. Acceptance pending expanded CI and manual review; host transport and full integration contract remain open.

Embedded workspace sizing must be host-owned and independently configurable in both axes; 100% parent fill, explicit CSS height, responsive lengths and runtime resize are supported by the reference contract. Fullscreen temporarily overrides embedded dimensions; no remount, implicit fit/reset or layer changes. Short-container layout adapts to actual dimensions. Default canvas basis is not a hard minimum. Acceptance pending resize QA.

## Workspace visual refinement (candidate; 30 November 2026)
User feedback takes precedence over earlier toolbar sketches: all map controls are internal; a single top-right hamburger immediately left of fullscreen opens layers/basemap, registry, tools, history and live actions. Fullscreen is the rightmost icon button; the hamburger and fullscreen share a horizontal group. The hamburger menu opens below the group inside the canvas; zoom and reset remain top-left. No vertical or rotated text; labels use horizontal text with wrapping at word boundaries or ellipsis when constrained. Popup actions fill their row (equal desktop columns, full-width stacked on narrow layouts). Interactive DOM markers, clusters and controls receive temporary hover scale without changing baseline geometry, layout or Leaflet anchors. Keyboard focus remains visible. Timeline appears only after an explicit valid multi-point history route selection and while that route layer is visible; live, cancel, empty and single-position cases do not expose playback. The reference renderer remains unchanged. Canvas spatial-feature hover, exact marker/cluster/waypoint/route appearance and dimensions, visual screenshots/reference comparison, touch/AT and physical-device approval remain separate manual acceptance work; no new permanent spatial geometry is prescribed. Data & State Contracts follows visual acceptance. The catalog host sizing form and state specimens are host-integration examples, not runtime map controls.
