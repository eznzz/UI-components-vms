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
| Charts | charts | measured viewBox, fixed plot height, bounded width |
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
- Existing native semantics, event states, account isolation, keyboard interaction, dot-only novelty, Data Grid, wallpaper decoding, surface alpha and blur tests preserved.
- Check responsive rail bounds, collapsed width, sticky top-right bell, popup viewport bounds, measured chart geometry, and actual DOM wallpaper filter.

## Outstanding acceptance
CI must actually execute successfully. Inspect every component's individual variants, open states, long RU/EN text, browser zoom/reflow, coarse pointer, iOS Safari/Android Chrome on devices, screenshot artifacts, contrast and rendering performance. Verify Glass at ultrawide dimensions and tune workspace ceiling/track spans as needed. Classic remains compatibility, not a redesigned product. No stable release or consumer synchronization.
