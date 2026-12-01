# Foundations — Universal Monitoring Design System Kit v1.1 RC

> Responsive candidate: the current normative geometry, desktop Notification Center placement, floating surface rules and acceptance matrix are defined in [Design System Constitution](DESIGN_SYSTEM_CONSTITUTION.md) and [Responsive audit](RESPONSIVE_AUDIT.md). Historical geometry below is superseded where it conflicts; CI and visual acceptance remain pending.

The canonical design tokens live in [`tokens/tokens.css`](../tokens/tokens.css). Both the Dashboard and the component catalog load it **before** their own layout and component stylesheets.

## Shared tokens

| Token | Light | Dark |
| --- | --- | --- |
| `--umds-color-primary` | `#30476D` | `#A0B7E0` |
| `--umds-color-primary-hover` | `#293D5E` | `#B1C4E6` |
| `--umds-color-primary-active` | `#23334E` | `#C1D0EB` |
| `--umds-color-on-primary` | `#FFFFFF` | `#121418` |
| `--umds-color-canvas` | `#F4F5F7` | `#121418` |
| `--umds-color-surface` | `#FFFFFF` | `#1C2027` |
| `--umds-color-surface-subtle` | `#EFF0F3` | `#242831` |
| `--umds-color-selected-bg` | `#E6E9ED` | `#39404F` |
| `--umds-color-text` | `#232833` | `#E4E7ED` |
| `--umds-color-muted` | `#596373` | `#A4ADBB` |
| `--umds-color-control-border` | `#758091` | `#748196` |
| `--umds-color-border` | `#D1D5DC` | `#454B57` |
| `--umds-color-focus` | `#30476D` | `#A0B7E0` |
| `--umds-color-error` | `#B42330` | `#FFA8AE` |

## Typography and geometry

See [Typography](typography.md) for semantic roles. Shared spacing, control sizes and radius tokens are defined in the canonical CSS; geometry migration is incremental. The constitution defines scope and review requirements.

## Input
Outlined; use the functional control-border token rather than the subtle divider token. Height `--umds-input-height: 40px`, radius `--umds-input-radius: 6px`, font size `--umds-input-font-size` (14px at a 16px root), horizontal padding `12px`. Keep a visible label above each field. Support focus, error, read-only and disabled with accessible explanations.

## Usage
```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="style.css">
```

The catalog uses `../tokens/tokens.css` instead. Set `body.dark` to switch the theme in both experiences; existing JavaScript manages and persists it. Change a shared token in the canonical file rather than in either component stylesheet.

## Scope
Component-specific geometry (sidebar width) remains local to the Dashboard. This is an early implementation and not a full accessibility compliance audit.

## Dark-theme implementation (v0.6.2)

Shared semantic values are defined in `tokens/tokens.css` on `:root` for light mode and `body.dark` for dark mode. **Component aliases that reference semantic values must be declared on `body` (or directly on the consuming component), not only on `:root`.** CSS custom properties on `:root` are resolved there; aliases resolved against light tokens can otherwise be inherited unchanged even when `body.dark` overrides the underlying tokens. Dashboard and catalog now resolve their aliases on `body`, and primary-colored marks use `--umds-color-on-primary` for readable dark-mode text.

Smoke-test both pages: switch Light → Dark → Light, reload, follow Dashboard ↔ Catalog links, and confirm that theme selection persists; check primary button contrast, sidebar active item, input backgrounds, status indicators and table rows. Browser smoke tests exist; full manual and assistive-technology testing remains pending.

## Extended semantic and geometry tokens

Use `--umds-color-{info,warning,success,error}` with matching `-bg` tokens; destructive actions use `--umds-color-destructive` and `--umds-color-on-destructive`. Semantic status colors are unchanged; Primary is now Midnight Blue. Legacy status hues are for dots/chart marks; use readable neutral text for status names. Selected/disabled/overlay tokens are separate from status. Permanent surfaces are flat; optional popover/dialog shadows are theme-aware. Icon sizes 16/20/24px and touch target 44px at reference root. Table density compact/default/comfortable uses minimum intended row sizes 32/40/48px; content may grow. Use `data-density` on `.data-table`; no mobile card conversion. Classic compatibility shell breakpoint 900px and catalog 760px are retained; canonical Compact rail is fixed at 112 CSS px at every viewport width (owner-approved shell-specific exception); narrow catalog safeguards at 480px. CSS media queries cannot reference custom properties directly. Native dialogs use the browser top layer, not a z-index competition. Token tiers: sticky 10, tooltip 50, dropdown 100, toast 200, overlay 999, sidebar 1000. Layer ordering within stacking contexts must still be tested. Remaining local dimensions and icon glyph sizes are documented migration debt; browser validation pending.

## Spacing and radius specimens
Spacing and radius demonstrate geometry independently, without decorative shadow. Ordinary catalog fields and components retain functional boundaries. Canonical Compact shell surfaces use semantic contrast and spacing without decorative borders; do not infer an elevation requirement from radius. The panel shadow token resolves to none in both themes for compatibility. Popover/dialog shadows are reserved for temporary overlays. Focus rings are accessibility indicators, not decorative elevation.

## Analytical Edition — Graphite & Midnight Blue (normative)
Owner approved 2026-12-01. Graphite neutral surfaces; Midnight Blue for actions, focus, selected controls and meaningful data visualization. Compact navigation uses Solid Active: primary background with on-primary icon/text; hover uses primary-hover and pressed uses primary-active. Inactive icons muted, labels text; logo and avatars monochrome. Selected-bg remains a separate subtle selection token for other components. Ordinary KPI values use text. Functional control borders remain distinct from subtle separators. Existing semantic status pairs and legacy chart hues remain unchanged. Normal text targets 4.5:1 and necessary control boundaries 3:1; automated token checks do not constitute WCAG certification.

Light surface refinement: surface-subtle is #EFF0F3 across all components, including Compact Sidebar and nested KPI tiles. Dark palette, input-disabled-bg and Solid Active remain unchanged.

Text families: Inter, Arial, sans-serif only; see Typography. All text uses the canonical stack; font-mono is a deprecated compatibility alias. Icon assets are separate.

Inactive Module semantic token: `--umds-color-inactive-module` = `#78818F` (Light), `#798392` (Dark). Only for disabled navigation labels and icons; not for ordinary readable content or enabled navigation. The disabled component contrast target is at least 3:1 against the rail, intentionally below the enabled muted icon contrast. Not a claim of 4.5:1 normal text contrast.

Responsive navigation geometry and nav-count role are canonical tokens; see docs/compact-shell.md. Icon size 16px; notification badge uses existing destructive/on-destructive semantic colors.

Runtime shell geometry token `--umds-rail-label-width` defaults to `--umds-rail-expanded` and is overridden only on the shell root by the canonical label measurement controller. Its legacy alias is retained; do not set it as a theme or consumer-specific override.


### Shared Glass appearance contract — preview
`components/glass.css` is the single appearance policy, loaded after component styles. Static Glass uses a single fixed aria-hidden raster layer without live CSS filter, backdrop sampling, Canvas, element opacity or animation. Four original owner-supplied 1920×1080 WebP files remain unchanged; four offline derivatives (`*-soft.webp`, 640×360) are Gaussian-softened at radius 16 on the original 1920×1080 raster, then Lanczos-resized and encoded as WebP quality 70. This compact derivative resolution is a candidate choice for intentionally soft wallpapers, subject to ultrawide visual acceptance. Use `scripts/prepare_glass_wallpapers.py` to regenerate offline with Pillow. Keep sharp originals for selector preview only. Optical Glass is a static, Liquid Glass-inspired material, not native optical refraction. Sidebar/TOC use 76% semantic background alpha, primary information cards and shell headers 78%, nested KPI surfaces 32% over their parent; nested chart wrappers are transparent. A 25% canvas wash over the prepared wallpaper and a contrast-adjusted muted foreground (65% muted + 35% text) support readability. Directional surface gradients and theme-specific inset edge highlights create a visible glass boundary without changing geometry, live filters or elevation. This is a Glass-only exception to Flat UI; Solid and reduced-transparency fallback have no optical gradient/rim. Optical Glass material applies to Sidebar, shell headers, footer, informational cards, notification triggers and floating Notification Center, profile, menus and dialogs. Top-level rail uses 76% tint, information cards/footer/desktop bell 78%, floating overlays 90% with rim and temporary overlay shadow. Nested neutral surfaces inherit 32% surface tint, inputs 65%, disabled inputs 80%; chart wrappers and notification feed backgrounds are transparent to avoid redundant stacking. Preserve text opacity, semantic primary/status/selection/error/focus colors and explicit Solid islands. Native Select option lists remain opaque for platform legibility; no live filters. Reduced-transparency fallback remains opaque. Optical parameters are provisional until rendered contrast and visual acceptance. Preserve native status badge styles. No live backdrop blur; prior 12px backdrop policy and runtime 16px filter are superseded. Reduced transparency and unsupported color-mix fall back to Solid; a semantic gradient covers missing artwork. CI checks actual asset hashes, decoded image dimensions, no live filters, alpha, account isolation and theme switching. Performance and visual acceptance remain pending.


### Data Table: responsive measure, borders and novelty (owner revision)
Canonical Data Grid / Data Table keeps semantic table markup and density independent from layout. Use a shared scroll frame (`umds-data-scroll`; legacy `table-scroll`). All scroll frames and row surfaces span the available container width. Narrow (`data-width="narrow"`) groups two or three short columns within the leading half on containers at least 48rem wide, without shortening the frame or dividers. Default and Full use the available width. One-column registers remain full width. Width never exceeds the available container; align to inline start, keep numeric values aligned at inline end, allow long text to wrap and use managed horizontal overflow when needed. Do not stretch sparse records across a large screen. Only the notification popup uses Compact and `data-border="0"` on frame and table, without outer or cell borders. The full Notification Center uses Compact with normal borders and a semantic Событие header. For any unseen record, use a 6px semantic dot before the name inside `.umds-data-name` (16px reserved slot in addition to standard padding), accessible label Новое; hide on Seen without shifting the text. No separate novelty column, visible novelty badge, row/card fill, shadow or glow. Business status badges, hover, focus, active and selected styles are independent. Retain legacy tokens/classes only for compatibility, not for novelty rendering. Candidate CI and visual review pending.


### Full-width Data Table and adaptive notification popup — current revision
Do not cap table/frame width to 32rem or 64rem. Keep full row surfaces, headers and dividers. On wide containers (48rem or wider), sparse two/three-column Narrow grids group content into the leading half; normal cell spacing and numeric alignment remain. At smaller widths use the full available data area; long data wraps or scrolls without clipping. Dense grids use normal column distribution. A two-column split of the record list is not the default; it would require an explicit layout decision preserving reading order. Only the notification popup is Compact / Border 0 / no header. The full Notification Center retains Compact with normal borders and header. Popup width follows widest title or metadata line, minimum 330px when viewport permits, maximum viewport minus 16px; long messages wrap at the limit. Reposition on size changes. Dot-only Unseen unchanged. New candidate CI and Pages pending.


### Glass wallpaper collections — approved integration contract
Only Glass mode loads a wallpaper. Preserve account-scoped theme, appearance, typography and collection settings; automatic Light/Dark member selection and independent original previews. Static Glass uses a single fixed aria-hidden raster layer without live CSS filter, backdrop sampling, Canvas, element opacity or animation. Four original owner-supplied 1920×1080 WebP files remain unchanged; four offline derivatives (`*-soft.webp`, 640×360) are Gaussian-softened at radius 16 on the original 1920×1080 raster, then Lanczos-resized and encoded as WebP quality 70. This compact derivative resolution is a candidate choice for intentionally soft wallpapers, subject to ultrawide visual acceptance. Use `scripts/prepare_glass_wallpapers.py` to regenerate offline with Pillow. Keep sharp originals for selector preview only. Optical Glass is a static, Liquid Glass-inspired material, not native optical refraction. Sidebar/TOC use 76% semantic background alpha, primary information cards and shell headers 78%, nested KPI surfaces 32% over their parent; nested chart wrappers are transparent. A 25% canvas wash over the prepared wallpaper and a contrast-adjusted muted foreground (65% muted + 35% text) support readability. Directional surface gradients and theme-specific inset edge highlights create a visible glass boundary without changing geometry, live filters or elevation. This is a Glass-only exception to Flat UI; Solid and reduced-transparency fallback have no optical gradient/rim. Optical Glass material applies to Sidebar, shell headers, footer, informational cards, notification triggers and floating Notification Center, profile, menus and dialogs. Top-level rail uses 76% tint, information cards/footer/desktop bell 78%, floating overlays 90% with rim and temporary overlay shadow. Nested neutral surfaces inherit 32% surface tint, inputs 65%, disabled inputs 80%; chart wrappers and notification feed backgrounds are transparent to avoid redundant stacking. Preserve text opacity, semantic primary/status/selection/error/focus colors and explicit Solid islands. Native Select option lists remain opaque for platform legibility; no live filters. Reduced-transparency fallback remains opaque. Optical parameters are provisional until rendered contrast and visual acceptance. Preserve native status badge styles. No live backdrop blur; prior 12px backdrop policy and runtime 16px filter are superseded. Reduced transparency and unsupported color-mix fall back to Solid; a semantic gradient covers missing artwork. CI checks actual asset hashes, decoded image dimensions, no live filters, alpha, account isolation and theme switching. Performance and visual acceptance remain pending.


### Glass wallpaper softening — current revision
The legacy `--umds-glass-wallpaper-blur` token is retained for compatibility/offline generation reference; not consumed by browser CSS. See the Constitution for Static Glass.


### Analytical Dashboard, Notification Center and preference container — owner-approved revision
The canonical dashboard (`index.html`, byte-identical `compact.html`) composes the existing UMDS components into a monitoring demo: KPI cards (128 total objects, 112 active, 11 initially unseen events, 99.8% availability), Sparkline/Area/Donut/Bar charts with shared charts.js, status badges, object search/status filter, progress indicators, existing object/file registers and full notification center. Donut statuses sum to 128 (112 active, 10 waiting, 6 maintenance); the registry is an illustrative three-record subset. Unseen KPI follows the demo event state; attention remains separate. No real telemetry or backend; do not imply all objects are listed. Date picker, pagination, and file preview are not added to this dashboard revision; remain available in Components. Upper-right desktop bell/mobile header bell opens Notification Center. The popup and catalog specimen use the common notification-center.css row presentation, Compact Border 0 table without header, dot-only novelty and a decorative right chevron; the entire row activates, no separate Open button. Header ellipsis opens a nested context menu with the sole mass Seen command «Прочитать всё»; X closes. Escape first closes the nested menu, then popup; restore focus. Full center retains header and borders. Catalog has independent specimen state, not shared account events. System Theme panel uses the canonical essentials.css Switch (`umds-switch`, native checkbox role=switch) and two native Radio Groups (`umds-radio-group`) inside one bordered preference container, with dividers; no radio button-like background. Glass-only wallpaper selector and account-scoped immediate persistence unchanged. WebKit filter prefix and computed-property compatibility included; no relaxation of required 16px wallpaper blur. Visual acceptance: six theme/appearance combinations at 390 and 1440px, screenshot attachments for dashboard and notification popup, manual inspection of preferences, data tables, keyboard, contrast, mobile and performance. CI and Pages must be verified before acceptance; no release or downstream consumer sync.


### Responsive chart width
Charts use the shared renderer and actual measured plot dimensions. Default Auto uses Compact for up to six values/categories and Full for more than six (except intrinsically compact Donut and Sparkline). Compact occupies one grid track, card max 40rem, plot width min(available, 40rem, count × 6rem + 4rem); Donut plot max 20rem. Full spans the available workspace, plot width 100%, with fixed/max height 14rem (224px). Explicit data-chart-width="full" or "compact" on a plot overrides Auto for Cartesian charts; Dashboard and catalog Area demonstrate Full. Sparkline remains max 20rem wide and 4rem high. Do not cap the accompanying Data Grid to the plot width: preserve the full card frame and text equivalent. Resize redraws measured SVG coordinates; thin axis labels where necessary, do not magnify fixed viewBox geometry. These thresholds are candidate decisions subject to visual acceptance at 320–3840 CSS px.


### Inherited Glass, Select and KPI contract
Optical Glass material applies to Sidebar, shell headers, footer, informational cards, notification triggers and floating Notification Center, profile, menus and dialogs. Top-level rail uses 76% tint, information cards/footer/desktop bell 78%, floating overlays 90% with rim and temporary overlay shadow. Nested neutral surfaces inherit 32% surface tint, inputs 65%, disabled inputs 80%; chart wrappers and notification feed backgrounds are transparent to avoid redundant stacking. Preserve text opacity, semantic primary/status/selection/error/focus colors and explicit Solid islands. Native Select option lists remain opaque for platform legibility; no live filters. Reduced-transparency fallback remains opaque. Optical parameters are provisional until rendered contrast and visual acceptance.

Use `select.umds-select` and shared `components/select.css` for every native Select, including form and Data Grid filters, density, error and disabled specimens. Shared 40px Desktop / 44px mobile/coarse minimum height, 12px start and 40px end padding, 16px theme-aware chevron, visible focus/error/disabled and forced-colors native fallback. Native value/change events and platform option list retained. Dashboard short filter fields capped at 16rem and wrap; mobile can fill available width. Dashboard KPI group is uniform text-only (four cards, equal row heights); Sparkline is a separate catalog specimen, not selectively added to Dashboard KPIs.

## Liquid & Motion candidate
See the owner-approved v1.2 RC amendment in DESIGN_SYSTEM_CONSTITUTION.md. New material and motion tokens are canonical in tokens.css; Optical Glass remains unchanged. Liquid-only live backdrop sampling is scoped to chrome, temporary overlays and one unified content sheet, with opaque fallback. Owner-approved Unified nested material reuses `--umds-glass-kpi-opacity` (0.32), Liquid directional highlights and Optical inset rim; informational cards, KPI and Data Grid/Table surfaces remain distinct without extra filters. Plot-only wrappers and popup feeds stay transparent.
