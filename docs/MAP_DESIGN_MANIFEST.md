# UMDS Map Visual Manifest — source-derived proposal

Universal Monitoring Design System Kit. Visual standard and local interactive specimens only. Approved roadmap: [MAP_VISUAL_ROADMAP.md](MAP_VISUAL_ROADMAP.md).

## Evidence and approval

Reference = observed source declaration or markup, not a rendered screenshot or verified runtime behavior. UMDS Adapted = proposed design harmonization; not approved spatial geometry. Approved = explicit manual review with exact specimen revision and screenshot. All 36 records below are pending approval; the user approved the scope and source-driven method, not the individual shapes/sizes.

Sources supplied by the user: vms-map.css 5.6 (1210 lines), vms-map-functions.php 6.1 (1014 lines), vms-map.js 10.2 (1704 lines, supplied as pasted text). Line references are to the original uploaded source, not files checked into this repository. No original PHP/JS, credentials, private URLs, live data, tile URLs or named vessels are copied. Source CSS declarations and JS inline options can differ; listed evidence is not a claim of computed layout. No screenshots of the original implementation were supplied with these three source files. Missing components are explicitly new proposals.

## Approved constraints

Shared Core Inter 400/500/600/700, Font Awesome Free 6.5.2, canonical --umds-* / umds-*; shared semantic token pairs and Data Grid. Spacing 4/8/12/16/20/24/32/40/48/64; controls 32/40/48, touch 44, shared control/panel/modal radii 6/8/12. Flat permanent surfaces; temporary popup/dialog may use approved elevation. All map UI within workspace; horizontal text; independently adjustable width/height; hamburger immediately left of fullscreen at top right; full-row History/Details actions; timeline only for selected route. Light/Dark geometry identical; independent basemap. Host owns real map, data, permission, projection, clustering, routing, filtering, search, fit, measurement, export and attribution. No engine or backend.

Reference palette: category blue #3498db, red #e74c3c, unknown #95a5a6; legacy UI blue #0085ba; track #0068ad; start #28a745, end #dc3545. Category is not health or severity. Use shared semantic status colors and separately approved spatial/category colors. Do not equate original red category with critical or green endpoint with healthy. Proposed spatial tokens remain uncommitted pending approval.

## Component records

| ID | Component | Reference source | Reference | UMDS Adapted proposal | Review / states |
|---|---|---|---|---|---|
| M01 | Workspace | CSS 18–27, 1140–1210; PHP 521–532, 610–623 | Radius 8; width 100%, shortcode height 60vh; responsive min/max and later 320px flex override conflict. | Independent width/height, internal overlays; shared panel radius; no fixed min/max adopted. | Desktop/narrow/short; both themes; no overflow. |
| M02 | Point marker | CSS 589–618, 636–676; JS 319–339 | Circle 16px outer / white 3px border; 14px at 481–900, 18px at <=480 or >=1400; hover 1.25, 150ms; shadow; category fill. | Compare original responsive sizes with fixed-size candidate. Flat marker with contrast casing; semantic role independent from selection; center anchor on dot, not combined label. | Default/hover/selected/focus/disabled; all basemaps; approve dimensions and hover. |
| M03 | Directional marker | PHP 467–515; JS 319–339 | PHP references image icons not supplied; JS uses dots, no direction rotation evidenced. | New proposal: generic directional symbol, known heading/unknown variant; host supplies orientation. | Compare shape/size/heading states; no inferred source icon. |
| M04 | Marker label | CSS 595–604, 619–664; JS 328–339 | Gap 6px; Inter 12/600 line-height 1; padding 4x8; radius 4; border 1; horizontal nowrap; desktop 13px, intermediate 11px. | Horizontal 12px minimum, shared caption role, flat surface, 4px radius candidate, 4/8 spacing; long-name ellipsis with accessible full name. | Default/hover/selected, long names, narrow, independent dark. |
| M05 | Cluster | CSS 213–233; JS 1042–1057 | Outer 40x40 confirmed; inner 30x30, inset 5, count 14 bold white, same blue; no explicit hover CSS. | 40/30 reference candidate, compare count sizes; count visible, focus and hover enlargement; no clustering algorithm. | 1/2/3/4-digit counts, contrast, keyboard alternative; geometry approval. |
| M06 | Popup | CSS 38–184, 202–208, 682–725; JS 505–587, 1110–1228 | Content min 240, container 240–300; mobile 220–280; engine max 320; radius 8; title 14/600, rows 11; 24 close; history fills row; desktop hover/touch click. | Core Data Grid parameter/value, shared type and button sizes, temporary elevation, anchored internal popup; History/Details fill row; click/focus accessible, hover not sole access. | Default/open/long/missing/disabled, mobile fallback and keyboard. |
| M07 | Tooltip | CSS 365–377; JS 763–773, 819–820 | Route tooltip min content 150, padding 6x10, radius 4, font 11, blue border; time/speed/course/quality/state. | Core caption, noninteractive hover/focus tooltip; readable missing value; no hover-only actions. | Top/alternate placement, long values, touch alternative. |
| M08 | Map controls | CSS 735–795, 1090–1120; JS 83–132, 990–998 | Reset 30x30, SVG 16; top left; rotation 500ms; mobile scale .8; actual action reset, not refresh. | Core 40px, touch 44px, 16px FA icons; plus/minus/reset separate from refresh; fixed top-left. | Default/hover/pressed/focus/disabled, reduced motion. |
| M09 | Basemap/layers | JS 147–176, 187–201 | Light/dark/gray/satellite definitions, gray default; no verified switcher UI. | Independent visual basemap select and layer checkboxes in internal menu; offline fictional backgrounds only. | Four preview categories; interface theme independent; checked/unchecked/disabled. |
| M10 | Legend | CSS 238–260; JS 1231–1248 | Fleet text, two category counts and total; padding 8, radius 5, text 11; dark category overrides. | Internal symbol + label legend; Core caption, status/category distinctions, actual/planned line samples; inactive layer state. | Visible/hidden layers, long labels, narrow wrap. |
| M11 | Map summary | JS 1231–1248; PHP 625–629 | Total count and two category counts, loading statistics text. | Show labeled total/matching/selected values, host supplied; no calculation module. | Zero/large counts, selected/no selection. |
| M12 | Track/route | CSS 329–335; JS 808–810 | Actual solid #0068ad, width 3, opacity .7, rounded CSS cap; no planned path verified. | Compare solid reference and dashed planned proposal; host-supplied gaps; contrast casing candidate; hover emphasis without inventing joins. | Actual/planned/gap/hidden/hover; approve strokes and opacity. |
| M13 | Waypoint | CSS 337–347; JS 812–822, 763–773 | Radius 4, white stroke 2, fill opacity .8; CSS hover radius 6, runtime hover scale not proven. | Reference r4/r6 candidate, text equivalent and selection/focus separate; preserve zero vs missing. | Default/hover/selected/focus; tooltip and chronological list specimen. |
| M14 | Start/end | CSS 349–363; JS 824–841 | Both circles 12px content + 2px white border (16px outer); green #28a745/red #dc3545; single point start only. | Compare original circles with distinguishable shape/symbol proposal; explicit start/end text, single-point combined role. | Start/end/single/hover/focus; manual geometry and semantic approval. |
| M15 | Zone/geofence | No evidence in supplied files | No verified source geometry. | New proposal: translucent fill and boundary with label; host geometry. | Default/hover/selected/hidden; approve opacity, stroke, fill. |
| M16 | Event marker | No evidence in supplied files | No verified event-specific visual. | New proposal: distinct symbol + semantic severity text, separate category and health. | Info/warning/critical/unknown, selected/focus. |
| M17 | Filter panel | PHP 568–608; CSS 437–519 | Object selector and date controls, not general filter panel. | Shared Core select/checkbox/search/reset in internal overlay; preview only. | Empty/applied/disabled/long labels; mobile layout. |
| M18 | Object registry | PHP 423–438, 575–584 | Sorted object choices; no Data Grid registry verified. | New Core Data Grid specimen; selected row, search and empty state, internal overlay. | Default/selected/empty/long/scroll; keyboard. |
| M19 | Timeline | JS 782–845 | Historical points exist; no timeline control verified. | New range/step/play specimen; displayed only for explicitly selected route; local preview index. | Hidden/active/paused/single/empty; reduced motion. |
| M20 | Map states | CSS 490–508, 1000–1085; JS 922–925, 704–744 | Loading/error/success route banners; no-data and missing-object messages. | Core Skeleton/Alert/Empty; distinct loading/ready/empty/error/offline/stale/partial; preview state switch only. | All states, retained-data label and retry appearance. |
| M21 | Fullscreen | No verified fullscreen UI in sources | Responsive map sizing is not fullscreen. | New top-right fullscreen specimen, internal controls, restore focus, same visual arrangement. | Normal/expanded/narrow/Escape. |
| M22 | Inspector | CSS 265–324; JS updateInfoPanel (after 1420) | Parameter/value grid 100px + 1fr; title 15, values 11; detail action. | Canonical Data Grid; host fields, meaningful missing state, full-width actions. | Open/closed/long/selected/permissions preview. |
| M23 | Bottom sheet | CSS 202–208, 510–519 | Mobile popup and stacked controls; no sheet verified. | New internal responsive sheet, compact/expanded/closed; shared panel tokens. | 320–600 widths, long text, focus return. |
| M24 | History period dialog | CSS 800–1085; JS 589–623, 668–760 | Max 420, radius 10, padding 16, dates, status, cancel/build, <=520 stacked; original defaults week. | Shared Dialog and Date Range, explicit timezone label, 12px modal radius; internal visual specimen. | Default/invalid/loading/error/empty/success/disabled; no requests. |
| M25 | Mode switch | JS 782–860; PHP 571–574 | Historical route hides current marker layer, reset restores; All Vessels button. | Explicit Live/History visual state; no backend behavior. | Live/history/disabled, no accidental state implication. |
| M26 | ID search | PHP 575–584, 423–438 | Native object select; no combobox implementation. | Core Combobox for valid object ID, free-text registry search distinct. | Empty/open/no results/selected/disabled/focus. |
| M27 | Fit controls | JS 844–845, 863–883, 966–974 | Fit behavior exists, no standalone fit control verified; reset restores view. | Fit all/selection visual commands with meaningful labels, no projection. | Enabled/disabled/focus; explicit scopes. |
| M28 | Refresh/freshness | JS 83–132, 990–998 | Reset icon named refresh, actually resets view; no freshness display verified. | Separate refresh control and last-updated label, loading/error/stale specimens. | Idle/loading/disabled/stale/error; no fetch. |
| M29 | Scale/coordinates/attribution | CSS 382–415; JS 59–78, 557–558, 147–174 | Copyright bottom right, 10px, translucent; coords 5 decimals in popup; scale widget unverified; source suppresses native attribution. | Visible host attribution, Core caption >=12px, scale/coordinate sample and copy affordance; no attribution suppression. | Long attribution, narrow, light/dark and satellite contrast. |
| M30 | Follow | No evidence in supplied files | No follow control verified. | New toggle with active/paused/off state; host owns behavior. | Off/on/paused/disabled and accessible name. |
| M31 | Context menu | No evidence in supplied files | No map context menu verified. | Core menu specimen; hamburger immediately left of fullscreen, keyboard/visible trigger. | Open/closed/disabled/focus, inside map. |
| M32 | Opacity | CSS 332, 339; JS 808–816 | Fixed route opacity .7 and waypoint fill .8; no slider verified. | New named layer opacity control using Core range; sample layer visual only. | 0/50/100%, disabled, keyboard. |
| M33 | Playback | No evidence in supplied files | No playback widget verified. | New play/pause/step/rate controls; local state only; selected route requirement. | Paused/playing/end/disabled, reduced motion. |
| M34 | Measure | No evidence in supplied files | No tool verified. | New specimen with example distance/area value, clear/cancel; no computation. | Idle/picking/result/disabled. |
| M35 | Zone editor | No evidence in supplied files | No tool verified. | New editor panel specimen with sample handles, save/cancel visual states only. | View/edit/invalid/disabled. |
| M36 | Export | No evidence in supplied files | No tool verified. | New menu/dialog specimen for supported formats, host action placeholder. | Idle/loading/success/error/disabled; no file export. |

## Common specimen requirements

For every component show anatomy, dimensions at 16px root, token mapping, icon/symbol, label/type role, default and applicable hover/active/selected/focus/disabled, semantic variants independent of interaction, both themes, independent basemaps, narrow/long-label behavior and keyboard alternative. Use local presentation state only. For noninteractive geometry focus/disabled may be not applicable; explain rather than invent interaction. Record exact dimensions only after approval. No color-only meaning; reduced motion; preserve attribution. Route endpoint text must distinguish start/end without color. Actual and planned are visually distinct; no invented geographic paths. Zero is valid, missing is distinct; source truthiness/zero filtering is not normative.

## Stage 1 review sequence

M02 point -> M04 label -> M03 directional -> M05 cluster -> M16 event -> M12 track -> M13 waypoint -> M14 endpoints -> M15 zone. Compare reference and candidate on light/dark/gray/satellite-like fictional surfaces. Original sizes are candidates only. Record approval with exact revision before committing spatial geometry tokens. Remaining stages follow the approved roadmap without expanding functional scope.

## Acceptance register

| Stage | Status |
|---|---|
| 0 reset | PR #18 CI passed; merge/visual acceptance separate |
| 1 Spatial Design | Source-derived specification proposed; specimens and manual approval pending |
| 2–5 | Proposed component scope only; implementation pending |
| 6 | Not started |

No stable release or consumer migration. No production code restored from the reference.
