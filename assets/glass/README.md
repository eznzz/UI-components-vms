# Unified Liquid Glass artwork

The canonical wallpaper collections are Midnight Depth and Aurora Flow, each with Light and Dark variants. All four assets are self-contained vector SVGs authored on a 3840×2160 (4K) canvas, so they remain crisp at ultrawide and high-DPI sizes without shipping large raster payloads.

Liquid Glass is rendered with a single fixed wallpaper layer, translucent surface fills, directional gradients and inset edge highlights. There is no live backdrop-filter, runtime filter probing, per-frame blur, Canvas sampling or external image dependency. Browsers without color-mix support, and users who request reduced transparency, receive the opaque Solid fallback without loading wallpaper assets.
