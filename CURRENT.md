# CURRENT — Universal Monitoring Design System Kit

**Checkpoint:** 2026-12-01  
**Release:** v1.1 RC — Analytical Edition, Graphite & Midnight Blue; Glass preview.  
**Owner decision:** Data Table full-width frames, leading-half sparse columns, dot-only Unseen, borderless/headerless Compact notification popup; full center with standard header/borders.  
**Main baseline:** `18df1032a24df00f8d8e335a60efd468e9889a08` (PR #45).
**Candidate:** `feat/responsive-system-rework` — Stages 1–4 implemented in branch; no visual acceptance yet.

## 1. Current validation and repository state

**Latest actual CI:** #45 run 46677698672 static passed; browser 148/162 passed, 14 failed. Twelve shell/rail tests: long Notification Center label expanded rail to 140–152px against fixed 112px assertions (one transient width geometry failure). Two WebKit failures: pseudo-element filter computed value empty, despite prefix. Do not waive. Prior results below are historical.

| PR | State at checkpoint | Scope |
|---|---|---|
| #34 | Merged; 102 browser tests passed | Personalization and notification popup |
| #35 | Merged; CI 46649624862 passed | System theme layout |
| #36 | Closed without merge, superseded by #37 | Notification item activation |
| #37 | Merged; 132/132 browser tests passed, CI 46656838322 | Shared Glass preview and dashboard data grids |
| #38 | Merged | Compact density and nested action menu |
| #39 | Merged; 135/135 browser tests passed, CI 46662851135 | Prior Unseen badge/soft fill (superseded by #40) |
| #40 | Merged; prior browser 138/138, final alias fix static passed; final browser/Pages not verified at checkpoint | Dot-only novelty, previous bounded-width rule superseded by current revision |

PR #41–#44 merged. PR #44 CI 46673814763: static success; browser 145 passed, 2 failed in WebKit wallpaper filter computed-style assertions. Previous test results are not evidence for the new candidate. No stable release, consumer migration or server implementation authorized. Pages publication of the new candidate remains unverified.

## 2. Canonical foundations and shell

Framework-free HTML/CSS/JS; UMDS namespace and compatibility aliases. Compact Shell is canonical; Classic compatibility only. One Data Grid family. Inter / Arial / generic sans-serif; Font Awesome Free 6.5.2 for icons only. Strict reference conformity applies to all components and products. Graphite & Midnight Blue, Light/Dark, Solid Primary active navigation. Light subtle surface #EFF0F3, Dark #242831. Existing weights and spacing preserved. No decorative borders/shadows in Solid shell.

Desktop ≥768px: expanded rail minimum 112px, measure actual active label font and padding, round to 4px, cap min(240px,40vw), wrap rather than shrink. Collapsed 56px; 16px glyphs; 36px internal collapse control below navigation. Mobile ≤767px: 56px header, 44px Burger, drawer up to 264px/85vw, row height ≥48px; desktop preference retained. Disabled modules visible without click, focus, active state or count.

## 3. Notification Center and activity contract

- Per-module count = unseen authorized events; attention count = outstanding actionable alerts, not total unseen. Primary/on-primary module badges, inverted for active navigation; destructive/on-destructive attention badge. 10/600/14, minimum 14px, 1–9 exact, 9+ for ≥10, hidden at zero, exact accessible count. Close to 16px icons, no clipping.
- Mobile bell on right of header; Burger has no badge. Desktop separate notification area above profile, after collapse control and spacer. No duplicate destinations with inconsistent state.
- Notification Center has popup feed and full section, filters by module/status/severity, actionable and ordinary activity. Opening center or module does not clear counts.
- Notification rows in both views are a single accessible navigation target. No separate Acknowledge or Go to section buttons in the feed. Activating a row opens its destination and marks only that event Seen after successful opening; acknowledgment/resolution remain independent business actions outside the feed. The demo routes to existing module sections; real hosts must wait for successful entity/detail loading when available.
- Sole mass Seen action: “Прочитать всё” inside Notification Center popup overflow menu. Applies to all authorized events existing at command snapshot, including across modules; later arrivals stay Unseen. No bulk/individual Seen buttons in sections, no per-item Context Menu Seen action, no manual reset to Unseen.
- Activate informational item by click/tap/keyboard; if detail exists, mark Seen only after successful content opening/loading; if no detail, deliberate activation of item itself marks Seen. Hover, focus, scroll, checkbox selection, opening a section or tab alone, failed loads and unrelated nested controls do not mark Seen. Accordion opening after content load; tree expansion alone does not clear descendants. Preserve keyboard access.
- Seen, Acknowledged, Resolved independent; viewing never acknowledges or resolves. Acknowledgment reduces outstanding attention, not unseen count unless actual viewing independently occurred. Significant new version creates new unseen event; no arbitrary repeated polling events.
- Host-authoritative account-scoped state: user_id, module_id, entity_id, event_id, event_version, seen_at, acknowledged_at, resolved_at; deduplicate and enforce permissions server-side. Synchronize counts and all linked instances. Browser demo is not a backend.

The popup and full center use Compact Data Table. Only the popup uses `data-border="0"` and omits its column header. Full center has standard borders and a Событие header. The overflow command is an absolutely positioned nested action menu, not a feed row. First Escape closes the nested menu, second closes the main popup; restore corresponding trigger focus. Opening a menu alone does not change counts.

## 4. Data Table and Unseen — current owner-approved contract

One canonical structured-data family, Data Grid / Data Table. Use native semantic tables for objects, files, locations, people, logs, notifications and all other structured datasets. Charts retain a tabular equivalent; KPI, form and navigation primitives remain distinct.

| Width variant | Max width | Use |
|---|---|---|
| Narrow | Full frame, leading half for data at ≥48rem | Two or three short columns |
| Default | Available container | Ordinary registers |
| Full | Available container | Dense analytical datasets or constrained popup |

Use `umds-data-scroll` (legacy `table-scroll`), `data-width="narrow|full"` with Default implicit. Align to inline start; keep numeric values inline-end; wrap long text; manage horizontal scrolling without page overflow. Width and density are independent. Compact/Default/Comfortable row minima 32/40/48px, Compact vertical padding 4px; content and accessible touch targets may expand rows. Ordinary tables retain semantic headers and functional borders.

Novelty is exclusively a semantic 6px dot before the record name. Reserve a 16px leading slot inside `.umds-data-name` beyond normal cell padding; Seen and Unseen text positions are identical. Accessible label Новое; hide dot on Seen. Colors #30476D Light / #A0B7E0 Dark. No visible novelty badge, separate novelty column, row/card fill, shadow, glow or animated indication. Business badges and selected/active/hover/focus states are independent. Keep deprecated unseen-bg token as surface alias for compatibility, not as a visual rule. Use data-umds-unseen as the single current DOM state. Lists, trees, cards and other titled records follow the same dot-only principle; tabs/sidebar keep counts, charts may indicate new version without changing series colors. Full family specimen coverage remains a QA task.

## 5. Typography — implemented in Compact

Three scales: Small / Standard / Large. Legacy sizes correspond to Large; Standard for new accounts. Rem-based token overrides, unchanged weights, browser zoom supported. No root scale lock.

| Role | Small size/line | Standard size/line | Large size/line | Weight |
|---|---|---|---|---|
| Caption | 10/14 | 11/15 | 12/16 | 400 |
| Label | 11/16 | 12/17 | 13/18 | 500 |
| Body | 12/16 | 13/18 | 14/20 | 400 |
| Body emphasis | 12/16 | 13/18 | 14/20 | 600 |
| Button | 12/16 | 13/18 | 14/20 | 500 |
| Input | 12/16 | 13/18 | 14/20 | 400 |
| Navigation | 12/16 | 13/18 | 14/20 | 500 |
| Navigation active | 12/16 | 13/18 | 14/20 | 600 |
| Rail | 10/14 | 11/15 | 12/16 | 500 |
| Rail active | 10/14 | 11/15 | 12/16 | 600 |
| Data | 12/16 | 13/18 | 14/20 | 400 |
| Data compact | 11/14 | 12/16 | 13/18 | 400 |
| Table header | 10/14 | 11/15 | 12/16 | 500 |
| Badge | 10/14 | 11/15 | 12/16 | 500 |
| Section | 13/18 | 14/20 | 15/22 | 500 |
| Panel | 15/20 | 16/22 | 17/24 | 600 |
| Heading | 16/22 | 18/25 | 20/28 | 600 |
| Page title | 20/28 | 22/30 | 24/32 | 600 |
| Display | 24/32 | 28/36 | 32/40 | 700 |
| KPI | 24/32 | 28/36 | 32/40 | 600 |
| Chart label | 10/14 | 11/15 | 12/16 | 400 |
| Profile name | 12/16 | 13/18 | 14/20 | 600 |

Fixed branding, avatar/icon geometry, 6px marker, 10/600/14 nav counts, mobile input 16/24 and 44px touch targets. Rail remeasures after scale change.

## 6. System theme and account preferences — implemented in demo

Nested profile panel Системная тема with bottom Back, Light/Dark/Auto, independent Solid/Glass switch and three typography scales. Immediate apply; no Save. Auto follows live OS prefers-color-scheme, not an independent time schedule. Defaults auto/solid/standard; per-account localStorage key `umds-preferences:<encoded account>`. Cross-tab and account changes handled; local browser data is not a server or cross-device store. Production host must persist per-account preferences and authoritative notification states. Demo event records remain fictional and in memory.

## 7. Glass Edition — wallpaper integration candidate

Four owner-supplied WebP originals received: Midnight Depth Light/Dark and Prism Glass Light/Dark. Prepared at 1920×1080 from 1672×941, all under 350 KB each. All four binary assets are present in main. No new generated substitutes.

- --umds-glass-opacity: 0.94; background alpha only, never entire element opacity. Same in both themes.
- Blur 12px only limited Sidebar, Mobile Header, Notification Center, Dropdown/Popover surfaces. No per-row/per-card/nested blur. Content Card, KPI Card and Modal use 94% surface without blur. Static subtle optical edge highlight only in Glass.
- Data Grid, Input/Select, Active/Selected, text, icons and data colors stay fully opaque. Preserve semantic colors and contrast on actual composited surfaces.
- No animated background or filter, WebGL/Canvas effects, excessive compositing layers. Use static artwork; fallback opaque Solid when blur unsupported or reduced transparency requested; consider preblurred assets if measurements require.
- Performance targets, not measured results: 60 FPS where hardware supports, ≤5% FPS regression vs Solid on representative same-device workloads, 16.67ms frame budget at 60Hz. Compare large grid scrolling, live charts, notification popup, resize and mobile drawer; inspect frame timing and contrast. Do not claim target achieved without evidence.

Shared CSS `components/glass.css` is loaded after component styles. The palette gradient remains a fallback if wallpaper fails. Catalog and Classic share demo appearance. No claim of final contrast, measured FPS or physical-device acceptance.

## 8. Next steps and release gates

1. Check exact latest candidate head static and browser CI; investigate and fix failures before merge. Expected suite size 162 (not yet verified).
2. Merge only a passing candidate; verify main CI and Pages deployment against the resulting merge commit.
3. Inspect Light/Dark, Solid/Glass, all typography scales, 320/390/1280/1920 widths, long labels, keyboard/touch and zoom; verify sparse grid measure, dot geometry, borderless notifications and nested action popup.
4. Verify decoded dimensions/theme switching and the static wallpaper blur; measure contrast and performance.
5. Complete universal dot-only specimens, physical-device and assistive-technology QA. Stable release and consumer synchronization require separate approval.

Sources of truth: [Constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md), [Compact Shell](docs/compact-shell.md), [Foundations](docs/foundations.md), [QA](docs/qa.md), [Roadmap](docs/ROADMAP.md), [CHANGELOG](CHANGELOG.md).

## 9. Historical checkpoints (not current requirements)

2026-11-30 — v1.1 release candidate, not stable. Scope: shared foundations, dashboard shell, components, patterns and charts. All 17 approved expansion components remain in scope. Existing Core implementation and tests retained. Approved standards: framework-free HTML/CSS/JS, canonical UMDS namespace, Flat UI, Inter 400/500/600/700, Font Awesome Free 6.5.2, shared Light/Dark geometry and one Data Grid family.

Next: Core static/browser CI, manual visual and accessibility review, then explicit release approval. No stable tag or consumer synchronization until review. See docs/DESIGN_SYSTEM_CONSTITUTION.md, docs/ROADMAP.md, docs/qa.md and CHANGELOG.md.

2026-12-01 — Compact Shell layout accepted by owner; now canonical at index.html, Classic compatibility at classic.html. Decorative shell borders removed. [Compact Shell specification](docs/compact-shell.md); PR #21 revised implementation QA pending. Initial static CI passed; initial browser CI: 54 passed, 6 new Compact theme persistence cases failed because test initialization reset storage on reload. Corrected initialization and added storage/cross-shell assertions; corrected run 46619728528 passed; canonical/borderless revision requires new CI. No consumer synchronization.

2026-12-01 — PR #21 merged; candidate CI 60/60 browser tests passed (run 46620543516). Owner approved fixed 98px Compact rail across all widths/themes; removed demo width selector. New revision QA pending; Classic compatibility and consumer repositories unchanged.

2026-12-01 — PR #22 merged; main CI and Pages deployment passed (46622876682 / 46622875170). Minimal Enterprise palette and typography approved by owner; candidate implementation and contrast regression checks added. New CI and visual acceptance pending. No consumer changes or stable tag.

2026-12-01 — PR #23 merged and Pages deployment passed (46625871363); PR browser CI 66/66 passed (46624746433). Owner approved Analytical Edition — Graphite & Midnight Blue and Solid Active; candidate palette, CSS, catalog and regression tests updated. Manual and new CI acceptance pending. No consumer changes.

2026-12-01 — PR #24 merged; main static/browser CI and Pages deployment passed (46628004476 / 46628002883). Owner approved lighter Light surface-subtle #EFF0F3 globally. Candidate QA pending.

2026-12-01 — PR #25 merged; main CI and Pages passed (46629285343 / 46629284369). Owner requested two named text fonts and strict reference conformity; normalization candidate and regression checks added. CI/manual review pending.

2026-12-01 — PR #26 merged; CI and Pages passed (46630595227 / 46630593452). Owner approved Inactive Module reference state; candidate tests pending.

2026-12-01 — PR #27 merged; CI/Pages passed (46631731165 / 46631728868). Owner approved responsive desktop rail and mobile Burger, 16px icons, 9+ badge and account-scoped preference. Implementation candidate; new CI and visual review pending.

2026-12-01 — PR #29 merged, Pages succeeded (46634917153); static job passed, browser run 46634918652: 76 passed, 8 failed (mobile focus after fragment navigation; Firefox hover visibility). Owner approved 112px expanded rail, adaptive label sizing and internal toggle after nav. Candidate addresses these errors; CI pending.

2026-12-01 — PR #30 merged at 7826785; Pages passed (46636556271), all 84 browser tests passed, static validator failed on unregistered runtime rail-label-width (46636558986). Candidate registers the token and alias without changing visual behavior. CI pending.

2026-12-01 — PR #31 head CI passed (46637812318, 46637801478); notification and Unseen candidate builds on its token fix. New CI pending.


2026-12-01 — PR #34 merged (102/102 browser tests); PR #35 merged (CI 46649624862 passed); PR #36 CI 46650345505 passed before merge conflict. Reconciled notification and theme changes in a new combined Glass preview branch; new CI and visual review pending.

2026-12-01 — Integrated PR #37 initial CI 46651566797: static passed, browser 116/120 passed; four Glass alpha failures in Firefox/WebKit. Candidate simplifies color mix and reduced-transparency media handling, checks computed CSS alpha directly, and uses canonical compact single-column Data Grid in the recent notification popup with whole-cell native link and shared Новое badge. Combined CI, visual inspection and Pages publication pending. Midnight Depth artwork and performance acceptance remain outstanding.

2026-12-01 — CI 46653138264: static passed, browser 108/120; prior Glass errors resolved, twelve failures from ambiguous row selectors after popup Data Grid introduction. Scoped selectors and cross-view synchronization assertions added. Centralized Glass policy in components/glass.css across Compact, Classic and component catalog; added shared appearance bridge and family regressions. New CI pending. No release/consumer synchronization.


### Full-width Data Table and adaptive notification popup — current revision
Do not cap table/frame width to 32rem or 64rem. Keep full row surfaces, headers and dividers. On wide containers (48rem or wider), sparse two/three-column Narrow grids group content into the leading half; normal cell spacing and numeric alignment remain. At smaller widths use the full available data area; long data wraps or scrolls without clipping. Dense grids use normal column distribution. A two-column split of the record list is not the default; it would require an explicit layout decision preserving reading order. Only the notification popup is Compact / Border 0 / no header. The full Notification Center retains Compact with normal borders and header. Popup width follows widest title or metadata line, minimum 330px when viewport permits, maximum viewport minus 16px; long messages wrap at the limit. Reposition on size changes. Dot-only Unseen unchanged. New candidate CI and Pages pending.


### Glass wallpaper collections — approved integration contract
Only Glass mode loads a wallpaper. The nested System Theme panel reveals a left/right cyclic selector only when Glass is enabled. Midnight Depth (`midnight`) is the migration/default collection; Prism Glass (`prism`) is the alternative. Persist `wallpaper` independently in the existing account-scoped preferences; retain it in Solid, across reloads and synchronized storage updates. Use the resolved body Light/Dark state, including live Auto changes, to select the matching member of the chosen pair. Classic and catalog share the demo collection preference. Only the current resolved wallpaper is requested; the preview reuses the same CSS URL. Preserve 94% surface opacity, 12px blur on shell and transient overlays only, opaque controls and grids, no background animation. Reduced transparency and unsupported CSS fall back to Solid. The full Notification Center is a content card (no backdrop blur), not a temporary overlay. The four owner-supplied images are prepared as 1920×1080 WebP files in `assets/glass/` (`midnight-depth-light.webp`, `midnight-depth-dark.webp`, `prism-glass-light.webp`, `prism-glass-dark.webp`). Switcher merged in #42, blur in #43, original binary assets restored to main in #44. Static CI passed; browser CI #44: 145/147, two WebKit filter assertions failed; candidate adds prefixed CSS and computed-style compatibility. Pages and visual/performance acceptance pending. Static checks deliberately fail if a required file is absent. No release/consumer synchronization.


### Glass wallpaper softening — current revision
Use `--umds-glass-wallpaper-blur: 16px` (with legacy alias) as the default for all four wallpapers. A single fixed, isolated background pseudo-element uses CSS filter blur, overscanned by three blur radii to prevent translucent edges. Body/content/text and original wallpaper files remain unchanged by the filter; selector thumbnails remain sharp for identification. No animated filter, no per-component wallpaper blur. Existing surface alpha 0.94 and overlay backdrop blur 12px are independent and unchanged. Solid and reduced-transparency fallback remove the wallpaper layer. Performance and visual acceptance pending; tune the token after review. All four uploaded WebP assets verified present on main.


### Analytical Dashboard, Notification Center and preference container — owner-approved revision
The canonical dashboard (`index.html`, byte-identical `compact.html`) composes the existing UMDS components into a monitoring demo: KPI cards (128 total objects, 112 active, 11 initially unseen events, 99.8% availability), Sparkline/Area/Donut/Bar charts with shared charts.js, status badges, object search/status filter, progress indicators, existing object/file registers and full notification center. Donut statuses sum to 128 (112 active, 10 waiting, 6 maintenance); the registry is an illustrative three-record subset. Unseen KPI follows the demo event state; attention remains separate. No real telemetry or backend; do not imply all objects are listed. Date picker, pagination, and file preview are not added to this dashboard revision; remain available in Components. Sidebar/mobile bell opens Notification Center. The popup and catalog specimen use the common notification-center.css row presentation, Compact Border 0 table without header, dot-only novelty and a decorative right chevron; the entire row activates, no separate Open button. Header ellipsis opens a nested context menu with the sole mass Seen command «Прочитать всё»; X closes. Escape first closes the nested menu, then popup; restore focus. Full center retains header and borders. Catalog has independent specimen state, not shared account events. System Theme panel uses the canonical essentials.css Switch (`umds-switch`, native checkbox role=switch) and two native Radio Groups (`umds-radio-group`) inside one bordered preference container, with dividers; no radio button-like background. Glass-only wallpaper selector and account-scoped immediate persistence unchanged. WebKit filter prefix and computed-property compatibility included; no relaxation of required 16px wallpaper blur. Visual acceptance: six theme/appearance combinations at 390 and 1440px, screenshot attachments for dashboard and notification popup, manual inspection of preferences, data tables, keyboard, contrast, mobile and performance. CI and Pages must be verified before acceptance; no release or downstream consumer sync.


## Responsive rework — Stage 1 audit (2026-12-01)
Inspected shell, base, catalog, charts, basics, advanced, structural, files, system, interaction, patterns, essentials, dashboard, tokens, browser logs. Root causes: unbounded SVG height proportional to width; Dashboard full-width stacked cards and auto-fit KPIs stretch into giant panels; catalog constrained to 1400px and fixed 2-column forms; sparse Data Grid leading-half rule alone does not allocate page space; sidebar measures footer labels as if primary links; floating panels use inconsistent padding and anchoring; wallpaper pseudo-element computed filter unresolved on WebKit. Current forms/pickers/progress/file previews use full-width children and need bounded parent composition, not arbitrary shrinkage. Component inventory audit is source-based; no all-component render acceptance yet. Keep typography preference independent of viewport, native controls, full grid frames, semantic states, wallpaper files. Next: responsive foundations and page composition; then rail, notification, preference panels, regression/manifest. Update this checkpoint at every global stage. No merge or release until CI verified.

## Responsive rework — Stage 2 foundations and workspace grid
Added 12 canonical responsive layout/floating tokens and compatibility aliases. Dashboard uses container-query 1/2/3/4 tracks at available main width 44/72/100rem, workspace ceiling 160rem; overview spans all tracks, reports/objects/notifications span two when possible. Charts no longer scale with viewport: measured plot coordinates, 14rem block size, 4rem sparkline, 40rem plot width ceiling, observer redraw on measured dimension changes. Catalog workspace widens to 160rem, component sample panels reflow, fields max 28rem and long text 80ch. Native data grids retain full local frame, no changed typography scale. Classic compatibility not redesigned; shared chart changes apply where mounted. Code committed; actual browser/visual validation pending. Stage 3 will move notification trigger and standardize navigation/overlays; do not merge yet.

## Responsive rework — Stage 3 rail, floating surfaces and wallpaper layer
Desktop bell removed from Sidebar, fixed in top-right at page title level, mobile header bell retained. Only visible trigger is used; attention semantics unchanged. Rail width measures primary navigation only, tablet 96–112px, desktop 112–160px, collapsed 56px, no width transition. Notification popup anchors below active bell, 330–480px when space permits, clamps to viewport and scrolls the feed independently. Profile/theme panel uses 330px desktop preferred width, mobile drawer width, shared 12px padding and compact 32px radio/switch rows on desktop, 44px on mobile/coarse pointers; redundant inner frame removed, groups/dividers retained. Glass wallpaper uses a real isolated aria-hidden element in all demos instead of the pseudo-element; original 16px filter and fallback remain. These changes address observed failures but CI has not yet run. Next: adapt tests to new contract and verify source integrity, then remaining component-specific visual review and manifest rewrite.

## Responsive rework — Stage 4 catalog composition and regression matrix
Catalog now uses one column on small viewports, two specimen tracks from 90rem viewport, three from 126rem; dense foundation/typography/data/chart/pattern sections span all tracks. Controls, structural components, file preview and empty/error surfaces have bounded readable measures; large tables keep local scroll. Shared notification popup tokens applied in catalog, positioned below or above trigger as space permits. Geometry checks target all 31 catalog section containers at 320–3840 CSS px, three font sizes at 320/1440/3840 in both themes, dashboard track counts, fixed-height charts, bell on scroll, plus six appearance screenshot variants at 390/1440/3440. These are authored tests, not passing results. Static source spot-check 192/192 tokens/aliases, no duplicate IDs, dashboard/compact identical; full CI and manual per-component visual review still required. Next: consolidate manifest candidate and open CI PR.
