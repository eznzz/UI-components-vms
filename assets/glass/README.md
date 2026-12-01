# Static Glass artwork

Static Glass uses a single fixed aria-hidden raster layer without live CSS filter, backdrop sampling, Canvas, element opacity or animation. Four original owner-supplied 1920×1080 WebP files remain unchanged; four offline derivatives (`*-soft.webp`, 640×360) are Gaussian-softened at radius 16 on the original 1920×1080 raster, then Lanczos-resized and encoded as WebP quality 70. This compact derivative resolution is a candidate choice for intentionally soft wallpapers, subject to ultrawide visual acceptance. Use `scripts/prepare_glass_wallpapers.py` to regenerate offline with Pillow. Keep sharp originals for selector preview only. Shell and content card/KPI surfaces use 94% semantic background alpha, while interactive floating panels/dialogs, controls, tables, chart plots, selected and active surfaces are opaque. Preserve native status badge styles. No live backdrop blur; prior 12px backdrop policy and runtime 16px filter are superseded. Reduced transparency and unsupported color-mix fall back to Solid; a semantic gradient covers missing artwork. CI checks actual asset hashes, decoded image dimensions, no live filters, alpha, account isolation and theme switching. Performance and visual acceptance remain pending.

| Derivative | Bytes | Git blob SHA |
|---|---:|---|
| `midnight-depth-light-soft.webp` | 2752 | `a666383669039b7f27519b72c5548372c3a5b9ea` |
| `midnight-depth-dark-soft.webp` | 3034 | `74a9532c6b778bcdb25e1ac246e541e107d1bb00` |
| `prism-glass-light-soft.webp` | 3466 | `3b73a08a07a7e2a9db2bf997632a7e716637547b` |
| `prism-glass-dark-soft.webp` | 4690 | `c08986e26d027b50abeb5376cef2367228c60928` |

Pillow 12.3.0 produced these files. Total 13,942 bytes. Original WebP files remain in this directory; never replace the originals with softened copies.
