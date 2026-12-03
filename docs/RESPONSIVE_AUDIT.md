# Responsive audit — v1.1 RC candidate

## PR #56 — native browser zoom acceptance protocol (pending)

Use installed desktop Chrome/Chromium, Firefox and Safari where available; record actual browser version, OS, display resolution, device pixel ratio, window size, theme and exact candidate revision. Playwright WebKit is not desktop Safari. Serve the exact candidate locally, not production Pages. Use the browser's own page zoom menu, not CSS zoom, device emulation, pinch zoom or viewport resizing. Reset to 100% before each sequence.

Target levels: 80, 90, 100, 110, 125, 133, 150, 175, 200 percent. Record actual supported browser menu levels; mark unavailable levels N/A rather than substituting simulated zoom. Include desktop windows at 1440 and 2560 physical pixels where available, and a narrow desktop window to exercise mobile reflow. Check Dashboard and Components, Light/Dark, Solid/Liquid, and standard typography; repeat boundary cases with large typography.

For each case record actual zoom, innerWidth/innerHeight, devicePixelRatio, document scrollWidth/clientWidth, screenshots and PASS/FAIL/N/A. Inspect source-ordered Skyline tiles for overlap, clipped content and excess trailing height; check rail/profile, header/footer, chart labels and local table scrolling. Open Side Sheet, exercise keyboard focus, validation, Switch, dirty discard and close; verify modal bounds and internal scrolling. Check 100% restoration and reflow after zoom changes. No horizontal document overflow beyond 1 CSS px; intentional local scroll regions allowed. Do not waive inaccessible controls or overlapping tiles.

Status: protocol only, no native zoom observations collected. Existing effective-viewport CI is complementary evidence, not native zoom certification. Manual screenshot review and comparative Liquid Glass performance remain separate gates.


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
Liquid Glass uses one fixed aria-hidden wallpaper layer backed by four self-contained 3840×2160 SVG assets: Midnight Depth and Aurora Flow in Light/Dark variants. The artwork is vector-based, has no external dependencies, and scales cleanly to ultrawide/high-DPI viewports without large raster downloads. Surface translucency is composited from theme-aware color-mix fills, directional gradients and inset edge highlights; no live backdrop-filter, backdrop sampling, Canvas, element opacity or blur animation. Sidebar, catalog TOC, content, footer, informational cards, notifications and profile menus use separate rounded surfaces with explicit layout gaps. Nested KPI and information surfaces retain the canonical 32% neutral tint, transparent chart wrappers and semantic table boundaries. Unsupported color-mix or reduced transparency uses opaque Solid surfaces and does not load the wallpaper. Performance acceptance must verify scrolling, paint and memory on desktop and mobile.


### Chart density and width contract
Charts use the shared renderer and actual measured plot dimensions. Default Auto uses Compact for up to six values/categories and Full for more than six (except intrinsically compact Donut and Sparkline). Compact occupies one grid track, card max 40rem, plot width min(available, 40rem, count × 6rem + 4rem); Donut plot max 20rem. Full spans the available workspace, plot width 100%, with fixed/max height 14rem (224px). Explicit data-chart-width="full" or "compact" on a plot overrides Auto for Cartesian charts; Dashboard and catalog Area demonstrate Full. Sparkline remains max 20rem wide and 4rem high. Do not cap the accompanying Data Grid to the plot width: preserve the full card frame and text equivalent. Resize redraws measured SVG coordinates; thin axis labels where necessary, do not magnify fixed viewBox geometry. These thresholds are candidate decisions subject to visual acceptance at 320–3840 CSS px.


### Inherited Glass, Select and KPI contract
Optical Glass material applies to Sidebar, shell headers, footer, informational cards, notification triggers and floating Notification Center, profile, menus and dialogs. Top-level rail uses 76% tint, information cards/footer/desktop bell 78%, floating overlays 90% with rim and temporary overlay shadow. Nested neutral surfaces inherit 32% surface tint, inputs 65%, disabled inputs 80%; chart wrappers and notification feed backgrounds are transparent to avoid redundant stacking. Preserve text opacity, semantic primary/status/selection/error/focus colors and explicit Solid islands. Native Select option lists remain opaque for platform legibility; no live filters. Reduced-transparency fallback remains opaque. Optical parameters are provisional until rendered contrast and visual acceptance.

Use `select.umds-select` and shared `components/select.css` for every native Select, including form and Data Grid filters, density, error and disabled specimens. Shared 40px Desktop / 44px mobile/coarse minimum height, 12px start and 40px end padding, 16px theme-aware chevron, visible focus/error/disabled and forced-colors native fallback. Native value/change events and platform option list retained. Dashboard short filter fields capped at 16rem and wrap; mobile can fill available width. Dashboard KPI group is uniform text-only (four cards, equal row heights); Sparkline is a separate catalog specimen, not selectively added to Dashboard KPIs.


## Final audit update
Verify Foundation groups 24px apart, compact swatches, all three palettes then semantic colors then Spacing / Radius, no horizontal overflow; shared Notification Center counter Primary/on-primary on both bell placements. Standalone Combobox is retired, ARIA combobox remains for applicable retained controls. Review exact revision across browsers, widths, native zoom and devices; prior failures and canceled runs are not sign-off. See [final readiness](FINAL_READINESS.md).
