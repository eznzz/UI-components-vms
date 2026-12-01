# Responsive audit — v1.1 RC candidate

Baseline: PR #45, 18df1032a24df00f8d8e335a60efd468e9889a08. CI 46677698672 static pass, browser 148/162 pass; 11 old rail width assertions, one transient rail geometry failure, two WebKit pseudo-element filter assertions failed. None are waived. This revision addresses the causes, not a confirmed pass.

## Component inventory (31 catalog sections)
| Family | Catalog sections | Responsive contract / source review |
|---|---|---|
| Foundations | foundations, typography | bounded specimen tracks; semantic typography independent of viewport |
| Form controls | buttons, inputs, selects, checkboxes, essentials | native geometry and wrapping; bounded field width; Switch & Radio |
| Structured data | data-table | local scroll, full frame, density, semantic columns |
| Navigation | tabs, breadcrumbs, pagination | wrapping or local scroll, no clipping |
| Overlays | modal, toast, dropdown-menu, notification-center, context-menu | bounded width, focus and viewport placement; verify each actual open state |
| Charts | charts | measured viewBox, fixed plot height, data-aware Compact/Full width |
| Text/state | textarea, chips, progress | bounded measure, flexible groups, token geometry |
| Choice controls | autocomplete, combobox, multiselect | bounded input and popup, local scroll, wrapping selections |
| Structural | accordion, stepper, tree-view | bounded specimen measure, wrapping, keyboard behavior |
| Files | file-upload, file-preview | local list wrap, preview cap and managed overflow |
| System | error-page | bounded message/controls, readable measure |
| Patterns and guidance | patterns, guidelines | dense specimens full track; readable text |

All 31 section containers included in geometry tests. Source review is not manual verification of every variant or interactive state.

## Test matrix
- Dashboard and catalog: CSS widths 320, 390, 768, 1024, 1280 (Dashboard), 1440, 1920, 2560, 3440, 3840.
- Three typography preferences and Light/Dark at 320, 1440, 3840; all catalog sections checked for viewport overflow.
- Six Solid/Glass appearances at 390, 1440, 3440 screenshots, dashboard and popup; wide screenshots use viewport capture rather than giant full-page raster.
- Existing native semantics, event states, account isolation, keyboard interaction, dot-only novelty, Data Grid, wallpaper decoding, surface alpha and Static Glass no-live-filter tests preserved.
- Check responsive rail bounds, collapsed width, sticky top-right bell, popup viewport bounds, measured chart geometry, and actual softened raster decoding, absence of live filters and opaque floating surfaces.

## Outstanding acceptance
CI must actually execute successfully. Inspect every component's individual variants, open states, long RU/EN text, browser zoom/reflow, coarse pointer, iOS Safari/Android Chrome on devices, screenshot artifacts, contrast and rendering performance. Verify Glass at ultrawide dimensions and tune workspace ceiling/track spans as needed. Classic remains compatibility, not a redesigned product. No stable release or consumer synchronization.


### Static Glass revision
Static Glass uses a single fixed aria-hidden raster layer without live CSS filter, backdrop sampling, Canvas, element opacity or animation. Four original owner-supplied 1920×1080 WebP files remain unchanged; four offline derivatives (`*-soft.webp`, 640×360) are Gaussian-softened at radius 16 on the original 1920×1080 raster, then Lanczos-resized and encoded as WebP quality 70. This compact derivative resolution is a candidate choice for intentionally soft wallpapers, subject to ultrawide visual acceptance. Use `scripts/prepare_glass_wallpapers.py` to regenerate offline with Pillow. Keep sharp originals for selector preview only. Optical Glass is a static, Liquid Glass-inspired material, not native optical refraction. Sidebar/TOC use 76% semantic background alpha, primary information cards and shell headers 78%, nested KPI surfaces 32% over their parent; nested chart wrappers are transparent. A 25% canvas wash over the prepared wallpaper and a contrast-adjusted muted foreground (65% muted + 35% text) support readability. Directional surface gradients and theme-specific inset edge highlights create a visible glass boundary without changing geometry, live filters or elevation. This is a Glass-only exception to Flat UI; Solid and reduced-transparency fallback have no optical gradient/rim. Optical Glass material applies to Sidebar, shell headers, footer, informational cards, notification triggers and floating Notification Center, profile, menus and dialogs. Top-level rail uses 76% tint, information cards/footer/desktop bell 78%, floating overlays 90% with rim and temporary overlay shadow. Nested neutral surfaces inherit 32% surface tint, inputs 65%, disabled inputs 80%; chart wrappers and notification feed backgrounds are transparent to avoid redundant stacking. Preserve text opacity, semantic primary/status/selection/error/focus colors and explicit Solid islands. Native Select option lists remain opaque for platform legibility; no live filters. Reduced-transparency fallback remains opaque. Optical parameters are provisional until rendered contrast and visual acceptance. Preserve native status badge styles. No live backdrop blur; prior 12px backdrop policy and runtime 16px filter are superseded. Reduced transparency and unsupported color-mix fall back to Solid; a semantic gradient covers missing artwork. CI checks actual asset hashes, decoded image dimensions, no live filters, alpha, account isolation and theme switching. Performance and visual acceptance remain pending.


### Chart density and width contract
Charts use the shared renderer and actual measured plot dimensions. Default Auto uses Compact for up to six values/categories and Full for more than six (except intrinsically compact Donut and Sparkline). Compact occupies one grid track, card max 40rem, plot width min(available, 40rem, count × 6rem + 4rem); Donut plot max 20rem. Full spans the available workspace, plot width 100%, with fixed/max height 14rem (224px). Explicit data-chart-width="full" or "compact" on a plot overrides Auto for Cartesian charts; Dashboard and catalog Area demonstrate Full. Sparkline remains max 20rem wide and 4rem high. Do not cap the accompanying Data Grid to the plot width: preserve the full card frame and text equivalent. Resize redraws measured SVG coordinates; thin axis labels where necessary, do not magnify fixed viewBox geometry. These thresholds are candidate decisions subject to visual acceptance at 320–3840 CSS px.


### Inherited Glass, Select and KPI contract
Optical Glass material applies to Sidebar, shell headers, footer, informational cards, notification triggers and floating Notification Center, profile, menus and dialogs. Top-level rail uses 76% tint, information cards/footer/desktop bell 78%, floating overlays 90% with rim and temporary overlay shadow. Nested neutral surfaces inherit 32% surface tint, inputs 65%, disabled inputs 80%; chart wrappers and notification feed backgrounds are transparent to avoid redundant stacking. Preserve text opacity, semantic primary/status/selection/error/focus colors and explicit Solid islands. Native Select option lists remain opaque for platform legibility; no live filters. Reduced-transparency fallback remains opaque. Optical parameters are provisional until rendered contrast and visual acceptance.

Use `select.umds-select` and shared `components/select.css` for every native Select, including form and Data Grid filters, density, error and disabled specimens. Shared 40px Desktop / 44px mobile/coarse minimum height, 12px start and 40px end padding, 16px theme-aware chevron, visible focus/error/disabled and forced-colors native fallback. Native value/change events and platform option list retained. Dashboard short filter fields capped at 16rem and wrap; mobile can fill available width. Dashboard KPI group is uniform text-only (four cards, equal row heights); Sparkline is a separate catalog specimen, not selectively added to Dashboard KPIs.
