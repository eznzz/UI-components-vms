# UMDS Map — Visual Roadmap

Approved scope: visual manifest and interactive specimens only. No GIS module, engine, transport, data lifecycle, clustering algorithms, route generation or business logic. Core is unchanged. All stages require explicit visual review before the next stage; no geometry is approved by default.

| Stage | Deliverable | Component scope |
|---|---|---|
| 0 | Reset and visual catalog foundation | Existing Core shell and tokens, independent theme and schematic preview |
| 1 | Spatial Design | M02–05, M12–16: point, directional, label, cluster, actual/planned line, waypoint, endpoints, zone, event; manual approval of size/shape/states |
| 2 | Workspace & Controls | M01, M08–11, M21, M25, M27, M29, M31–32: adjustable workspace, zoom/reset, top-right hamburger and fullscreen, layers, legend, summary, mode, fit, scale/coordinates, context menu, opacity |
| 3 | Object UI | M06–07, M17–18, M22–23, M26: popup, tooltip, filters, registry, inspector, bottom sheet, ID combobox |
| 4 | History & States | M19–20, M24, M28, M30, M33: timeline, loading/empty/error/offline/stale/partial, period dialog, freshness, follow, playback; local visual state toggles only |
| 5 | Tool specimens | M34–36: measure, zone edit, export UI; no calculation, geometry editing engine or export backend |
| 6 | Visual Manifest & Acceptance | Approved token values, component/state matrix, patterns, markup, screenshots, browser/manual/keyboard/theme/device review |

Every component must record shape, dimensions, typography, color/tokens, iconography, default/hover/selected/active/focus/disabled and applicable status states, Light/Dark and independent basemap, responsive layout and usage. Distinguish proposed from approved. Use native accessible controls, Core Data Grid, Date Range, Dialog and menus. All map-specific UI lives within the canvas/workspace; horizontal text; hamburger immediately left of fullscreen at top right; full-row popup actions; timeline only for selected route. Spatial hover scales are manually approved; no change to physical geometry before review. Width and height independently configurable. Host owns actual map, attribution, data, permissions, routing, projection, filtering, search, fit, playback and actions. Examples use fictional non-geographic coordinates and local presentation state only.

Old implementation is superseded, not a release baseline. Git archive: https://github.com/eznzz/UMDS-kit/tree/fd75ef3d20eaa93ef1e64c92ec7067872a8355bb. PRs #12/#14/#16/#17 are superseded; #13 and #15 are historical merges. No production migration or release until approval.
