# Universal Monitoring Design System Kit — map layout patterns

- Full Workspace Map: toolbar, map, legend and optional timeline within the application shell.
- Map + Object Registry: native Data Table and map share one selected identifier; show selection in both views. At narrow widths stack rather than introduce horizontal page overflow.
- Object Detail Map: embed a compact map and a Key / Value Data Table.
- Historical Track Map: period selection, actual/planned lines, waypoints, start/end and timeline. Host supplies times and history.
- Fullscreen: keep the same map instance; preserve selected object, layer, filter and viewport; provide exit control and Escape, resize adapter, restore focus.
- Object Summary: a non-modal panel in map bounds, compact bottom sheet on mobile. Host supplies labels, parameters and permitted actions. Use existing Data Table and Button primitives.
- Attribution remains visible in normal and expanded modes. No host attribution may be hidden by design-system styles.

Catalog layout sketches are illustrative, not four complete independent application screens. Desktop anchored popups, rich tooltips and real engine behavior are integration responsibilities until tested.
