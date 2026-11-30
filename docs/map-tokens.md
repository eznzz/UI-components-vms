# Universal Monitoring Design System Kit — map tokens

The optional tokens/map-tokens.css extends, not replaces, the 130 foundation tokens. Geometry at 16px reference root: map radius 8px; marker 16px / 3px border; selected reference 28px; directional 24px; clusters 32/40/48px; label radius 4px; controls 40px, touch 44px; summary maximum 320px; routes 3px with 6px casing; waypoints radius 4px; zone fill opacity .12. The initial catalog uses medium cluster and selected outline; other cluster sizes are available as token values.

Map surface/status/route colors resolve inside .umds-map, so body.dark inheritance works. Basemap palette is separate: schematic light, dark, gray. Real tile colors are host/provider-owned. Map-only hard-coded palette and geometry are documented exceptions for spatial contrast, not new general UI colors. Test overlays against actual basemaps including satellite; color alone must never encode status.

UI spacing follows foundation tokens; marker/route geometry and schematic basemap colors are spatial exceptions. Map control icons use Font Awesome Free at the shared 16px icon size; 40px controls and 44px touch controls. Panel title uses 17/600/24, input 14/400/20, mobile input 16/400/24, data compact 13/400/18.

Proposed redesign dimensions, typography and spatial/semantic separation are specified in [Map Design Manifest](MAP_DESIGN_MANIFEST.md). No runtime token values changed by the design proposal.

Workspace overlays use shared panel geometry and tokens; no adjacent registry column or new theme palette. Candidate overlay width 25rem clamped to canvas; narrow overlays are bottom sheets. Visual review pending.

Workspace sizing: `--umds-map-embedded-min-height:32rem` (512px at a 16px root) is the default minimum canvas height for embedded reference maps; the host may override it on the map root. Expanded fullscreen sizing is independent. This token is map-only and preserves the previous CSS fallback value.

Adjustable outer workspace: `--umds-map-embedded-width:100%` and `--umds-map-embedded-height:auto` are map-only sizing defaults. `--umds-map-embedded-min-height:32rem` is the natural canvas basis in auto-height flow; a definite-height host can shrink or grow it. These are geometry configuration, not fixed product dimensions. See [maps.md](maps.md) for sizing API and parent-height example.
