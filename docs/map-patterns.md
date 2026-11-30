# Universal Monitoring Design System Kit — map layout patterns

- Full Workspace Map: toolbar, map, legend and optional timeline within the application shell.
- Map + Object Registry: native Data Grid and map share one selected identifier; show selection in both views. Registry opens as an overlay inside the map at all widths; never use adjacent columns or shrink the canvas. On narrow widths use a bottom sheet.
- Object Detail Map: embed a compact map and a Data Grid.
- Historical Track Map: period selection, actual/planned lines, waypoints, start/end and timeline. Host supplies times and history.
- Fullscreen: keep the same map instance; preserve selected object, layer, filter and viewport; provide exit control and Escape, resize adapter, restore focus.
- Object Summary: a non-modal panel in map bounds, compact bottom sheet on mobile. Host supplies labels, parameters and permitted actions. Use existing Data Grid and Button primitives.
- Attribution remains visible in normal and expanded modes. No host attribution may be hidden by design-system styles.

Catalog has an interactive full workspace with internal overlays; layout sketches remain illustrative. Desktop anchored popups, rich tooltips and real engine behavior are integration responsibilities until tested.

Target workspace, history mode, responsive sheet and additional map compositions: [Map Design Manifest](MAP_DESIGN_MANIFEST.md). Current sketches remain schematic until implemented and reviewed.

Visual refinement: use the top-right hamburger immediately left of fullscreen for internal controls; zoom and reset top-left; history timeline only for the explicitly selected visible route. Horizontal text and full-row summary actions; spatial geometry remains subject to manual approval. See manifest for details.
