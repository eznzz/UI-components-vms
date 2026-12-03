# Bounded Continuous Workspace — normative contract

Owner-approved architecture, 2026-12-03. Approval of rules is not visual acceptance of implementation. Main is the sole active branch. This document supersedes conflicting historical Skyline, Adaptive Grid, Feed/Grid, 1920px global shell and universal 900px component caps.

## Shell and rows

Shell inline width = min(viewport, 3072px, max(1920px, 80% of viewport)). Center the entire shell, including navigation, content and footer. Widths at 1920/2560/3440/3840/5120/7680 CSS px: 1920/2048/2752/3072/3072/3072. No proportional scaling of fonts, icons, controls or spacing. Native browser zoom remains supported. Sidebar 112px expanded, 56px collapsed, mobile drawer below 768px.

Explicit source-ordered rows only. Full = W; Half = (W-16)/2; Third = (W-32)/3, where W is the content box available to the row. Third means equal thirds of remaining space, not literal 30% plus unused remainder. Half becomes one column below 916px. Third becomes two + one full row at 916–1381.99px and one column below 916px; three at 1382px or above. These thresholds refer to actual row/content width, not physical display resolution. No masonry, dense placement, global tile packing or JS measuring heights. Row height follows tallest region. Full/Half/Third use border-box; component width does not constrain the region.

Classes: umds-container, umds-container--full, umds-container--half, umds-container--third, umds-row, umds-row--thirds. Local umds-container--tiles is independent of span; homogeneous collections only, max three tracks, compact leading cluster, no giant gaps. Ordinary regions have no independent decorative card background.

## Width policy

Intrinsic: controls with natural content (buttons, checkbox/radio/switch, badge/chip, pagination); wrap groups rather than scale. Bounded: input/select/picker 400px, form/textarea/alert/tree/accordion/stepper/progress/error/upload 640px, compact chart data-aware <=640px, file preview 900px; prose 80ch, also <=900px. Fluid: data grid scroll frame, full area/timeline chart, inline notification center, collection outer region; 100% of available inner width. Floating panels retain their own viewport bounds, narrow sparse table columns retain their established data-width behavior. Scrollable table internals may exceed frame width without document overflow. Classes umds-width-intrinsic, umds-width-bounded, umds-width-fluid. Preserve individual semantic sizing.

## Container spacing

| Role | Mobile <768 | Tablet 768–1279 | Desktop >=1280 |
|---|---:|---:|---:|
| Content padding | 16 | 24 | 24 |
| Semantic region padding | 12 | 16 | 24 |
| Column gap | 16 | 16 | 16 |
| Row gap | 24 | 32 | 32 |
| Component gap | 16 | 16 | 16 |
| Label gap | 8 | 8 | 8 |
| Tile padding (Overview) | 12 | 12 | 12 |
| Tile gap | 16 | 16 | 16 |

All values CSS px; consume existing space tokens 4/8/12/16/24/32/48/64. Group heading + description gap 8; heading group to content 16; field label to control and control to field help 8; separate groups and content-to-actions 24; complex tile padding 16, tile internal gap 8. All Hint variants retain symmetric 16px margins, including inside groups. Parent gaps remain independent. Parent owns all inter-child distances, no extra section bottom padding added to row gap. Avoid collapsed margins, clipping, blanket resets of component internals and fixed-height content regions. Border-box and min-inline-size:0, readable wrapping and local data overflow. Same geometry Solid/Liquid, all typography preferences.

## Acceptance

Exact main SHA: static and browser CI, deployed SHA, manual visual acceptance and comparative performance. Test widths 320/390/768/1024/1280/1920/2560/3440/3840/5120/7680; threshold boundaries, equal track width and total span, adaptive padding, gap ownership, long localized labels, tall neighbors, keyboard/focus, all themes/appearance/type preferences, actual native zoom 80–200%. Verify Fluid fills its immediate content box and Bounded caps its own component only; tile track count <=3. No stable release before owner approval. Implementation and test status tracked in CURRENT.md; source audit is not browser evidence.


## Overview and readable Liquid Glass (2026-12-03)
The former KPI component is replaced by the canonical Overview Card and fluid Overview Grid on Dashboard, Compact and Components. Overview uses shared label/value/caption roles, 24px padding (16px on narrow screens), 12px internal gap and 8px radius; the grid uses 16px gap, one/two/four equal flexible tracks at available container thresholds 432px/896px, without the bounded Tiles cap. Sparkline remains a separate Overview variant. Light Liquid tints: navigation 88%, card/control 94%, overlay 96%, wallpaper wash 55%, nested surfaces 72%; Dark retains 70/82/88%, 25% wash and 32% nested tint. Apply static tint/highlight/rim to neutral controls; preserve Primary, selected, disabled, native select arrow, checked semantics, keyboard focus and opaque fallback. Rail width transition 180ms open/150ms close; mobile 200/160ms. Catalog includes the source-derived component/token register without eyebrow. Performance changes coalesce label measurements and input filtering per animation frame; comparative browser traces and published visual acceptance remain required. No stable release or consumer synchronization implied.


## Owner-approved Components reference — 2026-12-03
The current Components catalog, canonical tokens and component CSS/JS are the approved visual standard. Reuse the matching component and variant across Dashboard and Compact; no local visual approximations. The catalog register records the source stylesheet/controller and usage across all three entry points. Style approval is not proof of implementation QA or a stable-release checkpoint. Foundations and Typography form one Half/Half row at available content width >=916px; below that threshold they stack. Foundation swatch, semantic and geometry grids fill the immediate panel without the ordinary local Tile cap. Overview Sparkline card and plot fill their region. Dropdown is intrinsic to its label; menu fits its entries, at least trigger width, at most 20rem and viewport-safe. Standalone Combobox is retired (use Select for constrained choice, Autocomplete for free input and MultiSelect for multiple choices); keep native/ARIA combobox semantics for accessible retained controls. Inter (self-hosted SIL OFL) and Arial (system fallback, not redistributed) are the only text families; Font Awesome Free is icon-only. No generic or alternate text family is declared. Common field presentation is implemented in forms.css; Data Grid specimens use the shared patterns.css primitive. Manual visual verification and exact revision CI remain separate acceptance gates. Consumer repositories are out of scope.


## Final preparation — current normative update (2026-12-03)
Pietra Noctis Light and Dark are owner-approved: Primary #3B3B3B / #DCDCDC. Both complete neutral override sets are frozen pending explicit owner direction; static regression checks enforce exact equality. All palettes inherit identical base Light/Dark backgrounds and Liquid material; functional semantic colors remain unchanged. Foundations displays Midnight Depth, Aurora Breeze, Pietra Noctis, Semantic states, then Spacing / Radius, with 24px between groups and 8px compact color specimen gap. Notification Center counter uses theme Primary/on-primary on all pages, mobile and desktop, including attention counts; retain accessible exact counts, 0/1–9/9+ behavior and event severity, and unchanged module activity badges. Notification counter typography 14/600/20, 20px minimum; no changes to message typography. Overview uses shared 24px/16px padding, 12px internal gap, 8px radius, Inter proportional lining numerals, zero tracking. See [final readiness dossier](FINAL_READINESS.md) for gates; approval of a palette does not approve the whole system or authorize release tagging or consumer synchronization.


## Final refinement — modal, Checkbox order and Hint
All Hint variants, including grouped, retain symmetric 16px block margins; parent gaps remain independent. Native Modal Dialog and Confirmation Dialog use fixed viewport inset and auto margins (Side Sheet remains right-aligned). Catalog order: Typography (left) and Foundations (right) form the first pair of Half regions. Buttons and Checkbox form the next independent pair, followed by Text Fields and Select. On narrow containers each row stacks in source order. The menu follows the exact section source sequence. Foundations contains palettes, semantic states and Spacing / Radius only.
