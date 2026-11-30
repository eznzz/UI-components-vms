# Universal Monitoring Design System Kit — Map Visualization

Map Visualization is an engine-neutral UI family. Import tokens/tokens.css, tokens/map-tokens.css, canonical catalog/base controls and Data Grid styles, components/patterns.css, components/map.css, then components/map.js. The autonomous [catalog](../maps/index.html) uses fictional normalized positions, SVG schematic geography and no network calls. It is not a map engine. Host applications supply geographic coordinates, actual basemap, attribution, objects, filters, clustering, routes, permissions and business actions.

## Component matrix

| Component or pattern | Reference |
| --- | --- |
| Map Canvas | .umds-map / .umds-map-canvas |
| Map Marker | Native button with shape, name, status and 44px hit target |
| Directional Marker | Directional shape specimen; host supplies heading; rotation behavior pending |
| Marker Label | Caption, surface, optional at small widths |
| Marker Cluster | Count specimen; clustering algorithm is host-owned |
| Map Popup | Summary overlay; anchored placement is adapter responsibility |
| Map Tooltip | Native title specimen; rich tooltip pattern follows existing tooltip component |
| Map Controls | Zoom, reset, fullscreen; schematic zoom only |
| Layer Switcher | Independent basemap select and route/zone visibility |
| Map Legend | Text plus symbol and line semantics |
| Map Summary | Visible object count |
| Route / Track | Solid actual, dashed planned; no interpolation or routing |
| Waypoint | Bordered dot |
| Start / End Marker | Circle and square |
| Geofence / Zone | Dashed outline, translucent fill |
| Event Marker | Symbol and status |
| Map Filter Panel | Native select; reuse standard controls for larger forms |
| Map Object Panel | Object Summary using Data Grid |
| Map Timeline | Native range and formatted time; no playback engine |
| Map State | Ready, Loading, Empty, Error, Offline specimens |
| Fullscreen Map Mode | Native Fullscreen API with viewport fallback |
| Map Object Summary | Host fields and callback actions |
| Map Bottom Sheet | Responsive non-modal summary within map |

## Reusable behavior

UMDSMap.fullscreen(container,button,{labels,onResize,native}) returns enter(), exit(), expanded and destroy(). The same container stays mounted, retaining selection, layer, filter and viewport state. native=false forces fallback for testing. Escape exits, the entry focus is restored, background siblings are inert and body scrolling is locked. Host engine should invalidate its size through onResize. Keep all map controls and popups inside the expanded container. Native fullscreen availability depends on browser permissions and platform.

UMDSMap.objectSummary(panel,{onAction,onClose}) expects [data-title], tbody, [data-close], [data-actions]. show({title,fields:[{label,value}],actions:[{id,label}]},source) safely inserts text; hide() restores source focus; destroy() detaches listeners. No server actions. Status normalizeStatus() allows default/success/warning/critical/unknown/offline; this is a visual role, not a domain status. validCoordinate(lat,lon) accepts finite numeric coordinates including zero; no projection or geodesy.

Interface theme and basemap are independent. The schematic offers light/dark/gray. Satellite and other real basemaps are host-provided, subject to attribution and license terms. Do not infer danger from sector-specific categories. Use text, shape or icon in addition to color. Map keyboard access must have an equivalent object registry and text data; never require pointer-only interaction.

The map catalog uses the same site-header, layout, toc, page, section, panel and typography classes as Components. Inter 400/500/600/700 and Font Awesome Free 6.5.2 use the same CDN references as the dashboard; offline schematic data and library code remain local, with system-font fallback. All interface controls follow shared roles; only spatial geometry and schematic basemap colors remain map-specific. Object Summary uses the canonical Data Grid with Parameter/Value columns, not a separate table family.

## Proposed map redesign
See [Map Design Manifest v1.2](MAP_DESIGN_MANIFEST.md) and [WordPress reference audit](map-reference-audit.md). The existing matrix above describes the current v1.1 schematic; the expanded manifest is a proposed target, not a claim of implementation. Existing APIs and strict QA remain in force.

## v1.2 candidate workspace
Registry, tools, object summary and native history dialog are descendants of the map; no adjacent panel. Fullscreen retains the mounted workspace. Search, layer opacity, date validation, playback, fictional measurement/zone editing and JSON view export are demo-only. Real provider and geographic operations remain host responsibilities. See manifest implementation status.

## Local Leaflet reference catalog
The reference catalog uses locally pinned Leaflet 1.9.4 and MarkerCluster 1.5.3, with a fictional geographic-coordinate fixture and an opaque Canvas full-frame renderer. This is an optional catalog implementation, not a requirement for host integrations. No remote tile service. The host remains responsible for real basemap attribution, data, permissions, and calculations. See [QA](map-qa.md) for exact frame acceptance and [manifest](MAP_DESIGN_MANIFEST.md) for remaining work.
