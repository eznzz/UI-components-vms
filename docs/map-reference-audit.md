# WordPress VMS map reference audit — 2026-11-30

Static source review of user-provided vms-map.css v5.6 (1210 lines), vms-map.js v10.2 (1704 lines), vms-map-functions.php v6.1 (1014 lines). No live WordPress instance, full legacy manifest, screenshots, detail-links module or actual API responses supplied. This is a source-level audit, not visual/runtime acceptance. Do not copy reference source or private endpoints/data into UMDS.

| Source / location | Observation | UMDS decision |
| --- | --- | --- |
| CSS 18–76, 82–207 | Popup 11px, phone badge 9px, 24px close, custom shadow | Shared panel title 17, compact data 13, badge 12, standard control/touch, shared overlay elevation |
| CSS 213–324 | Cluster, Fleet legend and info panel use old color/geometry | Spatial cluster tokens; summary/legend flat; Data Grid and shared buttons |
| CSS 329–414 | Route styling and attribution 10px, raw colors/shadow | 3/6 route casing, shape endpoints, caption 12, visible provider attribution |
| CSS 425–520, 728–1127 | Zoom scaled on mobile, independent date/modal/button styling | 44 touch, shared Date Range/Dialog/Button/Alert |
| CSS 558–677, 1128–1210 | Global Leaflet/pane rules, labels and shadow, global shell flex and conflicting height constraints | Scope adapter to map root, stable anchors/collision, parent-owned layout and resize |
| JS 147–201; PHP 917–975 | Four provider presets; Leaflet 1.9.4 + MarkerCluster 1.5.3 enqueued | Basemap selection contract; provider catalog in host, no bundled live tiles. Runtime switcher not established by presets alone |
| JS 319–340, 1030–1250 | Dot/name markers, clustering, desktop hover and mobile click popup, fleet count | Marker/label/cluster/legend, explicit click/keyboard selection, hover preview |
| JS 505–625, 668–750 | Popup fields, optional link module, history action and date dialog | Generic host fields/actions, accessible popup, shared dialog; preserve permissions |
| JS 753–887 | Historical route, per-point time/speed/course/quality/state, endpoints, reset | Track and waypoint patterns; distinct fit/reset/clear/refresh, explicit mode |
| JS 933–990, 1319–1375, 1597–1704 | ResizeObserver/invalidateSize, multiple map classes and lazy manager | Adapter lifecycle and multi-instance isolation |
| PHP 521–790 | Three shortcode modes (fleet, fleet+history, single object) | Embedded detail, workspace, history patterns; no PHP in kit |
| PHP 108–381, 795–850; JS 342–503 | Caching and API transport in consumer | Host owns transport, errors, timestamps, access and freshness |

## Risks for later consumer integration (not fixed here)
- Laden/ballast/unknown are business categories, not health severity. Blue/red legacy mapping must remain host-owned; don't turn ballast into critical. Phone online/offline is independent.
- Current point parser returns 0 for invalid input; route drawing excludes either zero coordinate. Coordinate validation must distinguish zero from invalid and enforce bounds; speed/course zero must remain meaningful. The current-position payload shown in PHP lacks heading/course; history has course. Do not invent live heading.
- Some popup/tooltip fields are concatenated into HTML, whereas only selected strings are escaped. Use text nodes or validated safe links; review detail-links trust contract separately.
- Custom modal adds document Escape listener and removes it on Escape only in shown code; no demonstrated focus trap/restoration. Use shared dialog, clean up all paths, handle pending requests safely.
- Reset control is a view/route reset, not refresh. History drawing removes fleet markers and reset restores them; make transition and state explicit. A route with no usable points can leave route-active state; validate host result before switching. Distinguish no data from transport failure and stale cached data.
- Leaflet attributionControl is disabled in map creation, and custom copyright is added. Provider attribution requirements must be reviewed; host branding is not a substitute.
- REST permission callback is unconditional and AJAX access needs separate authorization review; transport defaults include insecure settings. No live service contacted; security and privacy review belongs to WordPress owner, not visual kit.
- Existing mobile rules, native date controls, theme styling, actual basemap contrast and layer collisions require real browser/device visual verification.
