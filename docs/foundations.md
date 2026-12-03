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
Owner approved 2026-12-01. Graphite neutral surfaces; Midnight Blue for actions, focus, selected controls and meaningful data visualization. Compact navigation uses Solid Active: primary background with on-primary icon/text; hover uses primary-hover and pressed uses primary-active. Inactive icons muted, labels text; logo and avatars monochrome. Selected-bg remains a separate subtle selection token for other components. Ordinary Overview values use text. Functional control borders remain distinct from subtle separators. Existing semantic status pairs and legacy chart hues remain unchanged. Normal text targets 4.5:1 and necessary control boundaries 3:1; automated token checks do not constitute WCAG certification.

Light surface refinement: surface-subtle is #EFF0F3 across all components, including Compact Sidebar and nested Overview tiles. Dark palette, input-disabled-bg and Solid Active remain unchanged.

Text families: Inter, Arial only; see Typography. All text uses the canonical stack; font-mono is a deprecated compatibility alias. Icon assets are separate.

Inactive Module semantic token: `--umds-color-inactive-module` = `#78818F` (Light), `#798392` (Dark). Only for disabled navigation labels and icons; not for ordinary readable content or enabled navigation. The disabled component contrast target is at least 3:1 against the rail, intentionally below the enabled muted icon contrast. Not a claim of 4.5:1 normal text contrast.

Responsive navigation geometry and nav-count role are canonical tokens; see docs/compact-shell.md. Icon size 16px; notification badge uses existing destructive/on-destructive semantic colors.

Runtime shell geometry token `--umds-rail-label-width` defaults to `--umds-rail-expanded` and is overridden only on the shell root by the canonical label measurement controller. Its legacy alias is retained; do not set it as a theme or consumer-specific override.


### Shared Glass appearance contract — preview
Unified Flat UI is the default; optional Liquid Glass is the only glass effect; see the Constitution. Original wallpapers, 70/82/88% material, nested 32%, 20/24px blur, 150% saturation, opaque accessibility fallback and native Select are retained.


### Data Table: responsive measure, borders and novelty (owner revision)
Canonical Data Grid / Data Table keeps semantic table markup and density independent from layout. Use a shared scroll frame (`umds-data-scroll`; legacy `table-scroll`). All scroll frames and row surfaces span the available container width. Narrow (`data-width="narrow"`) groups two or three short columns within the leading half on containers at least 48rem wide, without shortening the frame or dividers. Default and Full use the available width. One-column registers remain full width. Width never exceeds the available container; align to inline start, keep numeric values aligned at inline end, allow long text to wrap and use managed horizontal overflow when needed. Do not stretch sparse records across a large screen. Only the notification popup uses Compact and `data-border="0"` on frame and table, without outer or cell borders. The full Notification Center uses Compact with normal borders and a semantic Событие header. For any unseen record, use a 6px semantic dot before the name inside `.umds-data-name` (16px reserved slot in addition to standard padding), accessible label Новое; hide on Seen without shifting the text. No separate novelty column, visible novelty badge, row/card fill, shadow or glow. Business status badges, hover, focus, active and selected styles are independent. Retain legacy tokens/classes only for compatibility, not for novelty rendering. Candidate CI and visual review pending.


### Full-width Data Table and adaptive notification popup — current revision
Do not cap table/frame width to 32rem or 64rem. Keep full row surfaces, headers and dividers. On wide containers (48rem or wider), sparse two/three-column Narrow grids group content into the leading half; normal cell spacing and numeric alignment remain. At smaller widths use the full available data area; long data wraps or scrolls without clipping. Dense grids use normal column distribution. A two-column split of the record list is not the default; it would require an explicit layout decision preserving reading order. Only the notification popup is Compact / Border 0 / no header. The full Notification Center retains Compact with normal borders and header. Popup width follows widest title or metadata line, minimum 330px when viewport permits, maximum viewport minus 16px; long messages wrap at the limit. Reposition on size changes. Dot-only Unseen unchanged. New candidate CI and Pages pending.


### Unified Liquid material
Use the canonical Unified Liquid Glass Edition defined in the Constitution.


### Glass wallpaper softening — current revision
Unified Flat UI is the default; optional Liquid Glass is the only glass effect; see the Constitution. Original wallpapers, 70/82/88% material, nested 32%, 20/24px blur, 150% saturation, opaque accessibility fallback and native Select are retained.


### Analytical Dashboard, Notification Center and preference container — owner-approved revision
The canonical dashboard (`index.html`, byte-identical `compact.html`) composes the existing UMDS components into a monitoring demo: Overview cards (128 total objects, 112 active, 11 initially unseen events, 99.8% availability), Sparkline/Area/Donut/Bar charts with shared charts.js, status badges, object search/status filter, progress indicators, existing object/file registers and full notification center. Donut statuses sum to 128 (112 active, 10 waiting, 6 maintenance); the registry is an illustrative three-record subset. Unseen Overview follows the demo event state; attention remains separate. No real telemetry or backend; do not imply all objects are listed. Date picker, pagination, and file preview are not added to this dashboard revision; remain available in Components. Upper-right desktop bell/mobile header bell opens Notification Center. The popup and catalog specimen use the common notification-center.css row presentation, Compact Border 0 table without header, dot-only novelty and a decorative right chevron; the entire row activates, no separate Open button. Header ellipsis opens a nested context menu with the sole mass Seen command «Прочитать всё»; X closes. Escape first closes the nested menu, then popup; restore focus. Full center retains header and borders. Catalog has independent specimen state, not shared account events. System Theme uses two canonical native Radio Groups and a wallpaper selector, one Glass switch and conditional wallpaper selector. Account preferences persist immediately. Visual acceptance: both themes, both wallpaper collections and technical fallback at 390 and 1440px, screenshot attachments for dashboard and notification popup, manual inspection of preferences, data tables, keyboard, contrast, mobile and performance. CI and Pages must be verified before acceptance; no release or downstream consumer sync.


### Responsive chart width
Charts use the shared renderer and actual measured plot dimensions. Default Auto uses Compact for up to six values/categories and Full for more than six (except intrinsically compact Donut and Sparkline). Compact occupies one grid track, card max 40rem, plot width min(available, 40rem, count × 6rem + 4rem); Donut plot max 20rem. Full spans the available workspace, plot width 100%, with fixed/max height 14rem (224px). Explicit data-chart-width="full" or "compact" on a plot overrides Auto for Cartesian charts; Dashboard and catalog Area demonstrate Full. Sparkline remains max 20rem wide and 4rem high. Do not cap the accompanying Data Grid to the plot width: preserve the full card frame and text equivalent. Resize redraws measured SVG coordinates; thin axis labels where necessary, do not magnify fixed viewBox geometry. These thresholds are candidate decisions subject to visual acceptance at 320–3840 CSS px.


### Unified Liquid material
Use the canonical Unified Liquid Glass Edition defined in the Constitution.

Use `select.umds-select` and shared `components/select.css` for every native Select, including form and Data Grid filters, density, error and disabled specimens. Shared 40px Desktop / 44px mobile/coarse minimum height, 12px start and 40px end padding, 16px theme-aware chevron, visible focus/error/disabled and forced-colors native fallback. Native value/change events and platform option list retained. Dashboard short filter fields capped at 16rem and wrap; mobile can fill available width. Dashboard Overview group is uniform text-only (four cards, equal row heights); Sparkline is a separate catalog specimen, not selectively added to Dashboard Overview cards.

## Liquid & Motion candidate
Unified Flat UI is the default; optional Liquid Glass is the only glass effect; see the Constitution. Original wallpapers, 70/82/88% material, nested 32%, 20/24px blur, 150% saturation, opaque accessibility fallback and native Select are retained.

Owner-approved material correction: Unified is the only layout; default Auto/Solid/Standard. The canonical Glass switch enables only Liquid, preserving Light/Dark/Auto, wallpaper and typography. Legacy glass migrates to liquid; solid and liquid are preserved. No Optical renderer. Wallpaper selector is conditional; unsupported live material retains opaque fallback.


## Overview and readable Liquid Glass (2026-12-03)
The former KPI component is replaced by the canonical Overview Card and fluid Overview Grid on Dashboard, Compact and Components. Overview uses shared label/value/caption roles, 24px padding (16px on narrow screens), 12px internal gap and 8px radius; the grid uses 16px gap, one/two/four equal flexible tracks at available container thresholds 432px/896px, without the bounded Tiles cap. Sparkline remains a separate Overview variant. Light Liquid tints: navigation 88%, card/control 94%, overlay 96%, wallpaper wash 55%, nested surfaces 72%; Dark retains 70/82/88%, 25% wash and 32% nested tint. Apply static tint/highlight/rim to neutral controls; preserve Primary, selected, disabled, native select arrow, checked semantics, keyboard focus and opaque fallback. Rail width transition 180ms open/150ms close; mobile 200/160ms. Catalog includes the source-derived component/token register without eyebrow. Performance changes coalesce label measurements and input filtering per animation frame; comparative browser traces and published visual acceptance remain required. No stable release or consumer synchronization implied.


## Owner-approved Components reference — 2026-12-03
The current Components catalog, canonical tokens and component CSS/JS are the approved visual standard. Reuse the matching component and variant across Dashboard and Compact; no local visual approximations. The catalog register records the source stylesheet/controller and usage across all three entry points. Style approval is not proof of implementation QA or a stable-release checkpoint. Foundations and Typography form one Half/Half row at available content width >=916px; below that threshold they stack. Foundation swatch, semantic and geometry grids fill the immediate panel without the ordinary local Tile cap. Overview Sparkline card and plot fill their region. Dropdown is intrinsic to its label; menu fits its entries, at least trigger width, at most 20rem and viewport-safe. Standalone Combobox is retired (use Select for constrained choice, Autocomplete for free input and MultiSelect for multiple choices); keep native/ARIA combobox semantics for accessible retained controls. Inter (self-hosted SIL OFL) and Arial (system fallback, not redistributed) are the only text families; Font Awesome Free is icon-only. No generic or alternate text family is declared. Common field presentation is implemented in forms.css; Data Grid specimens use the shared patterns.css primitive. Manual visual verification and exact revision CI remain separate acceptance gates. Consumer repositories are out of scope.


### Wallpaper palettes and compact color specimens
Midnight Depth preserves Graphite & Midnight Blue. Aurora Breeze uses #74BAB1 (Dark) and #27675F (Light); Pietra Noctis uses #DCDCDC (Dark, owner-approved) and #3B3B3B (Light). In Liquid appearance the selected wallpaper also selects the semantic palette on all entry points; Solid retains the base palette. All color cards in Foundations use a 32px swatch, 4px inset and 8px grid gap, with the role, mode and HEX visible. Semantic success, warning and error roles retain their meaning. Opaque contrast is tested separately from translucent visual acceptance.


### Palette invariants and all-day work (owner instruction)
Wallpaper variants must not override Canvas, Surface, Surface subtle, selected, disabled input, semantic backgrounds, overlay, Liquid highlight/rim, tint, wash, or wallpaper assets. All use the original Graphite Light/Dark backgrounds; only foreground roles, interactive primary colors, focus and borders differ. Primary button fills are interactive accents, not workspace backgrounds. Aurora Breeze Dark #74BAB1 and Pietra Noctis Dark #DCDCDC are the current owner-directed colors. Preserve semantic success/warning/error hues and use text/icons in addition to color. For long reading and data grids, prefer light polarity in a normally lit office; dark remains a user preference. Pietra is more neutral but its light dark-mode primary should be limited to small actions, not large surfaces; Aurora is more chromatic and its green-teal accent must not be used as a success-only signal. Keep static material and test actual composited contrast separately. WCAG 2.2 contrast minimum 4.5:1 for normal text and 3:1 for necessary control boundaries; no claim that color alone prevents fatigue. References: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum ; https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast ; https://pubmed.ncbi.nlm.nih.gov/17510822/ ; https://www.osha.gov/etools/computer-workstations/workstation-environment .


### Pietra Noctis — achromatic palette
Owner requests removal of lilac undertones. Primary Dark changes from #D2D2DF to #D2D2D2; Primary Light is #555555. All Pietra-specific foreground, interactive state, border and focus colors use equal RGB channels. Shared background tokens, semantic colors, Aurora and Midnight palettes, wallpaper assets and Liquid material remain unchanged.


### Pietra Noctis — neutral tonal refinement
Primary Light #454545 (was #555555); Primary Dark #DCDCDC (was #D2D2D2). Foreground text, muted, neutral borders, controls and interaction states move darker in Light and lighter in Dark. On-primary retains opposite polarity for legibility. All Pietra-specific neutral colors remain achromatic; common backgrounds, wallpaper assets, Liquid material and functional semantic colors are unchanged. Retain distinction between primary, hover and active; use the existing contrast and background-invariance tests.


### Pietra Noctis — Dark approved, Light fine tuning
Owner approves the Dark palette as of revision 7052dc6c79de2233d444ae807ad289fdcf02b43d. Freeze its complete set of neutral overrides until explicit owner direction; static test enforces exact equality. Light only: Primary #3B3B3B (was #454545), hover #2D2D2D, active #222222; slightly deepen neutral text and borders. Shared backgrounds, wallpaper assets, Liquid material and other palettes stay unchanged. Palette approval is not whole-system release or browser QA acceptance.


## Final preparation — current normative update (2026-12-03)
Pietra Noctis Light and Dark are owner-approved: Primary #3B3B3B / #DCDCDC. Both complete neutral override sets are frozen pending explicit owner direction; static regression checks enforce exact equality. All palettes inherit identical base Light/Dark backgrounds and Liquid material; functional semantic colors remain unchanged. Foundations displays Midnight Depth, Aurora Breeze, Pietra Noctis, Semantic states, then Spacing / Radius, with 24px between groups and 8px compact color specimen gap. Notification Center counter uses theme Primary/on-primary on all pages, mobile and desktop, including attention counts; retain accessible exact counts, 0/1–9/9+ behavior and event severity, and unchanged module activity badges. Notification counter typography 14/600/20, 20px minimum; no changes to message typography. Overview uses shared 24px/16px padding, 12px internal gap, 8px radius, Inter proportional lining numerals, zero tracking. See [final readiness dossier](FINAL_READINESS.md) for gates; approval of a palette does not approve the whole system or authorize release tagging or consumer synchronization.


Catalog order: Typography (left) and Foundations (right) form the first pair of Half regions. Buttons and Checkbox form the next independent pair, followed by Text Fields and Select. On narrow containers each row stacks in source order. The menu follows the exact section source sequence. Foundations contains palettes, semantic states and Spacing / Radius only.
