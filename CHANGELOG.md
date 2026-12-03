# Changelog

## Version checkpoints and history policy

Owner proposal: use immutable approved version checkpoints instead of accumulating intermediate development narratives in active documentation. Main remains the sole active canonical branch. Each separately owner-approved version must pin an exact main commit via a Git tag and GitHub Release, record the test/deployment/visual evidence and preserve a restorable source snapshot. Never move an approved tag; corrections receive a new version. Use semantic versioning (major incompatible, minor compatible feature, patch compatible fix). A release checkpoint is not a substitute for an independent backup of repository and any external data. Historical PR/commit evidence stays in Git; active documents can be condensed after recording the approved checkpoint. Do not rewrite Git history or delete tags/releases. Delete obsolete branches only after confirming their contents are retained and obtaining explicit approval for cleanup. The initial version number and checkpoint SHA require a separate owner decision; do not infer a stable release from component acceptance.


## Unreleased — Global Component Conformity (owner accepted)

- Main-first policy: main is the sole active canonical branch; prior candidate branches and reports are historical.
- Shared KPI markup and styles, global text/Hint foundation, tokenized spacing corrections and cross-page Inter/geometry regression checks accepted by owner.
- No stable tag; current CI and real font delivery verification remain separate gates.


## Unreleased — PR #56 visual refinement (candidate)

- Pietra wallpaper indicator, single catalog theme selector, canonical Dashboard link and content footer.
- Independent Sparkline tile, dynamic Skyline repacking regression coverage, shared desktop rail geometry and profile inset symmetry.
- Contextual Side Sheet trigger accessibility, reduced-motion-aware entrance/exit, native modality retained until exit completes.
- Canonical form Switch, accessible field errors, busy state and simulated persistence; prevent submission during exit.
- Exact head `1b13f55f539f57ceaa3bb16e771134c9cabb5056`: static PASS, Core 258/261, Candidate 78/78, Published 66/66 (production only). Switch interaction correction pending CI; no stable release or merge.


## PR #55 — merged 2026-12-02 (RC, no stable tag)

- Mobile header and Burger static Liquid Glass; native contextual Side Sheet with guarded discard, simulated create/edit/history, conflict and uncertain-write handling; VDMS read-only methodology.
- Skyline cache reset before track measurement, effective viewport and typography matrix, preserved compact chart contract.
- Pietra Noctis grayscale Light/Dark 3840×2160 SVG pair and wallpaper cycling.
- Independent exact-head Candidate Visual workflow, without replacing published Pages checks.

PR #55 merged into main at `cf49ab563b19f418ae358488f3261a9fb40041ba` on 2026-12-02 with owner approval. Exact pre-merge head `e4a35b54d8fb63c689018a23481481e4444e879e`: [Foundations/Core Browser](https://github.com/eznzz/UMDS-kit/actions/runs/46876413622) static PASS and 243/243; [Candidate Visual](https://github.com/eznzz/UMDS-kit/actions/runs/46876413653) 78/78; [Published Pages](https://github.com/eznzz/UMDS-kit/actions/runs/46876413879) 66/66 (pre-merge production only). Total 387/387. No stable release or consumer certification implied.

Post-merge acceptance remains open: verify published deployment of the merged revision; manually inspect candidate/published screenshots; native browser zoom 80–200% (effective viewport tests are not native zoom); compare Liquid Glass performance against `7c627398d8738e28b700c721c14a1919f442f7a1`; verify original Midnight Depth upscale and physical-device rendering. Owner approved merge before these checks. Keep Skyline frozen unless a defect is demonstrated.

## Unreleased — Browser regression fixes
- Make Liquid detached-tile radius rules win over the Unified content-sheet radius declaration.
- Set an explicit Large typography fixture for the canonical role-reference test and cover Small, Standard and Large preference scales independently.

## Unreleased — Manifest typography and KPI catalog specimens
- Bind chart KPI cards explicitly to the canonical `--umds-font-body` stack and the label/KPI/caption role tokens. Add the four Dashboard KPI data cards to Components and verify data parity and computed typography in browser/static checks.

## Unreleased — v1.2 RC Liquid & Motion composition
- Add independent Liquid Glass preference and bounded live backdrop material with Solid fallback; retain Optical and Solid.
- Animate mobile drawer and temporary surfaces with reduced-motion fallback.
- Pack Dashboard/catalog rows by measured natural heights without dense reordering; Sidebar-style catalog navigation and shared native Select labels.
- Add unified Dashboard workspace and unified catalog view without duplicating canonical markup. Candidate CI and manual acceptance pending.

### Unreleased — Responsive Analytical Edition
- Bounded workspace and 1–4 Dashboard tracks; catalog specimens reflow across 1–3 tracks; chart plot geometry no longer grows proportionally with monitor width.
- Desktop Notification Center moved from rail to fixed upper-right title level, popup and preferences standardized with shared floating dimensions; bounded tablet/desktop rail.
- Replace Glass runtime filters altogether with offline-softened raster assets and static alpha surfaces; floating interaction surfaces are opaque; preserve original art and native badge states. Remove remaining sidebar notification styles.
- Expanded responsive test matrix through 3840 CSS px, all 31 catalog section containers, three typography sizes and six visual modes. Recreated constitution and audit documentation; candidate CI and manual acceptance pending.

## Unreleased — Glass cascade regression fix

- Fix catalog Notification Feed cascade: the transparent popup feed exception follows the equally specific nested Data Grid rule; reduced-transparency fallback remains opaque and full-center tables retain inherited neutral material. Prior CI 180/186; six identical catalog feed failures. All existing tests unchanged; new CI and manual acceptance pending.

- Fix floating overlay material cascade (90% rather than 78%); retain transparent notification feeds and 32% regular nested Data Grid surfaces. Correct ambiguous first-table test locator, retain existing assertions and add explicit feed material checks. Keep Solid/reduced-transparency fallback and canonical tokens unchanged. Prior CI 174/186; candidate CI and manual acceptance pending.

## Unreleased — Inherited Glass, canonical Select and uniform KPI

- Optical Glass material applies to Sidebar, shell headers, footer, informational cards, notification triggers and floating Notification Center, profile, menus and dialogs. Top-level rail uses 76% tint, information cards/footer/desktop bell 78%, floating overlays 90% with rim and temporary overlay shadow. Nested neutral surfaces inherit 32% surface tint, inputs 65%, disabled inputs 80%; chart wrappers and notification feed backgrounds are transparent to avoid redundant stacking. Preserve text opacity, semantic primary/status/selection/error/focus colors and explicit Solid islands. Native Select option lists remain opaque for platform legibility; no live filters. Reduced-transparency fallback remains opaque. Optical parameters are provisional until rendered contrast and visual acceptance.
- Use `select.umds-select` and shared `components/select.css` for every native Select, including form and Data Grid filters, density, error and disabled specimens. Shared 40px Desktop / 44px mobile/coarse minimum height, 12px start and 40px end padding, 16px theme-aware chevron, visible focus/error/disabled and forced-colors native fallback. Native value/change events and platform option list retained. Dashboard short filter fields capped at 16rem and wrap; mobile can fill available width. Dashboard KPI group is uniform text-only (four cards, equal row heights); Sparkline is a separate catalog specimen, not selectively added to Dashboard KPIs.

## Unreleased — Data-aware charts and Optical Glass cascade

- Compact plots for up to six categories, full-width trends with fixed 224px plot height, and explicit width selection. Preserve Data Grid width and accessibility.
- Fix merged Optical Glass rail specificity regression (76% rather than 78% tint); last CI 174/180, new candidate pending.

## Unreleased — Optical Glass material

- Replace near-opaque 94% shell and card surfaces with 76%/78% optical tint, 32% nested KPI tint, directional gradient and inset rim. No live filters or actual refraction; preserve static artwork, opaque menus and data surfaces. Visual acceptance pending.

## Unreleased — Activity and Notification Center
- Independent module activity and actionable attention counters, separate desktop/mobile access, filters, and universal Unseen specimen in grid and file card.

## Unreleased — Runtime rail token registration
- Register rail-label-width with expanded-width default and legacy alias; retain static validation and existing visual behavior.

## Unreleased — Desktop navigation refinement
- Expand rail to 112px minimum, measure label widths for localization, replace external hover toggle with permanent internal muted control after navigation. Restore all-glyph regression check and address mobile fragment focus and hover-dependent test failures. CI pending.

## Unreleased — Responsive navigation
- Desktop 98/56px rail, hover/focus edge toggle, 16px icons, account-scoped cached preference; mobile Burger drawer; notification badge 10px with 9+ cap and exact accessible count. Update normative docs and regression tests.

## Unreleased — Inactive Module
- Add a noninteractive, visually subdued navigation placeholder with dedicated theme token, canonical Dashboard specimen, normative behavior and regression tests. Existing enabled/active states and typography unchanged.

## Unreleased — Typography normalization
- Restrict text stack to Inter and Arial, generic sans-serif last; retain icon-only Font Awesome. Deprecate mono token as read alias. Normalize component typography, add named profile/rail/brand roles and numeric-cell contract. Add strict reference governance, catalog samples and regression tests. CI/manual review pending.

## Unreleased — Light surface refinement
- Light surface-subtle #E9EBEF → #EFF0F3 globally, including Compact Sidebar and KPI tiles; preserve Dark and other tokens. Update catalog, docs and computed-style tests.

## Unreleased — Analytical Edition
- Replace the Minimal Enterprise palette with Graphite & Midnight Blue; retain approved typography and geometry. Compact Sidebar uses Solid Active, monochrome identity and muted inactive icons; add state contrast and navigation regressions. Record decision-intelligence purpose and analytical data semantics in normative documentation. Keep semantic status colors and public contracts. No consumer synchronization or stable tag.

## Unreleased — Minimal Enterprise
- Apply owner-approved neutral palette, reduced secondary typography weights, neutral KPIs and inactive navigation icons. Add functional control-border token and alias; preserve Primary, semantic colors, geometry and 98px rail. Add contrast and computed style regression checks. Manual visual review pending.

## Unreleased — Compact Shell
- Standardize Compact Sidebar at 98 CSS px in both themes and all viewport widths. Remove width selector and alternate widths; extend responsive assertions. Classic remains compatibility-only.
- Add canonical compact dashboard specimen with compact left rail, bottom profile, no topbar and wrapping text footer. Reuse shared shell styles and runtime; retain Classic at classic.html for compatibility and compact.html for the prior specimen URL. Remove decorative shell and dashboard borders; preserve functional control/table boundaries. Layout accepted 2026-12-01; screenshot and device review pending. Correct Compact theme persistence test setup so reload does not overwrite the preference; verify stored value and Classic Shell persistence as well.

## Unreleased — Scope reduction
- Remove the entire Map Visualization family, its manifest, catalog, assets, dependencies, tests and active documentation at the owner's request. Core behavior and assertions retained. Prior history remains available in Git.

## Unreleased — v1.1 RC Core acceptance
- Maintain static/browser gates and report artifacts.
- Align current documentation with the approved Flat UI, typography, component catalog and acceptance policy. Visual approval and new CI evidence remain pending.

## Unreleased — v1.0 RC
- Consolidate table pagination, focus, density and semantic table variants; add Page Header and safe Confirmation pattern.
- Preserve existing dashboard shell; prevent tabbing into closed mobile sidebar.
- Add integration and QA documentation and browser smoke test suite. Stable release and consumer migration pending.

## Unreleased — v0.8.2
- Add reusable Error Page pattern and 403/404/500/503 catalog variants.

## Unreleased — v0.8.1
- Add Notification Center and Context Menu, sharing menu behavior.

## Unreleased — v0.8.0
- Add local file selection, validation and preview components with download fallback.

## Unreleased — v0.7.2
- Add standalone Accordion, Stepper and Tree View with separate demos.

## Unreleased — v0.7.1
- Add shared picker and menu primitives and four advanced control demos.

## Unreleased — v0.7.0 candidate
- Add five basic components, independent styles and helpers, catalog demos, documentation and pagination unit checks.
- Existing Data Table pagination is preserved; integration and browser/AT QA pending.

## Unreleased — foundations follow-up
- Add semantic state pairs, elevation, icon sizing, layer and density tokens; migrate common spacing and radii.
- Add catalog specimens and narrow-screen/touch safeguards without converting tables to cards.
- Add static regression checks; browser and assistive-technology QA remains pending.

## v0.6.8 candidate
- Add semantic typography roles and shared spacing, control-size and radius tokens.
- Adopt role tokens in Dashboard, catalog controls, table and chart specimens; preserve original palette and theme storage.
- Add typography catalog section, constitution, agent rules and roadmap for the approved 17 components.
- Retain CDN fonts and existing demo URLs.
- Pending: complete remaining foundations and migrate geometry, browser/AT validation, component implementation, consumer adoption.

## v0.6.5
- Existing chart catalog and KPI examples (see README).

## v1.1 RC — component conformance
- Distinguish free-text Autocomplete from list-only Combobox, allow multi-open Accordion, use Font Awesome Free notification/context icons.
- Retire separate table specimens in favor of Data Grid; retain compatibility helpers.
- Reuse canonical catalog shell, Inter, shared control roles, Data Grid. Visual acceptance pending.

- Synchronize Combobox Font Awesome chevron with disclosure state; remove misleading decorative shadow from radius specimens. Existing elevation tokens retained pending policy review.

- Adopt normative Flat UI; remove dashboard card/topbar/switch decorative shadows, retain optional overlay shadows and focus rings; legacy panel elevation resolves to none. Add visual review artifacts and acceptance gate.

### Unreleased — Glass preview integration
- Shared Glass surface policy across dashboard and component catalog, opt-in demo appearance persistence, reduced-transparency fallback and nested blur prevention.
- Scoped notification Data Grid regression assertions and shared Seen state verification.
- Final artwork and performance acceptance pending.


### Data Grid default for structured records
All enumerated section datasets (notifications, files, locations, people, objects, reports, logs and other records) use the existing canonical Data Grid by default. Use native table semantics, semantic headers, density tokens, managed scroll, and shared Seen/Unseen state. Compact popups may use a single composite column; do not introduce a second table family or card-mode default. Navigation, form choices, KPI summaries and non-tabular explanatory content retain their canonical components. Charts retain a Data Grid text equivalent. Dashboard records are fictional; host owns real data and permissions.


2026-12-01 — Prior softened Unseen backgrounds and visible badges are superseded by dot-only novelty.


### Data Table: responsive measure, borders and novelty (owner revision)
Canonical Data Grid / Data Table keeps semantic table markup and density independent from layout. Use a shared scroll frame (`umds-data-scroll`; legacy `table-scroll`). All scroll frames and row surfaces span the available container width. Narrow (`data-width="narrow"`) groups two or three short columns within the leading half on containers at least 48rem wide, without shortening the frame or dividers. Default and Full use the available width. One-column registers remain full width. Width never exceeds the available container; align to inline start, keep numeric values aligned at inline end, allow long text to wrap and use managed horizontal overflow when needed. Do not stretch sparse records across a large screen. Only the notification popup uses Compact and `data-border="0"` on frame and table, without outer or cell borders. The full Notification Center uses Compact with normal borders and a semantic Событие header. For any unseen record, use a 6px semantic dot before the name inside `.umds-data-name` (16px reserved slot in addition to standard padding), accessible label Новое; hide on Seen without shifting the text. No separate novelty column, visible novelty badge, row/card fill, shadow or glow. Business status badges, hover, focus, active and selected styles are independent. Retain legacy tokens/classes only for compatibility, not for novelty rendering. Candidate CI and visual review pending.


### Full-width Data Table and adaptive notification popup — current revision
Do not cap table/frame width to 32rem or 64rem. Keep full row surfaces, headers and dividers. On wide containers (48rem or wider), sparse two/three-column Narrow grids group content into the leading half; normal cell spacing and numeric alignment remain. At smaller widths use the full available data area; long data wraps or scrolls without clipping. Dense grids use normal column distribution. A two-column split of the record list is not the default; it would require an explicit layout decision preserving reading order. Only the notification popup is Compact / Border 0 / no header. The full Notification Center retains Compact with normal borders and header. Popup width follows widest title or metadata line, minimum 330px when viewport permits, maximum viewport minus 16px; long messages wrap at the limit. Reposition on size changes. Dot-only Unseen unchanged. New candidate CI and Pages pending.


### Glass wallpaper collections — approved integration contract
Only Glass mode loads a wallpaper. The nested System Theme panel reveals a left/right cyclic selector only when Glass is enabled. Midnight Depth (`midnight`) is the migration/default collection; Prism Glass (`prism`) is the alternative. Persist `wallpaper` independently in the existing account-scoped preferences; retain it in Solid, across reloads and synchronized storage updates. Use the resolved body Light/Dark state, including live Auto changes, to select the matching member of the chosen pair. Classic and catalog share the demo collection preference. Only the current resolved wallpaper is requested; the preview reuses the same CSS URL. Preserve 94% surface opacity, 12px blur on shell and transient overlays only, opaque controls and grids, no background animation. Reduced transparency and unsupported CSS fall back to Solid. The full Notification Center is a content card (no backdrop blur), not a temporary overlay. The four owner-supplied images are prepared as 1920×1080 WebP files in `assets/glass/` (`midnight-depth-light.webp`, `midnight-depth-dark.webp`, `prism-glass-light.webp`, `prism-glass-dark.webp`). Switcher merged in #42, blur in #43, original binary assets restored to main in #44. Static CI passed; browser CI #44: 145/147, two WebKit filter assertions failed; candidate adds prefixed CSS and computed-style compatibility. Pages and visual/performance acceptance pending. Static checks deliberately fail if a required file is absent. No release/consumer synchronization.


### Glass wallpaper softening — current revision
Use `--umds-glass-wallpaper-blur: 16px` (with legacy alias) as the default for all four wallpapers. A single fixed, isolated background pseudo-element uses CSS filter blur, overscanned by three blur radii to prevent translucent edges. Body/content/text and original wallpaper files remain unchanged by the filter; selector thumbnails remain sharp for identification. No animated filter, no per-component wallpaper blur. Existing surface alpha 0.94 and overlay backdrop blur 12px are independent and unchanged. Solid and reduced-transparency fallback remove the wallpaper layer. Performance and visual acceptance pending; tune the token after review. All four uploaded WebP assets verified present on main.


### Analytical Dashboard, Notification Center and preference container — owner-approved revision
The canonical dashboard (`index.html`, byte-identical `compact.html`) composes the existing UMDS components into a monitoring demo: KPI cards (128 total objects, 112 active, 11 initially unseen events, 99.8% availability), Sparkline/Area/Donut/Bar charts with shared charts.js, status badges, object search/status filter, progress indicators, existing object/file registers and full notification center. Donut statuses sum to 128 (112 active, 10 waiting, 6 maintenance); the registry is an illustrative three-record subset. Unseen KPI follows the demo event state; attention remains separate. No real telemetry or backend; do not imply all objects are listed. Date picker, pagination, and file preview are not added to this dashboard revision; remain available in Components. Sidebar/mobile bell opens Notification Center. The popup and catalog specimen use the common notification-center.css row presentation, Compact Border 0 table without header, dot-only novelty and a decorative right chevron; the entire row activates, no separate Open button. Header ellipsis opens a nested context menu with the sole mass Seen command «Прочитать всё»; X closes. Escape first closes the nested menu, then popup; restore focus. Full center retains header and borders. Catalog has independent specimen state, not shared account events. System Theme panel uses the canonical essentials.css Switch (`umds-switch`, native checkbox role=switch) and two native Radio Groups (`umds-radio-group`) inside one bordered preference container, with dividers; no radio button-like background. Glass-only wallpaper selector and account-scoped immediate persistence unchanged. WebKit filter prefix and computed-property compatibility included; no relaxation of required 16px wallpaper blur. Visual acceptance: six theme/appearance combinations at 390 and 1440px, screenshot attachments for dashboard and notification popup, manual inspection of preferences, data tables, keyboard, contrast, mobile and performance. CI and Pages must be verified before acceptance; no release or downstream consumer sync.

- CI #644 regression candidate: stable popup geometry, zero-duration Reduced Motion, capability-based Liquid fallback and source-ordered skyline packing; add geometry regression checks. New CI pending.

- CI #646 WebKit candidate: one capability gate, explicit unified optical sheet, computed-material and catalog regression checks; no changes to canonical parameters. CI pending.

- Fix CI #648 saturation assertion escaping; resolve Liquid filter declarations from canonical tokens, probe standard/prefixed computed values and retain original cascade positions; extend geometry to unified sheet bounds and content composition. CI pending.

- Fix Notification Popup intrinsic-width anchoring during content changes; verify immediate viewport bounds and supported backdrop-filter aliases on unified parent containers. CI pending.

- Owner-approved Unified Liquid Glass: nested cards, KPI, chart cards and Data Grid/Table use canonical 32% tint with directional highlights/inset rims on cards; preserve a single backdrop sheet, transparent plot-only wrappers/popup feeds, Solid islands and semantic states. Strengthen existing Liquid regression scenario; CI pending.

- Fix CI #658 nested material transition race: scope color-only transitions to permanent Unified surfaces, add computed-color and test-only pixel alpha diagnostics, require immediate and settled 32% and no background transition in all engines. Manifest and canonical values unchanged; CI pending.

- Owner-approved Unified Liquid Glass Edition: remove alternate appearance selectors, Optical stylesheet and softened wallpapers, default all routes to Unified, migrate stored appearance, preserve Light/Dark/Auto, technical opaque fallback and canonical material values. Replace retired appearance regressions with migration and fallback coverage. CI pending.

- Owner correction: restore single Glass switch, default Solid Light/Dark/Auto with Unified layout, optional Liquid material only; preserve legacy preferences and conditional wallpaper selection. CI pending.


## Overview and readable Liquid Glass (2026-12-03)
The former KPI component is replaced by the canonical Overview Card and fluid Overview Grid on Dashboard, Compact and Components. Overview uses shared label/value/caption roles, 24px padding (16px on narrow screens), 12px internal gap and 8px radius; the grid uses 16px gap, one/two/four equal flexible tracks at available container thresholds 432px/896px, without the bounded Tiles cap. Sparkline remains a separate Overview variant. Light Liquid tints: navigation 88%, card/control 94%, overlay 96%, wallpaper wash 55%, nested surfaces 72%; Dark retains 70/82/88%, 25% wash and 32% nested tint. Apply static tint/highlight/rim to neutral controls; preserve Primary, selected, disabled, native select arrow, checked semantics, keyboard focus and opaque fallback. Rail width transition 180ms open/150ms close; mobile 200/160ms. Catalog includes the source-derived component/token register without eyebrow. Performance changes coalesce label measurements and input filtering per animation frame; comparative browser traces and published visual acceptance remain required. No stable release or consumer synchronization implied.


## Local Inter and canonical Notification Center
Inter Variable is served from the repository under SIL OFL 1.1, with Arial fallback; no Google Fonts request is required. Numeric overview roles explicitly use normal Inter, lining/proportional numerals, and no synthesized weight. The Dashboard corner and mobile header use the Components Notification Center trigger, count, panel, actions and list classes; shell CSS supplies placement only. All Notification Center counters use theme Primary/on-primary; attention semantics and event severity remain independent. Dashboard event/Seen and acknowledgment logic remains host-specific. Actual rendered font and shared component style parity are browser-test gates.


## Owner-approved Components reference — 2026-12-03
The current Components catalog, canonical tokens and component CSS/JS are the approved visual standard. Reuse the matching component and variant across Dashboard and Compact; no local visual approximations. The catalog register records the source stylesheet/controller and usage across all three entry points. Style approval is not proof of implementation QA or a stable-release checkpoint. Foundations and Typography form one Half/Half row at available content width >=916px; below that threshold they stack. Foundation swatch, semantic and geometry grids fill the immediate panel without the ordinary local Tile cap. Overview Sparkline card and plot fill their region. Dropdown is intrinsic to its label; menu fits its entries, at least trigger width, at most 20rem and viewport-safe. Standalone Combobox is retired (use Select for constrained choice, Autocomplete for free input and MultiSelect for multiple choices); keep native/ARIA combobox semantics for accessible retained controls. Inter (self-hosted SIL OFL) and Arial (system fallback, not redistributed) are the only text families; Font Awesome Free is icon-only. No generic or alternate text family is declared. Common field presentation is implemented in forms.css; Data Grid specimens use the shared patterns.css primitive. Manual visual verification and exact revision CI remain separate acceptance gates. Consumer repositories are out of scope.


## Mandatory cross-page component conformity (owner instruction, 2026-12-03)
Components is the normative visual reference. Every change to a component requires inventory of all instances in Dashboard, Compact and Components, including dynamically rendered instances and variants. Reuse shared source, compare computed typography, colors, padding/gap, radius, border, surface, focus and state in matching variants across Light/Dark, Solid/Liquid, Small/Standard/Large and mobile/desktop. Do not approve a change based only on the catalog or declared CSS. Run static, cross-page browser and published visual checks against the exact revision; CI failure blocks acceptance. Record exceptions and uncovered instances. Hint uses 16px top and bottom margins in both standalone and grouped roles. Notification Center count uses Inter 14px/600/20px, min 20px badge; sidebar counts and notification message/title typography remain unchanged. Heading and list share the text inset. Liquid reduces paint complexity by sharp rim, isolated wallpaper, static data-grid surfaces, animation-frame-coalesced popup positioning and shared incremental chart redraw, deferred during rail motion. Preserve tint and reduced-motion/transparency preferences. Comparative FPS, frame-time and CPU measurements on target devices remain mandatory before performance acceptance; no measured improvement is claimed from source edits alone.


### Palette invariants and all-day work (owner instruction)
Wallpaper variants must not override Canvas, Surface, Surface subtle, selected, disabled input, semantic backgrounds, overlay, Liquid highlight/rim, tint, wash, or wallpaper assets. All use the original Graphite Light/Dark backgrounds; only foreground roles, interactive primary colors, focus and borders differ. Primary button fills are interactive accents, not workspace backgrounds. Aurora Breeze Dark #74BAB1 and Pietra Noctis Dark #D2D2DF are exact owner colors. Preserve semantic success/warning/error hues and use text/icons in addition to color. For long reading and data grids, prefer light polarity in a normally lit office; dark remains a user preference. Pietra is more neutral but its light dark-mode primary should be limited to small actions, not large surfaces; Aurora is more chromatic and its green-teal accent must not be used as a success-only signal. Keep static material and test actual composited contrast separately. WCAG 2.2 contrast minimum 4.5:1 for normal text and 3:1 for necessary control boundaries; no claim that color alone prevents fatigue. References: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum ; https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast ; https://pubmed.ncbi.nlm.nih.gov/17510822/ ; https://www.osha.gov/etools/computer-workstations/workstation-environment .


### Pietra Noctis — achromatic palette
Owner requests removal of lilac undertones. Primary Dark changes from #D2D2DF to #D2D2D2; Primary Light is #555555. All Pietra-specific foreground, interactive state, border and focus colors use equal RGB channels. Shared background tokens, semantic colors, Aurora and Midnight palettes, wallpaper assets and Liquid material remain unchanged.


### Pietra Noctis — neutral tonal refinement
Primary Light #454545 (was #555555); Primary Dark #DCDCDC (was #D2D2D2). Foreground text, muted, neutral borders, controls and interaction states move darker in Light and lighter in Dark. On-primary retains opposite polarity for legibility. All Pietra-specific neutral colors remain achromatic; common backgrounds, wallpaper assets, Liquid material and functional semantic colors are unchanged. Retain distinction between primary, hover and active; use the existing contrast and background-invariance tests.


### Pietra Noctis — Dark approved, Light fine tuning
Owner approves the Dark palette as of revision 7052dc6c79de2233d444ae807ad289fdcf02b43d. Freeze its complete set of neutral overrides until explicit owner direction; static test enforces exact equality. Light only: Primary #3B3B3B (was #454545), hover #2D2D2D, active #222222; slightly deepen neutral text and borders. Shared backgrounds, wallpaper assets, Liquid material and other palettes stay unchanged. Palette approval is not whole-system release or browser QA acceptance.


## Final preparation — current normative update (2026-12-03)
Pietra Noctis Light and Dark are owner-approved: Primary #3B3B3B / #DCDCDC. Both complete neutral override sets are frozen pending explicit owner direction; static regression checks enforce exact equality. All palettes inherit identical base Light/Dark backgrounds and Liquid material; functional semantic colors remain unchanged. Foundations displays Midnight Depth, Aurora Breeze, Pietra Noctis, Semantic states, then Spacing / Radius, with 24px between groups and 8px compact color specimen gap. Notification Center counter uses theme Primary/on-primary on all pages, mobile and desktop, including attention counts; retain accessible exact counts, 0/1–9/9+ behavior and event severity, and unchanged module activity badges. Notification counter typography 14/600/20, 20px minimum; no changes to message typography. Overview uses shared 24px/16px padding, 12px internal gap, 8px radius, Inter proportional lining numerals, zero tracking. See [final readiness dossier](docs/FINAL_READINESS.md) for gates; approval of a palette does not approve the whole system or authorize release tagging or consumer synchronization.


Catalog order: Buttons follows Spacing / Radius directly in the left Foundations column; Typography retains the adjacent Half region. On narrow screens the column stacks in source order. Button variants, sizes and controllers are unchanged.


Data Grid row and select-all Checkbox reuse the canonical native Checkbox indicator (17px, theme Primary accent, identical state and focus presentation), via forms.css. Text-input editor rules exclude checkbox/radio and other non-text inputs. Grid labels provide a 24px desktop / 44px mobile or coarse-pointer hit area without changing the indicator size. Preserve keyboard, disabled, checked, partial selection and selection semantics. Dashboard and Compact inherit the same shared rules; their current grids have no selection checkbox specimens.


Dashboard is the canonical shell/rail and Personal Cabinet reference for Dashboard, Compact and Components. Components uses the same markup roles, shared style.css / compact-shell.css / desktop-rail.css and script.js controller; catalog-specific links remain. Expanded 112px, collapsed 56px, shared account-scoped storage, mobile Burger/drawer, profile, System Theme, Light/Dark/Auto, Liquid/Wallpaper and typography are unified. The catalog header preference shortcuts are retired to avoid duplicate controls; Dashboard link remains in the catalog hero. Notification Center specimen remains independent in Components, not an additional shell notification feed. Exact browser parity and owner review are required; no release authorization inferred.


## Final refinement — modal, Checkbox order and Hint
All Hint variants, including grouped, retain symmetric 16px block margins; parent gaps remain independent. Native Modal Dialog and Confirmation Dialog use fixed viewport inset and auto margins (Side Sheet remains right-aligned). Catalog order is Foundations → Buttons → Checkbox → Typography → remaining sections in DOM order; navigation follows the exact source sequence.


### Owner-authorized Legacy Cleanup and catalog sequence
VMS namespace cleanup is owner-authorized: remove tokens/legacy-vms.css (220 CSS aliases) and the six obsolete browser global API aliases. Canonical UMDS token names, component classes, public UMDS APIs and CommonJS exports remain unchanged. The only runtime exception is the isolated, idempotent preference migration in script.js: copy a valid retired theme value only if the canonical theme key is absent, then remove the retired key; existing account preferences retain precedence. Never write the retired key or introduce new compatibility aliases. Old releases remain recoverable in Git; consumers must update imports and identifiers atomically and remain pinned until separately authorized. No consumer repository changed; available organization code search returned no matches for the retired stylesheet, which is not an exhaustive dependency audit. Require exact-revision static/browser/Pages and owner visual evidence before Final.
Catalog order: Typography (left) and Foundations (right) form the first pair of Half regions. Buttons and Checkbox form the next independent pair, followed by Text Fields and Select. On narrow containers each row stacks in source order. The menu follows the exact section source sequence. Foundations contains palettes, semantic states and Spacing / Radius only.


## Performance optimization phase 1
Baseline frozen at 6ccc572618b87bb3afcb5619b054c0766293e7c9 (not a release tag). All external application scripts are discovered in head and deferred in dependency order; identical shared URLs permit cross-page cache reuse. Early account preference bootstrap precedes visible markup; the live controller remains authoritative. Charts inherit theme tokens through SVG CSS values and only rebuild on actual geometry changes. Removed obsolete Canvas rail-label measurements because 112/56px widths are fixed; animation geometry and material unchanged. Repair retired catalog selector in manual benchmark. No visual tokens, typography, icon shapes, layout endpoints or Liquid material changed. Source-level reduction is verified by static checks; measured LCP, frame intervals and device performance remain pending. Font/icon subset, bundles, lazy rendering and FLIP require controlled comparison and visual verification before activation.


### Automated diagnostic comparison (phase 1)
Performance comparison CI now pins the pre-optimization baseline 6ccc572618b87bb3afcb5619b054c0766293e7c9 and exact candidate GitHub SHA. Its independent headless Chromium runner records 64 samples (390/1440px, Dashboard/Components, Light/Dark, Solid/Liquid, Pietra wallpaper, two alternating repetitions per revision); cold and repeat navigation, FCP, observed LCP/CLS session, navigation timings, local transfer/decoded bytes, DOM count, external resources and scripted scroll rAF P95/FPS/long tasks. Report JSON is retained as a workflow artifact, with errors and valid sample counts. Shared CI/localhost results are diagnostic, not field INP, network-realistic or physical-device GPU evidence; no numerical improvement claimed before evidence. The full headed manual runner now accepts UMDS_BENCHMARK_APPEARANCE, UMDS_BENCHMARK_THEME and UMDS_BENCHMARK_WALLPAPER and verifies actual preferences; run separately for each desired combination, using the new baseline and exact candidate. Existing 80-sample validation remains per combination. Font/icon subset, layout containment and FLIP are deliberately deferred until baseline data and visual parity checks are available.


### Mobile drawer scrolling correction
At mobile widths the shared rail remains viewport-bounded; the navigation list is an independently scrolling flex child (min-block-size 0, overflow-y auto, native vertical touch pan, overscroll containment). Personal Cabinet footer is nonshrinking and stays accessible, including safe-area bottom padding. Lock document scrolling only while the mobile drawer is open; unlock before fragment navigation, preserving keyboard focus. Desktop widths, menu styling, palettes and material are unchanged. Test actual wheel scrolling, reachable final item, fixed footer, background scroll isolation and close/navigation across Dashboard, Compact and Components in Solid/Liquid, short and normal viewports; physical touch-device verification remains a manual gate.


### Mobile controls without a bar
Remove the shared mobile header surface and wordmark in Solid and Liquid, including reduced-transparency fallback. Preserve the sticky 56px layout reservation, existing Burger and Notification Center positions, individual button styling, drawer scrolling, focus and notification counts. Components retains its independent notification specimen. Add browser checks for transparent header, control geometry and interactions in light/dark and Solid/Liquid on the three canonical pages; desktop remains unchanged.


### Unified mobile control Glass
Mobile Notification Center shares the Burger's static Liquid material and hover tint. Make the bell's extra 1px border transparent to retain its exact dimensions without a second visible rim. Keep Solid, fallback, desktop, catalog and badge styling unchanged. Verify material parity in browser and candidate visual suites.


### Independent mobile controls and browser stabilization
Remove mobile header markup entirely; position Burger and bell independently, borderless in both materials with equal Solid surface and Liquid tint. Correct stale tests for approved light Glass opacity, exact Select inventory, canonical motion token, Foundations spacing and grouped selectors; preserve native wheel reachability checks across engines. Align catalog footer grid and active navigation icon/text color. Full CI and device review remain pending.


### Performance phase 2: local icon delivery and diagnostics
Vendor the unchanged Font Awesome Free 6.5.2 Solid font with only used glyph mappings and its upstream license. Eliminate runtime icon CDN on all three entry pages; preserve appearance and semantics. Add offline browser/source checks, exact-revision markers, external-resource counts and four-repeat CI comparisons. No Inter subsetting, bundling or lazy rendering shipped yet.

Generate experimental font subset artifacts with coverage/metrics verification; do not activate them until visual/performance comparison. Add optional synthetic mobile network/CPU diagnostic and custom baseline selection, and pin PR benchmarks to their exact head SHA.


### Immediate semantic rail selection
Remove transitions on selected rail entries so the canonical primary fill and on-primary icon/text are painted together, including WebKit during initial navigation and fragment changes. Retain hover transitions for unselected entries. Add exact token/state checks without relaxing geometry or accessibility assertions.

Activate the CI-generated 47-glyph icon subset (4,732 bytes, original retained only as a reference). Verify its hash, no full-font runtime request, and exact glyph rendering/metrics in all engines. Inter remains unmodified.


### Integrated font optimization release candidate (not released)
- Replace rejected 4,732-byte icon subset with the 8,388-byte rasterizer-compatible subset, with 47 unchanged demo mappings and 82 support codepoints. Strict three-engine parity passed in [Font candidates #4](https://github.com/eznzz/UMDS-kit/actions/runs/47031843884).
- Activate the 249,640-byte Inter subset with complementary Unicode ranges, original 352,240-byte fallback and subset-only preload on Dashboard, Compact and Components. The identical Inter asset passed [78 visual comparisons and 64 synthetic mobile samples](https://github.com/eznzz/UMDS-kit/actions/runs/47028533150). Cache keys updated. The exact integrated candidate still requires full CI, current-main comparison and target-device approval.
- Include mobile fixes from #63 and Inter tooling from #65 in the integrated #64 candidate; no main merge or stable tag. Remove temporary base64 CI transport, retain artifacts and byte-for-byte regeneration checks. No new layout or API changes.


### Release stabilization — font identity and performance record
Preserve the accepted runtime assets and visual design. Update Chromium Overview font identity assertions for the renamed Inter subset, requiring actual custom subset glyphs rather than a CSS alias or fallback; retain exact visual checks. Record integrated-candidate performance evidence and unresolved Components localhost LCP regression in [Performance acceptance](docs/PERFORMANCE_ACCEPTANCE.md). Full exact-head CI and manual release gates still required; no stable version published.
