# CURRENT — Universal Monitoring Design System Kit

**Checkpoint:** 2026-12-01  
**Release:** v1.1 RC — Analytical Edition; Glass preview candidate for Pages testing, final wallpaper pending.  
**Baseline:** main `71843ad80ad617f2ec9d7adddbcc7af4c6fc8950` (before this documentation checkpoint).

## 1. Repository and validation status

- PR #31 — runtime rail-label-width token and legacy alias: merged.
- PR #32 — module activity, Notification Center and initial Unseen specimens: merged.
- PR #31 head CI runs 46637812318 / 46637801478 passed; PR #32 head CI runs 46638663565 / 46638653220 passed.
- Main CI [46644049983](https://github.com/eznzz/UMDS-kit/actions/runs/46644049983): in_progress at checkpoint. Jobs: static: success; browser: in_progress.
- Main Pages deployment [46644048307](https://github.com/eznzz/UMDS-kit/actions/runs/46644048307): success.
- No stable release, production migration or consumer synchronization approved.
- Implementation candidate in `fix/compact-personalization-popovers`; review and CI required. Main baseline CI 46644049983 completed successfully (static and browser).

## 2. Existing canonical foundations

Framework-free HTML/CSS/JS; UMDS namespace and compatibility aliases. Compact Shell is canonical; Classic compatibility only. One Data Grid family. Inter / Arial / generic sans-serif; Font Awesome Free 6.5.2 for icons only. Strict reference conformity applies to all components and products. Graphite & Midnight Blue, Light/Dark, Solid Primary active navigation. Light subtle surface #EFF0F3, Dark #242831. Existing weights and spacing preserved. No decorative borders/shadows in Solid shell.

Desktop ≥768px: expanded rail minimum 112px, measure actual active label font and padding, round to 4px, cap min(240px,40vw), wrap rather than shrink. Collapsed 56px; 16px glyphs; 36px internal collapse control below navigation. Mobile ≤767px: 56px header, 44px Burger, drawer up to 264px/85vw, row height ≥48px; desktop preference retained. Disabled modules visible without click, focus, active state or count.

## 3. Activity and Notification Center — approved final contract

Merged PR #32 implements independent module counts, separated desktop notification area above profile, mobile header bell, filters and initial linked Unseen specimens. Its individual viewed buttons and earlier notification layout are **superseded by the following approved requirements**, pending implementation.

- Per-module count = unseen authorized events; attention count = outstanding actionable alerts, not total unseen. Primary/on-primary module badges, inverted for active navigation; destructive/on-destructive attention badge. 10/600/14, minimum 14px, 1–9 exact, 9+ for ≥10, hidden at zero, exact accessible count. Close to 16px icons, no clipping.
- Mobile bell on right of header; Burger has no badge. Desktop separate notification area above profile, after collapse control and spacer. No duplicate destinations with inconsistent state.
- Notification Center has popup feed and full section, filters by module/status/severity, actionable and ordinary activity. Opening center or module does not clear counts.
- Notification rows in both views are a single accessible navigation target. No separate Acknowledge or Go to section buttons in the feed. Activating a row opens its destination and marks only that event Seen after successful opening; acknowledgment/resolution remain independent business actions outside the feed. The demo routes to existing module sections; real hosts must wait for successful entity/detail loading when available.
- Sole mass Seen action: “Отметить все просмотренными” inside Notification Center popup overflow menu. Applies to all authorized events existing at command snapshot, including across modules; later arrivals stay Unseen. No bulk/individual Seen buttons in sections, no per-item Context Menu Seen action, no manual reset to Unseen.
- Activate informational item by click/tap/keyboard; if detail exists, mark Seen only after successful content opening/loading; if no detail, deliberate activation of item itself marks Seen. Hover, focus, scroll, checkbox selection, opening a section or tab alone, failed loads and unrelated nested controls do not mark Seen. Accordion opening after content load; tree expansion alone does not clear descendants. Preserve keyboard access.
- Seen, Acknowledged, Resolved independent; viewing never acknowledges or resolves. Acknowledgment reduces outstanding attention, not unseen count unless actual viewing independently occurred. Significant new version creates new unseen event; no arbitrary repeated polling events.
- Host-authoritative account-scoped state: user_id, module_id, entity_id, event_id, event_version, seen_at, acknowledged_at, resolved_at; deduplicate and enforce permissions server-side. Synchronize counts and all linked instances. Browser demo is not a backend.

## 4. Universal Seen / Unseen — approved final visual contract

Canonical semantic tokens: --umds-color-unseen-marker (#30476D Light / #A0B7E0 Dark), --umds-unseen-marker-size (6px). The old --umds-color-unseen-bg remains a deprecated surface alias and is not applied. Use one canonical attribute contract; reconcile existing data-umds-unseen with proposed data-umds-seen during implementation, without competing sources of truth.

Dot-only Unseen: reserve a 16px leading slot inside the name cell, after normal cell padding. Seen and Unseen share identical surface and geometry. Use accessible name Новое on the dot. For lists, cards and other titled information items use the same leading marker without fill. Preserve business status, selection and focus independently.

Apply to Data Grid, List, Tree row, File Item, Event Log, Timeline, Notification Item, Card, KPI Card, Accordion header; Tabs and Sidebar use counts/markers; Charts show new data-version marker without changing data colors. Controls are not information items. Provide Seen/Unseen specimens and regression checks for every applicable family.

## 5. Typography — approved, pending implementation

Three scales: Small / Standard / Large. Existing sizes become Large. Standard for new accounts; migrate existing preferences without silently shrinking current Large. Token overrides in rem, no global zoom, transform scale or root font-size lock. Same approved weights; browser zoom remains supported.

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

Fixed: branding, avatar text, 32px avatar, icons, 10/600/14 nav counts, 6px Unseen marker, 16/24 mobile Input, 44px touch targets and rail minima. 10px only approved compact auxiliary roles; data body ≥12px. Remeasure rail on scale changes. Update typography Constitution exception and computed-style checks.

## 6. System Theme Settings — approved, pending implementation

New nested “Системная тема” section in profile menu with back navigation; replaces standalone dark-theme switch. Color radio choices Светлая / Тёмная / Автоматически, independent “Режим стекла” switch, font choice Мелкий / Стандартный / Крупный. Immediate application, no Save button. Native accessible controls, visible focus, keyboard navigation, mobile fit and Escape behavior.

Canonical preferences: theme light/dark/auto; appearance solid/glass; typography small/standard/large. Defaults auto, solid, standard for new users; preserve existing explicit theme/size preferences. Auto follows prefers-color-scheme live. Host persists per account; browser cache only local acceleration. Test account changes, storage failures, reload, cross-tab sync and system theme changes. 18 preference combinations, 12 resolved visual combinations.

## 7. Glass Edition — approved, pending implementation

Final approved wallpaper pair: Midnight Depth, second generated pair based on owner-supplied glass reference, with matching composition and light/dark color treatment (not guaranteed pixel-identical). Source renders were 1672×941; prepare exact 1920×1080 WebP, target ≤350 KB each, no text/logos, local assets, load only current Glass theme. Approved source images must be recovered from the conversation and verified; not yet committed. Do not substitute earlier rejected pair.

- --umds-glass-opacity: 0.94; background alpha only, never entire element opacity. Same in both themes.
- Blur 12px only limited Sidebar, Mobile Header, Notification Center, Dropdown/Popover surfaces. No per-row/per-card/nested blur. Content Card, KPI Card and Modal use 94% surface without blur. Static subtle optical edge highlight only in Glass.
- Data Grid, Input/Select, Active/Selected, text, icons and data colors stay fully opaque. Preserve semantic colors and contrast on actual composited surfaces.
- No animated background or filter, WebGL/Canvas effects, excessive compositing layers. Use static artwork; fallback opaque Solid when blur unsupported or reduced transparency requested; consider preblurred assets if measurements require.
- Performance targets, not measured results: 60 FPS where hardware supports, ≤5% FPS regression vs Solid on representative same-device workloads, 16.67ms frame budget at 60Hz. Compare large grid scrolling, live charts, notification popup, resize and mobile drawer; inspect frame timing and contrast. Do not claim target achieved without evidence.

## 8. Next implementation and release gate

Implement the approved final Seen/Unseen contract and personalization package in a new feature PR from current main (number assigned by GitHub; #33 was anticipated before this checkpoint). Update shared tokens/aliases, runtime and catalog, approved artwork, Constitution, foundations/typography/components/compact-shell/integration/QA documentation, CHANGELOG and CURRENT. Preserve legacy compatibility and existing regression tests. Add static and browser tests for state semantics, all scales/themes/styles, device widths, focus, contrast and preference isolation. Run CI; manually inspect rendered Light/Dark Glass screenshots and physical device/AT behavior; benchmark FPS before acceptance. No stable tag and no consumer sync until explicit approval. Consumer eznzz/ui-monitoring-project remains unchanged in this checkpoint.

## 9. Personalization candidate — QA pending

- Profile duplicates removed; nested personal data (demo) and system theme panels.
- Account-scoped browser preferences and live OS auto mode; Small/Standard/Large tokens; rail remeasurement.
- Desktop/mobile notification popup with independent attention and Seen counts, full-center link, overflow mass Seen command and item activation. Existing demo records remain illustrative and in-memory; host persistence, permissions and full universal specimen coverage are pending.
- Glass preview control enabled; approved Midnight Depth artwork is still missing. Temporary preview uses existing semantic palette only; no substitute wallpaper or performance claims.
- Canonical and compatibility dashboard HTML synchronized; token aliases registered; browser regressions updated for the new contract. CI and visual acceptance pending; no release or consumer synchronization.

## 10. Prior checkpoint history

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


### Shared Glass appearance contract — preview
`components/glass.css` is the single appearance policy, loaded after component styles. Solid is the default; `body[data-umds-appearance=glass]` opts in. Surface families: shell and temporary dropdown/popover/notification/context overlays 94% alpha and 12px backdrop blur; cards/KPIs/chart panels/dialogs 94% alpha without blur; controls, grids, plot surfaces, business statuses, selected/active and badges stay opaque or retain their native semantic styling. No nested blur, element opacity or animated filters. New components use the appropriate existing family or `data-umds-glass-surface="overlay|card|solid"`. Reduced transparency and unsupported CSS fall back to Solid. Preview uses only the semantic palette gradient; approved Midnight Depth artwork and performance/contrast acceptance are still pending. Catalog/Classic share demo appearance; production persistence belongs to the host.


### Data Grid default for structured records
All enumerated section datasets (notifications, files, locations, people, objects, reports, logs and other records) use the existing canonical Data Grid by default. Use native table semantics, semantic headers, density tokens, managed scroll, and shared Seen/Unseen state. Compact popups may use a single composite column; do not introduce a second table family or card-mode default. Navigation, form choices, KPI summaries and non-tabular explanatory content retain their canonical components. Charts retain a Data Grid text equivalent. Dashboard records are fictional; host owns real data and permissions.

2026-12-01 — CI 46654879709: static passed; 122/126 browser tests passed, four WebKit Glass blur failures. Candidate restores direct prefixed/unprefixed blur and checks both computed properties. Dashboard now uses Data Grid for full notification center, files and chart equivalent; five file records share existing event state. New regressions added. CI and Pages visual acceptance pending; no stable release or consumer sync.


### Dashboard grid formatting and notification actions
All dashboard data tables use the shared `umds-data-scroll` frame and `umds-data-grid` geometry. Notification popup and full center use `data-density="compact"` (32px minimum rows, 4px vertical padding, compact data type); multiline content and touch targets may expand rows. The overflow action is a nested floating menu within the notification popup, not a row in the feed. Escape first closes the nested menu, then the notification popup; focus returns to the corresponding trigger. Mass Seen remains independent of outstanding attention. Candidate requires CI and visual review.


2026-12-01 — Prior softened Unseen backgrounds and visible badges are superseded by dot-only novelty.


Superseded: the separate Новое column is removed; use the dot-only contract below.


### Data Table: responsive measure, borders and novelty (owner revision)
Canonical Data Grid / Data Table keeps semantic table markup and density independent from layout. Use a shared scroll frame (`umds-data-scroll`; legacy `table-scroll`). Narrow (`data-width="narrow"`, max 32rem) for one to three short columns; Default (max 64rem) for ordinary registers; Full (`data-width="full"`) only when justified by dense analytical data, or constrained popup width. Width never exceeds the available container; align to inline start, keep numeric values aligned at inline end, allow long text to wrap and use managed horizontal overflow when needed. Do not stretch sparse records across a large screen. Notification popup and full center use Compact and `data-border="0"` on frame and table: no outer frame or cell borders. Other grids preserve functional borders. For any unseen record, use a 6px semantic dot before the name inside `.umds-data-name` (16px reserved slot in addition to standard padding), accessible label Новое; hide on Seen without shifting the text. No separate novelty column, visible novelty badge, row/card fill, shadow or glow. Business status badges, hover, focus, active and selected styles are independent. Retain legacy tokens/classes only for compatibility, not for novelty rendering. Candidate CI and visual review pending.

Single-column notification Data Tables (popup and full center) omit the redundant visible column header entirely; retain a descriptive accessible table name and surrounding section headings. Other data tables retain semantic column headers.
