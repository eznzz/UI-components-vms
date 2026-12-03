# Component Standards — Universal Monitoring Design System Kit

## Active component register — owner-approved workspace policy

Normative geometry and spacing: [Continuous Workspace](CONTINUOUS_WORKSPACE.md). The following is an inventory of actual catalog specimens, grouped by family; it is not a count of independently versioned APIs or an acceptance claim. There are 34 catalog sections, including foundations, documentation, compound specimens and a second Data Grid specimen section. Full/Half/Third below are recommended region spans, not assertions about current markup. I = Intrinsic, B = Bounded, F = Fluid. Individual limits apply to components, never their semantic regions. All spacing uses the shared contract; additional internal spacing is indicated below.

| Family / component | Catalog anchor | Region | Width | Formatting contract |
|---|---|---|---|---|
| Color / spacing / radius | foundations | Half + fluid foundation grid | F | swatch cluster gap 16, sample gap 8 |
| Typography / Hint | typography | Full | B 80ch/900px | role triples; standalone Hint margins 16, grouped gap-owned |
| Button | buttons | Half | I | action group gap 8/16, control S/M/L 32/40/48 |
| Text Field | inputs | Half | B 400 | label/control/help gap 8, field group 16 |
| Select | selects | Half | B 400 | same field rhythm; native disclosure |
| Checkbox | checkboxes | Third | I | labeled group gap 8, preserve touch targets |
| Data Grid | data-table | Full | F | toolbar gap 16, local scroll frame, density row 32/40/48 |
| Data Grid variants | unnamed labeled section | Full | F | same family; sparse leading columns, novelty dot |
| Tabs | tabs | Half | B 900 | tab group gap 8, content gap 16 |
| Modal Dialog | modal | Half specimen | B viewport | floating surface; header/body/actions independent |
| Side Sheet | side-sheet | Full specimen | B viewport | body groups 16, actions 24; native modality |
| Toast | toast | Third specimen | B viewport | intrinsic message, wrap, floating overlay |
| Search & Filters | essentials | Half | B fields 400 | toolbar F when associated with Data Grid; gap 16 |
| Date Range | essentials | Half | B fields 400 | gap 16 between fields, label 8 |
| Badge / Status | essentials | Third | I | inline gap 4/8 |
| Switch | essentials | Third | I | label gap 8; native checked state |
| Radio | essentials | Third | I | options gap 8; labeled group |
| Alert | essentials | Half | B 640 | internal gap 4/8, padding 12/16, no external double margin |
| Inline Validation | essentials | Half | B 400 | field help/error gap 8 |
| Tooltip | essentials | Third specimen | B viewport | anchored overlay, preserve offset and focus |
| Skeleton | essentials | Half | B parent | match represented component geometry |
| Empty State | essentials | Half | B 640 | content group 16; recovery action 24 |
| Overview Cards | charts / overview | Full + fluid Overview grid | 1/2/4 equal tracks at 432/896px | 24 padding (16 narrow), 12 internal gap, 16 grid gap |
| Line Chart | charts | Half | B 640 | data-aware plot, 224 height; details gap 16 |
| Bar Chart | charts | Third/Half | B data-aware <=640 | same plot height, legend/details 8/16 |
| Donut Chart | charts | Third/Half | B 320 | legend + accessible data, no stretching |
| Area Chart | charts / reports | Full | F | fixed plot height; data details 16 |
| Sparkline / Overview | sparkline | Third | B 240–640 per variant | shared Overview roles; plot not a separate surface |
| Breadcrumbs | breadcrumbs | Half | I | wrap labels, gap 8 |
| Textarea | textarea | Half | B 640 | label/help 8, counter alignment |
| Tag / Chip | chips | Third | I | wrap collection gap 8 |
| Progress Bar | progress | Third/Half | B 640 | label/value gap 8, track group gap 8 |
| Pagination | pagination | Third | I | wrap/compact controls gap 4/8 |
| Dropdown Menu | dropdown-menu | Third | I trigger, B popup | local viewport collision; option padding 8/12 |
| Autocomplete | autocomplete | Third/Half | B 400 | label 8; list popup independent |
| MultiSelect | multiselect | Third/Half | B 400 | wrap values, chip gap 4/8 |
| Accordion | accordion | Half | B 640 | natural heights, panel group 16 |
| Stepper | stepper | Half | B 640 | wrap long labels, step gap 8/16 |
| Tree View | tree-view | Half | B 640 | level indentation, row gap; no clipped labels |
| File Upload | file-upload | Half | B 640 | drop zone/list group 16 |
| File Preview | file-preview | Full/Half | B 900 | body padding 12, actions group 24, local scrolling |
| Notification Center | notification-center / notifications | Full inline | F inline, B popup | filters 16, popup independent viewport policy |
| Context Menu | context-menu | Third | I trigger, B popup | preserve placement and keyboard |
| Error Page | error-page | Full | B 640 | text group 16, recovery actions 24 |
| Page Header | patterns | Full | F frame / B text | heading-description 8, actions 24, wrap |
| Confirmation Dialog | patterns | Half specimen | B viewport | native dialog; actions 24 from content |
| App Shell / Desktop Rail / Footer | Dashboard / catalog | Shell | F up to 3072 | rail 112/56; content padding 16/24 |
| Guidelines | guidelines | Full | B 80ch/900 | readable prose, paragraph rhythm |

Also normative layout primitives (not new interactive components): Full Container, Half Container, Third Container, Tile Container, explicit semantic row and the three width policies. Keep existing component IDs, accessibility contracts and public APIs. Recommended placements must be integrated and tested; the inventory does not imply they already exist in every page.

## Detailed component contracts (retained reference)

The active register and linked workspace contract override historical version/layout statements below. Do not treat old candidate labels as current releases.


## Side Sheet — contextual record workspace (merged reference, RC)

**When:** prefer Side Sheet for contextual Create, Create child, Edit, Details and read-only History initiated from a grid/catalog entry. Keep the underlying source visible (modal inert) and restore its focus on close. Avoid using Side Sheet for ordinary navigation, tiny inline edits, brief confirmations or complex multi-step pages. See the [normative interaction contract](DESIGN_SYSTEM_CONSTITUTION.md#side-sheet--contextual-record-workspace-normative-candidate-pr-55).

**How:** load `components/side-sheet.css` and `components/side-sheet.js`, provide a native dialog and call `UMDSSideSheet.bind(dialog,{trigger,onOpen,onClose,onCancel,onBeforeClose})`. The host owns record identity, authorization, validation, dirty/pending state, persistence, success refresh, conflict resolution and fallback focus. Use `onBeforeClose` to prevent backdrop/Escape/Cancel loss of unsaved or pending work; confirm discard explicitly. An ambiguous write outcome requires reload/reconciliation rather than an unguarded retry. Read-only content may allow Escape/backdrop dismissal. Keep descriptive heading, body loading/error/empty states and reachable actions. The catalog demo is non-persistent; it does not demonstrate authenticated writes or transaction handling.

**Acceptance matrix:** entry/return focus; Tab containment; Escape/backdrop/read-only closure; pristine/dirty/pending write closure; create/edit/child/history; permissions; field validation; duplicate-submit prevention; successful save + source refresh; conflict and ambiguous outcome; mobile safe area; theme and reduced-transparency fallback. Verify zoom/reflow and no overlap with semantic rows. VDMS remains a read-only reference, not a runtime dependency.

## Scale and wallpaper acceptance

Use the explicit semantic row contract; no Skyline packing. Effective viewport simulation does not substitute for native browser zoom. Pietra Noctis, Midnight Depth and Aurora Flow remain available. Static Glass remains filter-free. Manual visual acceptance and comparative performance remain open.


All interactive components must support visible keyboard focus, semantic HTML, and readable text in both themes. The demos are examples, not production-certified accessibility implementations.

## Buttons
- Variants: **Primary**, **Secondary**, **Ghost**. Use Primary for the main action; avoid competing primary buttons.
- Sizes: S **32px**, M **40px** (default), L **48px**.
- States: default, hover, active, focus-visible, disabled, loading.
- Loading actions must be temporarily unavailable for re-submission and show progress via text, not just a spinner.
- Prefer short verb-based action labels.

## Text Fields
- Variant: **Outlined**. Sizes: default **40px**; radius **6px**; font **14px**; horizontal padding **12px**.
- States: default, filled, focus, error, success, disabled, read-only, required.
- Always use a visible label. Connect help/error text with `aria-describedby`. Set `aria-invalid="true"` for invalid controls.
- Success is a demonstration of validated content; do not infer success merely from non-empty input.

## Select
- Use a native HTML `select` while options fit a simple list.
- States: default, selected, focus, disabled, error.
- Avoid placeholder options with indistinguishable styling when a real choice is required.
- Errors require visible explanatory text.

## Checkbox
- Use a native checkbox with an associated label.
- States: checked, unchecked, disabled, focus, and indeterminate (for mixed nested choices).
- Set the mixed state via `HTMLInputElement.indeterminate`; clicking resolves it to a binary value.

## Global rules
- Use functional control-border for outlined controls, retain subtle divider borders for structure. Status names use readable text with colored dots; Primary is reserved for meaningful actions/selection.
- Shared colors and input sizes: [`tokens/tokens.css`](../tokens/tokens.css).
- Mouse and keyboard interactions should preserve semantic focus behavior.
- Validate contrast combinations and target sizes before claiming WCAG conformance.
- Check both light and dark modes and reduced-motion preferences.

## Remaining work
Component and browser smoke tests are implemented; coverage is not exhaustive. Touch targets, validation edge cases and screen-reader QA still require review.


## Data Table — v0.6
- Columns: selection, object name, identifier, status, last update.
- Supported: client-side search, status filter, ascending/descending sort, selection and pagination (four rows per page).
- Accessible table semantics: headers, caption, live result count, labeled checkboxes, selected sort direction.
- The horizontal scroll area is keyboard-focusable on narrow layouts.
- Empty filtered results display an explicit empty state.
- All records are fictional demonstration data, not a live monitoring feed.
- Selection persists when filters or pages change; select-all applies only to the current visible page.
- Out of scope: server-side fetching, bulk action execution, virtualization, persisted sorting and data export.


## Tabs — v0.6.3
- Use tabs for parallel views at the same level; not for a sequence of steps.
- Automatic activation, with Left/Right/Home/End navigation and visible keyboard focus.
- `role=tablist/tab/tabpanel` with associated controls and `aria-selected`.

## Modal Dialog — v0.6.3
- Native `<dialog>` using `showModal()`; browser manages modal focus, inert background and Escape close.
- Do not open a modal for information that fits directly into the page.
- The current confirmation is a demonstration: no backend actions.

## Toast — v0.6.3
- Success, error, info with semantic color and explanatory text.
- Accessible polite live region for noncritical messages; dismiss button and 7-second automatic timeout.
- Critical failures requiring immediate intervention should use an alert or inline message rather than a short-lived toast.

## Essential Components — v0.6.4
- Search & Filters: independent input, native select, reset button, live filter summary. This is a reusable UI demo; it does not alter the Data Table filters.
- Date Range: native date controls with mutually restricted date bounds. Date validation should also happen on form submission.
- Status Badge: semantic colored dots plus descriptive labels; demo object states reuse the Data Table tokens.
- Switch & Radio: labeled native inputs, keyboard operation and live state description.
- Alert & Inline Validation: persistent information/warning messages and a minimal code-length demonstration; validate again on the backend in real products.
- Tooltip: hover and keyboard focus support; use for supplementary explanation only.
- Skeleton & Empty State: loading placeholder and explicit no-results explanation.

More standalone patterns such as uploads, breadcrumbs and dedicated pagination will be addressed as v0.7 page needs are established. Data visualization components (Line, Bar, Donut, Area, Overview/Sparkline) are scheduled for v0.6.5.

## Data Visualization — v0.6.5
- **Line**: monthly trend; **Bar**: categorical comparison; **Donut**: part-to-whole; **Area**: accumulated/continuous trend; **Overview/Sparkline**: compact metric summary.
- Implemented with self-contained responsive SVG; no external chart library or network data feed.
- All charts derive colors from shared semantic CSS tokens at render time and redraw when the light/dark theme changes.
- Every chart has a descriptive accessible label; detailed chart values are provided as adjacent expandable HTML tables (sparkline uses a compact description).
- Donut categories also have a textual color legend; information is never conveyed by color alone.
- Demo data are fictional. No chart should be interpreted as real fleet or port operational statistics.
- Next QA: cross-browser rendering, screen-reader testing, threshold contrast, localization and integration with real data APIs.

## Planned expansion
See [Roadmap](ROADMAP.md) for the 17 approved additions. Use [Typography](typography.md) and the [Constitution](DESIGN_SYSTEM_CONSTITUTION.md) for new work. The approved expansion is implemented in the candidate; historical version labels below identify increments.

## Basic components — v0.7.0
Load tokens/tokens.css then components/basic.css; optionally load basic.js for interactive helpers (window.UMDSBasic). basic-demo.js is catalog-only. No backend or framework dependency.

- Breadcrumbs: labeled nav, ordered list, real links, aria-current=page on final item; wrap long labels. No invented links in production.
- Textarea: native textarea, visible label, optional maxlength/counter, readonly/disabled/error states; associate help/error via aria-describedby. textareaCounter(input, output) returns cleanup. Host validates content; counter uses native UTF-16 length matching maxlength.
- Tag / Chip: static span, toggle button with aria-pressed, removable span with a separately labeled button. toggleChip(button, callback) and removableChip(chip, button, {onRemove, fallback}) return cleanup. Supply a focusable fallback when the last chip is removed. Status Badge remains distinct from selectable tags.
- Progress Bar: native progress, labeled, value/max for determinate and no value for indeterminate. Host updates values and reports completion/error separately. Do not use as an input control.
- Pagination: labeled nav; UMDSBasic.pagination(container, {total,pageSize,page,labels,onChange}) returns update(page,total,pageSize) and page getter. 1-based pages, clamped boundaries, zero results, compact ellipsis, localized labels, native buttons and focus on current page after navigation. Caller supplies data fetching and announces new content. Standalone; existing Data Table paging remains unchanged until consolidation.

Verify Light/Dark, long labels, keyboard, touch and narrow viewports. Browser smoke coverage exists; full manual and AT QA remain pending.

## Advanced controls — v0.7.1 candidate
Load advanced.css and advanced.js after tokens and basic.css. UMDSAdvanced.picker takes options ({value,label,disabled}), mode auto/multi, initial value, localized labels and onChange; use unique listbox IDs and labeled inputs. Autocomplete uses a magnifying-glass prefix and emits free text (including selected suggestion labels); MultiSelect uses removable chips. Arrow keys, Enter, Escape and outside dismissal are supported. UMDSAdvanced.menu(trigger,list,{onAction}) uses menuitem buttons and restores focus on action/Escape. Host owns destructive confirmation and async data. Popup collision, screen readers and touch require browser QA.

## Structural components — v0.7.2 candidate
Load structural.css and structural.js. Accordion uses native details/summary; UMDSStructural.accordion(root,{single}) defaults to multiple open panels; single:true remains an explicit host option. Stepper uses ordered list, aria-current=step and completed status, with go(index) and current getter; host controls validation and navigation. Tree View uses tree/treeitem/group semantics, roving tabindex, Up/Down/Home/End, Right/Left expansion, Enter/Space selection. Provide localized accessible names, unique values, and onSelect callback. Browser smoke coverage exists; full manual and AT QA remain pending.

## File components — v0.8.0 candidate
Load files.css and files.js. File Upload supports native selection, drag/drop, maximum byte/count and MIME/extension rules, removal and preview callbacks. UMDSFiles.upload(root, options) returns files getter and destroy. It does not upload files; host supplies server-side validation, transport, progress and security checks. File Preview accepts local File objects; UMDSFiles.preview(root).show(file) supports raster images, sandboxed browser PDF and bounded plain text, with download fallback. Object URLs are revoked on replacement/clear/destroy. No HTML or SVG execution. Test PDF and mobile browser support; client-side MIME and extension checks are not security boundaries.

## Interaction components — v0.8.1 candidate
Notification Center uses Font Awesome Free fa-bell; Context Menu uses fa-ellipsis-vertical, with accessible button names. Notification Center: UMDSInteraction.notifications(root,{items,labels,onChange,onOpen}), items carry id/title/message/time/read; update and destroy methods. Read state, mark all, accessible disclosure and Escape dismissal; host persists state. Context Menu: UMDSInteraction.contextMenu(target,trigger,list,{onAction}) reuses advanced menu keyboard support and supports right-click, Shift+F10 and visible button. Host supplies actions; destructive actions require confirmation. Viewport placement is bounded; test clipping, focus and touch in browsers.

## Error Page — v0.8.2 candidate
Load system.css. Use umds-error-page with a semantic heading, human-readable message, optional error code, and real recovery actions. 403, 404, 500 and 503 examples are catalog-only. Host supplies localized content, real HTTP status, retry logic and routing; never expose stack traces or secrets. No JS dependency for the reusable template.

## Shared patterns — v1.0 RC
The original Data Table now uses UMDSBasic.pagination; individual selection does not replace the focused checkbox. Density selector is live. Data Grid is the only catalog family for structured tabular data. Separate Key / Value, Grouped and Editable Table specimens are retired; existing umds-data-grid CSS and editableTable helper remain compatibility primitives, not separate normative components. Host owns validation and saving. Page Header composes breadcrumbs, title, description and actions. Confirmation uses a native dialog/form method=dialog, cancel autofocus, Promise<boolean> and focus restoration; the host executes destructive actions only on true. Dashboard shell retains existing classes and adds inert closed mobile sidebar. No domain format or backend behavior is added.


## Canonical App Shell
Solid Active is the normative Compact navigation state; use Primary fill, on-primary foreground, and appropriate hover/pressed/focus colors. Selected-bg remains for non-navigation selection. Monochrome identity elements.
[Compact Shell](compact-shell.md) extends the existing shell as the canonical layout, with responsive 112px minimum / 56px desktop navigation and mobile Burger and bottom account disclosure. Uses the approved Analytical Edition Graphite & Midnight Blue palette. Classic URL redirects to the canonical Dashboard. Compact shell has no decorative 1px borders; functional component boundaries remain. Layout accepted, revised implementation QA pending.

## Mandatory reference conformity
Use exactly the approved text stack (Inter, Arial), with Font Awesome only for icons. Every component must match the canonical reference for the same variant, state, density and device class, including all three typography properties, color, spacing, radius, interaction and accessibility. Reuse the existing CSS/JS and tokens; no local visual approximations or competing component standards. Exceptions/new roles require approved upstream PR, matching specimen, documentation and regression tests before consumer adoption. See docs/typography.md and docs/qa.md.

Inactive Module (normative): a disabled module remains visible in the navigation, distinct from an available unselected Default item. Render a noninteractive `span.umds-nav-inactive-module[role=link][aria-disabled=true]` with the usual icon and label; no href, tabindex, click handler or aria-current. Use the shared inactive-module color for both icon and text (#78818F Light / #798392 Dark), transparent background, standard rail 12/500/16, icon 16px, min-height 64px expanded / 48px collapsed or mobile, radius 6px. No hover/pressed/active treatment, opacity, extra badge or lock. Host must independently enforce module availability and permissions; if disabling the current module, navigate to an available destination before rendering the disabled item. The canonical Dashboard is the reference specimen; do not recreate locally. Classic compatibility uses its existing navigation geometry.

## Responsive navigation (normative, owner approved)
Desktop ≥768px: 112px expanded / 56px collapsed, 16px navigation glyphs, rows ≥64/48px, 6px radius. Icon-only mode hides captions and profile name visually but retains accessible names. Toggle is a permanently visible muted 16px chevron in a transparent 36px-high control inside the rail immediately after navigation, before the bottom profile; no external edge control, tooltip, border or shadow. On hover use neutral sidebar hover, not Primary fill. Mobile ≤767px: 56px sticky header, 44px Burger, closed-by-default drawer up to 264px/85vw, horizontal icon/label rows ≥48px, navigation 14/500/20 (active 600), overlay, Escape, outside click, selection close, focus restoration and closed drawer inert. Desktop mode is preserved on mobile and restored on desktop. Notification Center badge 14/600/20, 20px minimum diameter, theme Primary/on-primary colors, visible 1–9, 9+ for ≥10, hidden at 0. Bell shifts left/down in a 40px slot; badge contained in rail item; attention is mirrored on mobile header bell. Exact count in accessible labels and section. No actual notifications backend in kit.
Account preference: host supplies opaque non-secret data-umds-account; localStorage key umds-sidebar-mode:<encoded account>, expanded default. Host may restore server preference via umds:sidebar-mode-set event detail {mode}; listen to umds:sidebar-mode-change detail {mode,account} to persist on the account backend. Set data-umds-unread to nonnegative safe integer; controller updates badge and accessible count. Demo input is catalog-only; use shared script.js in products, never compact-shell-demo.js. Browser cache is local to origin/device; cross-device sync requires host implementation. No other rail widths or duplicate mobile component standards.

## Current responsive rail refinement
Desktop expanded rail has a 112px minimum with measured label-based growth up to min(240px,40vw); collapsed remains 56px. The muted, transparent 36px-high toggle is permanently visible inside the rail after navigation and before the profile. Mobile Burger and notification badge are unchanged. See docs/compact-shell.md for the canonical contract.

## Module activity, Notification Center and Unseen state (owner approved)
Each available module has a separate unseen event count (Primary/on-primary; inverse on active); zero hidden, 1–9 exact, 9+ above nine, exact accessible name. Attention count is separate, for outstanding actionable alerts, not sum of activity; the Notification Center counter uses theme Primary/on-primary and 14/600/20 typography with 20px minimum diameter. Module activity badges retain 10/600/14 geometry and sit close to 16px icons in the bounded 40px slot. Disabled modules have no badge. Desktop Notification Center is a separate area above profile, after collapse control, with a subtle functional divider; Mobile uses a 44px header bell at right, no badge on Burger. Mobile drawer retains per-module counts. Center filters by module/status/severity; show actionable and informational activity separately, with exact counts and links to source. Viewing and acknowledgment independent; navigation alone does not clear counts. Host supplies per-account authoritative event IDs, permissions and seen/ack state; data-umds-activity is JSON map from module IDs to nonnegative counts, data-umds-unread is outstanding attention count (legacy attribute name). Demo only changes in-memory records. Do not use browser cache as authoritative activity state.
Universal New/Unseen: data-umds-unseen=true on a row/list/card/item, subtle selected-bg plus visible text marker “Новый” and Primary dot; not selected, active, warning or error. Preserve business status, selection/focus and accessibility; explicit viewed action or host-confirmed actual viewing clears only corresponding event, not whole module. Acknowledgment does not imply viewed. Demo grid and file card illustrate linked counts; no domain persistence in kit. Use canonical CSS and host-supplied state, not local visual alternatives.

## Composition and unified workspace candidate
Reuse native Select for simple filters with explicit labels; keep platform option picker distinct from custom Dropdown Menu. Sidebar-style catalog navigation uses existing navigation roles and anchor order. Unified workspace uses canonical components and a single live backdrop sheet. Owner-approved nested 32% Glass surfaces distinguish cards, chart cards, Overview cards and tables; directional highlights and inset rims do not change geometry. Plot-only wrappers and popup feeds remain transparent. Preserve controls, semantic states, table boundaries and Solid islands; no duplicate renderer or additional backdrop filter.

## Side Sheet — right-side data details (candidate)

Use `components/side-sheet.css` and `components/side-sheet.js` (global `UMDSSideSheet.bind(dialog,{trigger,onOpen,onClose,onCancel,onBeforeClose})`). This is a reusable, framework-free overlay for **read-only object details** or an explicitly managed editor, not another page layout or navigation drawer. The catalog's `#side-sheet` specimen is the reference. It follows the useful **interaction** of the VDMS reference `web/shared/ui/Drawer.tsx` (right-edge native modal dialog; no VDMS source is copied and VDMS is not modified).

Markup: a native `<dialog class="umds-side-sheet" aria-labelledby="...">` with `.umds-side-sheet__header`, a heading marked `data-umds-sheet-title`, `.umds-side-sheet__body`, optional `.umds-side-sheet__footer`, and any close buttons marked `data-umds-sheet-close`. The opener button uses `aria-haspopup="dialog"` and `aria-controls`. `bind` returns `open(source?)`, `close()`, `isOpen`, and `destroy()`. Opening focuses the heading; native `showModal()` makes the rest of the document inert and traps keyboard focus. Escape and outside backdrop dismiss a read-only sheet; close restores the opener's focus. The host must protect unsaved edits: return `false` from `onBeforeClose(reason,event)` to block any Escape, backdrop, close-button or API dismissal until the host confirms that closing is safe. `onCancel` can additionally veto Escape. Never save changes automatically on dismissal. Do not use this component to bypass permissions or render untrusted HTML.

Geometry: right-aligned maximum 35rem / viewport width, full viewport height, independent body scroll, edge-to-edge under 600px, readable header/footer, semantic functional separators, 44px close touch target, Light/Dark/Auto and reduced-motion support. Solid is the default. Under capable Liquid, the sheet and header/footer use the **existing** static translucent Liquid tokens with highlights and inset rims; no runtime blur or backdrop-filter. Reduced Transparency and technical fallback remain opaque. Product hosts provide actual data, localization, permissions and persistence. Browser and real-device visual/performance acceptance are required before release or consumer synchronization.


## Overview and readable Liquid Glass (2026-12-03)
The former KPI component is replaced by the canonical Overview Card and fluid Overview Grid on Dashboard, Compact and Components. Overview uses shared label/value/caption roles, 24px padding (16px on narrow screens), 12px internal gap and 8px radius; the grid uses 16px gap, one/two/four equal flexible tracks at available container thresholds 432px/896px, without the bounded Tiles cap. Sparkline remains a separate Overview variant. Light Liquid tints: navigation 88%, card/control 94%, overlay 96%, wallpaper wash 55%, nested surfaces 72%; Dark retains 70/82/88%, 25% wash and 32% nested tint. Apply static tint/highlight/rim to neutral controls; preserve Primary, selected, disabled, native select arrow, checked semantics, keyboard focus and opaque fallback. Rail width transition 180ms open/150ms close; mobile 200/160ms. Catalog includes the source-derived component/token register without eyebrow. Performance changes coalesce label measurements and input filtering per animation frame; comparative browser traces and published visual acceptance remain required. No stable release or consumer synchronization implied.


## Local Inter and canonical Notification Center
Inter Variable is served from the repository under SIL OFL 1.1, with Arial fallback; no Google Fonts request is required. Numeric overview roles explicitly use normal Inter, lining/proportional numerals, and no synthesized weight. The Dashboard corner and mobile header use the Components Notification Center trigger, count, panel, actions and list classes; shell CSS supplies placement only. All Notification Center counters use theme Primary/on-primary; attention semantics and event severity remain independent. Dashboard event/Seen and acknowledgment logic remains host-specific. Actual rendered font and shared component style parity are browser-test gates.


## Owner-approved Components reference — 2026-12-03
The current Components catalog, canonical tokens and component CSS/JS are the approved visual standard. Reuse the matching component and variant across Dashboard and Compact; no local visual approximations. The catalog register records the source stylesheet/controller and usage across all three entry points. Style approval is not proof of implementation QA or a stable-release checkpoint. Foundations and Typography form one Half/Half row at available content width >=916px; below that threshold they stack. Foundation swatch, semantic and geometry grids fill the immediate panel without the ordinary local Tile cap. Overview Sparkline card and plot fill their region. Dropdown is intrinsic to its label; menu fits its entries, at least trigger width, at most 20rem and viewport-safe. Standalone Combobox is retired (use Select for constrained choice, Autocomplete for free input and MultiSelect for multiple choices); keep native/ARIA combobox semantics for accessible retained controls. Inter (self-hosted SIL OFL) and Arial (system fallback, not redistributed) are the only text families; Font Awesome Free is icon-only. No generic or alternate text family is declared. Common field presentation is implemented in forms.css; Data Grid specimens use the shared patterns.css primitive. Manual visual verification and exact revision CI remain separate acceptance gates. Consumer repositories are out of scope.


## Mandatory cross-page component conformity (owner instruction, 2026-12-03)
Components is the normative visual reference. Every change to a component requires inventory of all instances in Dashboard, Compact and Components, including dynamically rendered instances and variants. Reuse shared source, compare computed typography, colors, padding/gap, radius, border, surface, focus and state in matching variants across Light/Dark, Solid/Liquid, Small/Standard/Large and mobile/desktop. Do not approve a change based only on the catalog or declared CSS. Run static, cross-page browser and published visual checks against the exact revision; CI failure blocks acceptance. Record exceptions and uncovered instances. Hint uses 16px top and bottom margins in both standalone and grouped roles. Notification Center count uses Inter 14px/600/20px, min 20px badge; sidebar counts and notification message/title typography remain unchanged. Heading and list share the text inset. Liquid reduces paint complexity by sharp rim, isolated wallpaper, static data-grid surfaces, animation-frame-coalesced popup positioning and shared incremental chart redraw, deferred during rail motion. Preserve tint and reduced-motion/transparency preferences. Comparative FPS, frame-time and CPU measurements on target devices remain mandatory before performance acceptance; no measured improvement is claimed from source edits alone.


## Final preparation — current normative update (2026-12-03)
Pietra Noctis Light and Dark are owner-approved: Primary #3B3B3B / #DCDCDC. Both complete neutral override sets are frozen pending explicit owner direction; static regression checks enforce exact equality. All palettes inherit identical base Light/Dark backgrounds and Liquid material; functional semantic colors remain unchanged. Foundations displays Midnight Depth, Aurora Breeze, Pietra Noctis, Semantic states, then Spacing / Radius, with 24px between groups and 8px compact color specimen gap. Notification Center counter uses theme Primary/on-primary on all pages, mobile and desktop, including attention counts; retain accessible exact counts, 0/1–9/9+ behavior and event severity, and unchanged module activity badges. Notification counter typography 14/600/20, 20px minimum; no changes to message typography. Overview uses shared 24px/16px padding, 12px internal gap, 8px radius, Inter proportional lining numerals, zero tracking. See [final readiness dossier](FINAL_READINESS.md) for gates; approval of a palette does not approve the whole system or authorize release tagging or consumer synchronization.


Data Grid row and select-all Checkbox reuse the canonical native Checkbox indicator (17px, theme Primary accent, identical state and focus presentation), via forms.css. Text-input editor rules exclude checkbox/radio and other non-text inputs. Grid labels provide a 24px desktop / 44px mobile or coarse-pointer hit area without changing the indicator size. Preserve keyboard, disabled, checked, partial selection and selection semantics. Dashboard and Compact inherit the same shared rules; their current grids have no selection checkbox specimens.


## Final refinement — modal, Checkbox order and Hint
All Hint variants, including grouped, retain symmetric 16px block margins; parent gaps remain independent. Native Modal Dialog and Confirmation Dialog use fixed viewport inset and auto margins (Side Sheet remains right-aligned). Catalog order: Typography (left) and Foundations (right) form the first pair of Half regions. Buttons and Checkbox form the next independent pair, followed by Text Fields and Select. On narrow containers each row stacks in source order. The menu follows the exact section source sequence. Foundations contains palettes, semantic states and Spacing / Radius only.
