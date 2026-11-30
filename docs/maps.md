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

## Reusable reference workspace (v1.2 RC)
Load the same assets and workspace markup as maps/index.html, then mount a connected .umds-map root with the documented part IDs (or data-map-part plus IDs). The composition no longer owns the page theme, fixture selection, global state selector or specimens. The reference catalog bootstrap is separate.

```js
const instance = UMDSMapWorkspace.mount(root, {
  fixture: UMDSMapFixture,
  engineFactory: UMDSMapReference.create
});
instance.resize();            // after host layout changes
instance.setState("stale");   // reference specimen, not transport
instance.getSelection();      // selected ID or null
instance.destroy();           // idempotent
```

- mount requires the complete reference workspace markup and fixture shape; engineFactory must implement the reference engine contract. It is not yet a production data/provider API. Do not mount twice without destroy.
- Each instance gets a unique ID namespace and local part lookup. ARIA references and labels are rewritten. The catalog primary retains legacy IDs for regression compatibility only. Use classes/data-map-part in new integrations. The returned part(name) provides local element access while mounted.
- Destroy disconnects workspace and engine observers, cancels playback and pending export URLs, removes registered handlers, releases fullscreen ownership, closes dialogs and restores the namespaced initial markup. It leaves the host root mounted in the DOM. Mount again on that root for a fresh instance. An engineFactory which throws before returning must clean its own partial allocation.
- The host owns theme and embedded height. Set --umds-map-embedded-min-height on the root for a different reference height. Compact layout is based on actual root width and short expanded height; the desktop page width is not used as a proxy.
- Fullscreen is exclusive within one document. The viewport fallback keeps the same mounted instance, restores inert and body overflow, and supports Escape. Native mode remains available via the engine-neutral fullscreen helper; the reference composition uses viewport fullscreen.
- Popup placement tries right/left/bottom/top against anchor exclusion and reserved controls/scale/attribution. When no anchored position fits, use an internal inspector or narrow sheet. Inspector/sheet can cover part of the map; real-device collision and attribution review remains required.
- The reference still uses local fictional data; asynchronous data, provider contracts, advanced map tools and production integration are subsequent increments. See MAP_CONFORMANCE_AUDIT.md.

## Adjustable embedded workspace
The host controls the outer width and height independently with `--umds-map-embedded-width` (default 100%) and `--umds-map-embedded-height` (default auto). For a definite-height parent, set both to 100%; for fixed or responsive dimensions use CSS lengths, percentages, clamp(), or a host layout. The legacy `--umds-map-embedded-min-height` token retains 32rem as the natural canvas basis for auto-height flow, not a hard minimum that overrides the host's definite height.

```css
.map-host { width: 100%; height: 480px; }
.map-host > .umds-map {
  --umds-map-embedded-width: 100%;
  --umds-map-embedded-height: 100%;
}
```

```js
instance.setSize({ width: "75%", height: 480 });
instance.setSize({ height: "clamp(320px, 60vh, 720px)" });
instance.setSize({ width: null, height: null }); // restore cascade defaults
```

Numeric values are positive CSS pixels, CSS strings are validated against the axis property, null removes the local override, omitted fields remain unchanged. Both supplied values are validated before applying either. ResizeObserver recalculates engine size, canvas backing store and responsive layout on host resize; the same mounted map, viewport, selection and layer state remain. Fullscreen uses the viewport and returns to configured embedded sizes. Controls and overlays remain inside the workspace. Tiny or zero-sized hosts are not guaranteed to fit every control: the catalog offers 280–1200px for manual height testing, not a universal hard minimum. Catalog controls are outside the map and are not required in host integrations. CI and device review pending.

## Data lifecycle foundation
See [Map Data & State Contracts](MAP_DATA_STATE_CONTRACTS.md) for the engine-neutral async controller and deterministic local provider. Workspace integration is pending.

Provider workspace candidate: `UMDSMapWorkspace.mount(root,{fixture,provider,initialSnapshot,now,staleAfterMs})` with `refresh(options)`, `retry(options)`, `getDataState()`, `recheckFreshness()` and existing destroy. See MAP_DATA_STATE_CONTRACTS.md. Dynamic object reconciliation uses stable IDs; no implicit fit. History, zones and basemap are separate fixture layers and are not replaced by the object provider. Existing catalog visual state specimens remain independent.

## Object collection and registry
Filters apply immediately (status, host category, text across title/ID/category) and combine by AND. Reset changes only object filters; basemap/layers/view remain unchanged. `getObjectCounts()` returns total, matching and rendered (IDs assigned to the engine, including clustered objects; not individual on-screen icons). `resetObjectFilters()` clears only the object filters. Registry uses the canonical Data Grid, selected row via aria-current, and distinguishes no matches from no available objects. Categories are derived from currently available data; an active unavailable category remains selectable until reset. Internal legend reflects route/zone toggles and matching status counts. CI/manual review pending.

## Track and waypoint contract candidate
See [Track & Waypoint Contracts](MAP_TRACK_CONTRACTS.md). Actual samples are chronological and timezone-aware, explicit breaks and dateline jumps split paths, planned-only rendering is supported. Reference Web Mercator skips out-of-projection route points, not silently clamping. Native chronological selector inside layer panel supports single point and timeline selection. No geometry changes; async history provider and fit policy remain open.

## Async history candidate
Mount accepts historyProvider.load({objectId,from,to,signal,requestId}), returning chronological actual points within the inclusive UTC interval. The local fixture provider is asynchronous. A modal pending request disables duplicate submission and date inputs, cancellation/destroy aborts, errors preserve the displayed route and allow retry. Empty success is explicit history with no timeline; existing successful history fit/live view restoration retained. Optional canObjectAction(action,object) and onObjectAction({action,object,root}) callbacks keep permissions/actions host-owned; absent details callback hides Details. Callback is synchronous; host owns navigation and error handling. Shared Date Range integration and general permission review remain pending. No production transport.

UTC form boundary: native datetime-local values may omit seconds; normalize to explicit seconds and Z before strict track validation. Escape/cancel abort immediately; stale close events must not cancel a reopened dialog.
