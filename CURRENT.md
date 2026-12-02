# CURRENT — UMDS-kit Responsive Analytical Edition

## Owner visual acceptance — partial (2026-12-02)

Owner reported PASS for seven of ten manual published-interface checklist items: Pietra Noctis selection indicator, single catalog theme selector, Dashboard button, footer alignment, Side Sheet opening/closing, Light/Dark/Auto, and Solid/Liquid Glass. Three items remain unconfirmed (not failed): shared Desktop Rail styling, independent Sparkline, and Side Sheet controls/save. Consolidated owner-reported visual regression — Components Header & Controls Refinement: buttons are not aligned in the Components catalog and the separate visible theme label (Тема) disrupts control proportions. Remove the redundant visible label while retaining an accessible name on the canonical native Select; align Dashboard, Theme Select and Glass Switch on a common axis, preserve canonical control sizing (40px desktop / 44px mobile or coarse pointer where applicable), consistent spacing and responsive wrapping. Audit button specimens for consistent geometry; exact affected specimens and viewports require reproduction. Preserve keyboard, focus, theme persistence and existing regression assertions. Track as one open refinement, not a passed acceptance item; implement in a separate reviewed code PR. Verify deployed SHA separately; owner observation does not establish revision identity. No stable certification.

## Active checkpoint — PR #56 merged (2026-12-02)

[PR #56](https://github.com/eznzz/UMDS-kit/pull/56) merged with owner authorization at `8db081516960335530ad57d7a63f7abc2367ec85` before remaining acceptance gates. Candidate `70044bb70d9b736e3ed13a807e7ea80e9f6ebf9a` and merge commit have identical Git tree `d34c648b98103d3a07088ac219fbf1257a9e4d28`. [Foundations CI](https://github.com/eznzz/UMDS-kit/actions/runs/46934733084) on the candidate: static PASS, Performance Probe 5/5, Performance Runner 13/13, Core Browser 261/261 (279 counted tests, no failures). Candidate Visual 78/78 and Published Pages 66/66 are historical results on earlier revision `2a7a187d1eb67c53181a2d544d90b02c8a234804`, not confirmed on the final candidate; Published Pages tests target production. Main CI and deployment for the merge SHA remain unverified at this checkpoint.

Release status: v1.1 RC, not stable. Before stable tag or consumer synchronization: confirm merged deployment and visual runs; review actual screenshots, exact profile inset and physical devices; native zoom 80–200%; complete comparative performance protocol (80 automated samples plus manual scenarios and owner review); reconcile normative documentation and obtain final owner acceptance. Generalized Skyline backfill remains deferred unless evidence requires it. Notification System is future scope. Historical checkpoints below retain their original context and are superseded in status by this section.

## PR #56 — verified CI checkpoint

Exact head `2a7a187d1eb67c53181a2d544d90b02c8a234804`: static PASS; [Core](https://github.com/eznzz/UMDS-kit/actions/runs/46927595059) 261/261; [Candidate](https://github.com/eznzz/UMDS-kit/actions/runs/46927596325) 78/78; [Published](https://github.com/eznzz/UMDS-kit/actions/runs/46927595158) 66/66 (production only). Switch correction confirmed. Node deprecation warnings non-blocking. Native zoom, manual visual review and comparative performance remain pending; see docs/PERFORMANCE_ACCEPTANCE.md. No merge or stable release.

## PR #56 — Side Sheet checkpoint (2026-12-02)

Exact head `1b13f55f539f57ceaa3bb16e771134c9cabb5056`: static PASS; [Core](https://github.com/eznzz/UMDS-kit/actions/runs/46903855754) 258/261; [Candidate](https://github.com/eznzz/UMDS-kit/actions/runs/46903855296) 78/78; [Published](https://github.com/eznzz/UMDS-kit/actions/runs/46903855490) 66/66 (production only). All three failures are the new Switch test targeting a visually hidden native input instead of its visible label. Exit modality tests passed. Correction exercises visible label and keyboard Space with checked-state assertions; pending CI. Native browser zoom 80–200%, manual visual review and comparative performance remain open. No merge or notification implementation.

## PR #56 — verified checkpoint (2026-12-02)

Exact tested head `0f557fbb0dabddf3fba40a4c4f1adb3af58a82b9`: [Core](https://github.com/eznzz/UMDS-kit/actions/runs/46885440479) static PASS and 246/246; [Candidate Visual](https://github.com/eznzz/UMDS-kit/actions/runs/46885440639) 78/78; [Published Pages](https://github.com/eznzz/UMDS-kit/actions/runs/46885440785) 66/66 (production, not candidate). Total 390/390. Draft, mergeable at inspection. Node dependency deprecation warnings non-blocking. Next increment adds dynamic Skyline height recovery regression test (expected Core 249); preserve source order and existing assertions, defer generalized backfill until measured need. Manual screenshot review, native zoom, exact profile inset, canonical Side Sheet audit and performance remain open. No merge or notification implementation.

## Post-merge visual refinement — candidate

Owner visual review identified missing Pietra indicator, duplicate catalog theme controls, footer alignment, rail styling/profile inset, chart-family whitespace and Side Sheet control/motion issues. Candidate branch `fix/post-merge-visual-refinement` addresses these incrementally. Separate Sparkline into an independent source-ordered packing tile before considering generalized backfill; retain no-overlap/order checks. Native zoom, manual acceptance and performance remain open. Notification System remains future scope.

## Active baseline — PR #55 merged (2026-12-02)

PR #55 merged into main at `cf49ab563b19f418ae358488f3261a9fb40041ba` on 2026-12-02 with owner approval. Exact pre-merge head `e4a35b54d8fb63c689018a23481481e4444e879e`: [Foundations/Core Browser](https://github.com/eznzz/UMDS-kit/actions/runs/46876413622) static PASS and 243/243; [Candidate Visual](https://github.com/eznzz/UMDS-kit/actions/runs/46876413653) 78/78; [Published Pages](https://github.com/eznzz/UMDS-kit/actions/runs/46876413879) 66/66 (pre-merge production only). Total 387/387. No stable release or consumer certification implied.

Merged scope: Skyline responsive cache correction, mobile header/Burger static Liquid Glass, contextual Side Sheet with guarded discard and simulated mutation states, Pietra Noctis Light/Dark 4K SVG pair, independent exact-head candidate visual workflow. WebKit Escape regression resolved in CI. VDMS reviewed read-only; no consumer changes.

Post-merge acceptance remains open: verify published deployment of the merged revision; manually inspect candidate/published screenshots; native browser zoom 80–200% (effective viewport tests are not native zoom); compare Liquid Glass performance against `7c627398d8738e28b700c721c14a1919f442f7a1`; verify original Midnight Depth upscale and physical-device rendering. Owner approved merge before these checks. Keep Skyline frozen unless a defect is demonstrated.

Future Notification System is approved for planning only; see [Roadmap](docs/ROADMAP.md).

## Historical checkpoints (superseded status)

**Checkpoint:** 2026-12-02  
**Release:** v1.1 RC, candidate only (not stable).  
**Main baseline:** PR #46, `10bd684794fc4476f92c8add8348989b94839cc4` (merged; Optical Glass CI 174/180).
**Candidate:** [PR #47](https://github.com/eznzz/UMDS-kit/pull/47), `fix/chart-density-and-glass-cascade` — charts, canonical Select, inherited Glass and uniform KPI.
**Authority:** [Recreated Constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md) · [Responsive audit](docs/RESPONSIVE_AUDIT.md).

## Verified baseline
[PR #45 CI 46677698672](https://github.com/eznzz/UMDS-kit/actions/runs/46677698672): static success; browser 148/162, 14 failed (11 old rail width assertions after long footer label expanded rail, one transient rail geometry failure, two WebKit pseudo-element filter computed-style failures). PR #44 restored the four original WebP files to main; blur and wallpaper collection controls already merged. No regression is waived. Pages publication and physical-device acceptance are not verified.

## Global checkpoints
| Stage | Status | Change |
|---|---|---|
| 1 — Audit | Source review complete; visual audit open | Reviewed major CSS/JS families, existing CI logs and 32 catalog sections (31 named IDs and one Data Grid specimen); identified unbounded chart geometry, stretched cards, limited catalog composition and inconsistent floating panels. |
| 2 — Foundations/grid | Implemented | Shared responsive tokens; available-width Dashboard tracks, bounded plots, catalog specimen widths. |
| 3 — Shell/overlays | Implemented | Bounded rail without width animation, desktop upper-right bell, mobile header bell, 330–480px notification popup, theme spacing, real wallpaper layer. |
| 4 — Catalog/test matrix | Implemented | 32 section geometry checks, wide catalog tracks, shared overlay bounds, three typography scales and six appearance screenshots. |
| 5 — Documentation | Candidate recreated | Single constitution; responsive audit inventory; supporting docs defer to current contract. |
| 5a — Static Glass and final rail cleanup | Implemented | Removed remaining sidebar notification styles; four checked-in 4K vector SVG wallpaper assets; no runtime filter/backdrop-filter; inherited Glass floating panels. |
| 5b — Liquid Glass static material | Implemented; review pending | Theme-aware translucent surfaces, directional gradients and inset highlights; no live backdrop-filter, runtime filter probing or per-frame blur. |
| 6 — CI | 180/180 before Optical Glass; new recheck pending | Run 46687733189: static success; 57/60 in each browser. All nine failures at catalog inventory assertion: 31 expected versus 32 actual (31 ID sections plus Data Grid width/novelty specimen). Corrected inventory assertion; geometry remains tested for every section. |
| 6a — Chart density and Glass cascade | Implemented; candidate CI pending | Auto compact/full plot layout; fixed-height full-width Area; preserve 76% rail tint by explicit selector. |
| 6b — Material inheritance, Select and KPI | Implemented; candidate CI pending | Footer, notifications and nested neutral surfaces share Glass; shared native Select; text-only KPI group. |
| 7 — Visual acceptance | Pending | Manual component states, long content, typography/zoom, contrast, physical devices, performance and published Pages. |

Every stage has a separate checkpoint commit in Git history. Earlier documents and decisions retained in Git history rather than competing appendices.

## Current implementation
- Dashboard/Compact canonical and byte-identical. Grid 1/2/3/4 tracks at available main width 44/72/100rem, mobile 1, workspace ceiling 160rem. Catalog 1/2/3 tracks at 90/126rem viewport; dense sections span all.
- Charts use the shared renderer and actual measured plot dimensions. Default Auto uses Compact for up to six values/categories and Full for more than six (except intrinsically compact Donut and Sparkline). Compact occupies one grid track, card max 40rem, plot width min(available, 40rem, count × 6rem + 4rem); Donut plot max 20rem. Full spans the available workspace, plot width 100%, with fixed/max height 14rem (224px). Explicit data-chart-width="full" or "compact" on a plot overrides Auto for Cartesian charts; Dashboard and catalog Area demonstrate Full. Sparkline remains max 20rem wide and 4rem high. Do not cap the accompanying Data Grid to the plot width: preserve the full card frame and text equivalent. Resize redraws measured SVG coordinates; thin axis labels where necessary, do not magnify fixed viewBox geometry. These thresholds are candidate decisions subject to visual acceptance at 320–3840 CSS px. Fields 28rem cap in specimens. Typography only Small/Standard/Large.
- Rail 96–112px tablet, 112–160px desktop, 56px collapsed, primary labels measured, no animated width. No Notification Center trigger, attention badge or destination in Sidebar. Desktop bell fixed at upper right, mobile header bell unchanged. Attention and per-module unseen counters separate.
- Notification popup adaptive 330–480px, below bell, independent feed scroll, ellipsis «Прочитать всё», close X, whole-row navigation/chevron, dot-only novelty. Full center retains headers and borders; sole mass Seen action independent of Ack.
- Theme panel uses shared Switch & Radio, 12px padding, 32px desktop/44px touch rows, groups separated, no redundant inner border. Immediate account-scoped preferences and wallpaper switcher retained.
- Liquid Glass uses four self-contained 3840×2160 SVG wallpapers: Midnight Depth and Aurora Flow in Light/Dark variants. The wallpaper layer is a single fixed background with no external resources or raster filter pipeline. Runtime backdrop-filter probing and blur/saturation installation are removed; surfaces use static tint, gradient highlights and inset rims. The dashboard shell has explicit sidebar/content and content/footer gaps; the catalog has a sidebar-matched menu, separated content/footer, source-ordered responsive row packing and compact 12px packing gaps. Floating notification and profile surfaces use a 20px inset (16px on narrow profile menus). Prism assets and active preference/UI references are retired; legacy non-default wallpaper values migrate to Aurora Flow.
- 212 canonical tokens and corresponding aliases verified by source comparison, no duplicate HTML IDs, index/compact byte-identical. Full CI is still the authoritative validation.

## Acceptance and release gates
1. Run candidate CI, resolve all regressions against updated contract.
2. Inspect mobile/tablet/desktop/ultrawide 320–3840 CSS px. Review all component variants, overlay open states, keyboard, touch, zoom, long content. Six appearances and three font scales; screenshots are evidence, not automatic visual approval.
3. Tune 160rem workspace cap, spans and panel geometry after visual review. Confirm real-device contrast and rendering performance; do not claim WCAG or FPS results without measurements.
4. Update this checkpoint and manifest with verified results. Merge only after acceptance gate; verify exact Pages publication. No stable release or consumer synchronization yet.

**Known scope:** Classic remains compatibility. Date Picker, Pagination and File Preview are catalog specimens, not integrated dashboard workflows. This revision improves source composition and geometry but does not yet prove every interactive state is adaptive.


## CI checkpoint — Static Glass revision
[Run 46687733189](https://github.com/eznzz/UMDS-kit/actions/runs/46687733189), head `f0339f1cc09968e8691038c7ff18c4e0c9f40263`: all static checks passed; 171 browser tests passed, nine failed in 4.8 minutes. Previous rail and WebKit Glass failures no longer reproduce. All nine failures are the same incorrect catalog inventory expectation at 320/1440/3840 in Chromium/Firefox/WebKit. Actual catalog contains 31 sections with IDs and an additional section with aria-label `Data Grid width and novelty specimens`. Fixed test to assert all 32, including both inventory subsets, and report aria-label for anonymous geometry offenders. No CSS/HTML change or skipped tests. Subsequent all-section geometry assertions remain unverified until rerun. Do not merge yet; visual/performance acceptance remains pending.


## Optical Glass material checkpoint
Owner reported that the 94% Static Glass surface looked like Solid with wallpaper. Implemented the new material policy above, without restoring live filters. Added 5 canonical tokens and corresponding compatibility aliases (197 total expected); updated browser assertions for 76/78/32% alpha, gradients, inset rims and reset in Solid. Added matching Solid/Glass reference screenshots and theoretical tint contrast checks. Confirmed run 46703909970 (pre-Optical Glass head 2d919d7e9d52f8b8c7c35bf93cc65c5398992b61): static success; 180/180 browser tests passed (4.5 minutes), including all 32 catalog section geometry assertions. Optical Glass is a separate subsequent change; its CI and visual appearance must be verified. Verified source inventory 197/197 tokens and aliases, no missing Glass token references, byte-identical Dashboard/Compact, no live filters. No merge yet.


## Chart density checkpoint
PR #46 merged; final head e13b27fb71f20816765c97e272686d437828e844 CI [46705813094](https://github.com/eznzz/UMDS-kit/actions/runs/46705813094): static success, 174/180 browser tests. Six failed rail material assertions (expected 0.76, actual 0.78) across all three engines; grouped Glass selector specificity caused the rail tint override to lose. Fixed rail cascade without changing the agreed alpha values; preserve no live filters. Charts use the shared renderer and actual measured plot dimensions. Default Auto uses Compact for up to six values/categories and Full for more than six (except intrinsically compact Donut and Sparkline). Compact occupies one grid track, card max 40rem, plot width min(available, 40rem, count × 6rem + 4rem); Donut plot max 20rem. Full spans the available workspace, plot width 100%, with fixed/max height 14rem (224px). Explicit data-chart-width="full" or "compact" on a plot overrides Auto for Cartesian charts; Dashboard and catalog Area demonstrate Full. Sparkline remains max 20rem wide and 4rem high. Do not cap the accompanying Data Grid to the plot width: preserve the full card frame and text equivalent. Resize redraws measured SVG coordinates; thin axis labels where necessary, do not magnify fixed viewBox geometry. These thresholds are candidate decisions subject to visual acceptance at 320–3840 CSS px. Added cross-browser geometry regressions for both modes at 320/1440/2560/3840. Candidate expected 183 tests; CI and visual acceptance pending. Do not treat earlier 180/180 as evidence for new head.


## Material inheritance and Select checkpoint
Optical Glass material applies to Sidebar, shell headers, footer, informational cards, notification triggers and floating Notification Center, profile, menus and dialogs. Top-level rail uses 76% tint, information cards/footer/desktop bell 78%, floating overlays 90% with rim and temporary overlay shadow. Nested neutral surfaces inherit 32% surface tint, inputs 65%, disabled inputs 80%; chart wrappers and notification feed backgrounds are transparent to avoid redundant stacking. Preserve text opacity, semantic primary/status/selection/error/focus colors and explicit Solid islands. Native Select option lists remain opaque for platform legibility; no live filters. Reduced-transparency fallback remains opaque. Optical parameters are provisional until rendered contrast and visual acceptance.
Use `select.umds-select` and shared `components/select.css` for every native Select, including form and Data Grid filters, density, error and disabled specimens. Shared 40px Desktop / 44px mobile/coarse minimum height, 12px start and 40px end padding, 16px theme-aware chevron, visible focus/error/disabled and forced-colors native fallback. Native value/change events and platform option list retained. Dashboard short filter fields capped at 16rem and wrap; mobile can fill available width. Dashboard KPI group is uniform text-only (four cards, equal row heights); Sparkline is a separate catalog specimen, not selectively added to Dashboard KPIs.
Source audit: four Dashboard Select instances, seven catalog Select instances, all use the canonical class and shared stylesheet; Dashboard/Compact identical at inspected checkpoint. Updated prior opaque-grid/overlay assertions to validate the revised owner-requested material, preserved functional tests, added Select geometry and static inventory guards. Previous candidate run 46711010539 was queued at initial inspection; no new CI success or visual approval is claimed. Expected browser matrix 186 cases. No merge yet.

Final source check: 201 canonical tokens and 201 aliases, no missing aliases; all eleven Select instances canonical, four text-only Dashboard KPI cards, index/compact byte-identical. Removed the undefined optional Select background token in favor of the canonical input background token, which inherits the Glass material. Candidate CI still pending.


## Glass cascade CI checkpoint — PR #47
[Run 46712092906](https://github.com/eznzz/UMDS-kit/actions/runs/46712092906), head cb22c743f138b9deab3d1679863ac0106deb39de: static checks passed; 174/186 browser cases passed, 12 failed (3.6 minutes). Six failures selected the popup notification feed by document order instead of a regular Data Grid (expected 32%, actual transparent); six floating-surface failures reported 78% instead of 90% in all three engines and both themes. Corrected the regular grid locator, retained the 32% assertion and added explicit transparent popup feed checks in Dashboard and catalog. Elevated floating material specificity above the grouped card selector; kept notification context menu at 90%. Chart plot wrappers remain transparent; actual Data Grid tables keep inherited neutral material. Updated Glass stylesheet cache version on all demos. No design token or constitution change; no tests removed or skipped. New CI and visual acceptance pending; do not merge.


## Notification Feed Glass cascade checkpoint — PR #47
[Run 46716429780](https://github.com/eznzz/UMDS-kit/actions/runs/46716429780), head 9f71a7a4018800d64c4334d9f3d38697153db05b: all static checks passed; 180/186 browser cases passed, six failed (4.2 minutes). Dashboard Data Grid and floating overlay alpha checks now pass. All six failures are the catalog popup feed assertion at browser.spec.cjs:290 (expected 0, actual .32, both themes in Chromium/Firefox/WebKit). The general nested Data Grid rule and specialized popup feed rule have equal specificity in the catalog; the later generic declaration won. Move the popup feed exception after the generic rule, retaining the final opaque reduced-transparency override. Scope stays limited to popup feeds, not the full Notification Center tables. Reviewed Glass rules and loaded component styles for competing backgrounds; no new !important or material values. Bump Glass stylesheet cache version on all demos; existing test suite, constitution and tokens unchanged. Expected 186 browser cases; new CI and manual visual acceptance pending. Do not merge.

## v1.2 RC — Liquid & Motion composition candidate
PR #47 merged at 85b7ef35afab4abeab5416313268821556a5cee5; preceding CI #640 passed 186/186 plus static checks. Owner approved Liquid/Motion and requested composition, catalog rail, Select conformity and unified content. New candidate implements scoped third appearance, motion, measured composition without dense reordering, canonical filter labels and shared unified view. Existing Optical Glass unchanged. New CI, physical devices, contrast, performance and manual visual acceptance pending.

## CI #644 correction checkpoint
CI #644: 184/195, 11 failures. Fixed anchored popup geometry (fade only, stable measurement), exact Reduced Motion duration, capability-gated Liquid blur including unprefixed/prefixed computed styles, and source-monotonic measured skyline placement. Added geometry regression for overlaps/order/avoidable gaps across Dashboard and catalog widths. All prior scenarios retained; constitution/tokens unchanged. New CI and visual acceptance pending.

## CI #646 correction checkpoint
CI #646: 197/198; Notification Popup, Reduced Motion and all three packed geometry scenarios passed. Remaining WebKit Unified Liquid returned none despite capability. Candidate removes duplicate CSS capability gate, uses a real absolute aria-hidden sheet instead of a pseudo-element, preserves both property spellings and all material tokens. Existing Liquid test strengthened to check capability, 20px blur/150% saturation, opaque fallback and catalog unified view. 198 scenarios retained; constitution unchanged. New CI and visual acceptance pending.

## CI #648 attempt 2 correction checkpoint
195/198; all geometry passed; Chromium/Firefox regression was double-escaped regex; WebKit real sheet still computed none. Candidate resolves filter function lists from canonical root tokens, probes both CSS property spellings and writes concrete declarations in original CSS rules, with diagnostic logs. Geometry now includes standard and unified Dashboard/catalog (60 combinations across engines) within existing 198 scenarios. Manifest and tokens unchanged; CI and visual acceptance pending.

## CI #651 corrective checkpoint
Main 7516e7a: 196/198, all 60 geometry combinations passed. WebKit computed prefixed Liquid filter correctly; parent assertion assumed standard property exists. Chromium intrinsic notification growth exceeded viewport before re-positioning. Candidate anchors popup right edge in CSS layout and checks immediate bounds, verifies inactive supported filter aliases and catalog saturation. 198 scenarios preserved; CI and manual acceptance pending.

## Owner-approved Unified nested Glass checkpoint
Baseline main e472804d: CI #655 198/198, 60/60 geometry, 5/5 static; Pages #42 deployed. Owner approved replacing transparent Unified cards/KPIs/tables with canonical 32% nested optical tint, directional highlights and inset rims, with one live backdrop sheet and unchanged existing appearances. Added assertions to the existing Liquid scenario (198 tests and 60 geometry combinations retained). CI and manual visual/performance acceptance pending.

## CI #658 attempt 2 corrective checkpoint
195/198, static 5/5, geometry 60/60. All three engines failed the immediate #overview nested alpha assertion (Chromium .371241, Firefox .975, WebKit 1); legacy background transition is the likely cause. Candidate restricts permanent Unified nested material transitions to color, including Solid/fallback, and logs immediate/final computed color, independent decoded alpha, active transitions, tokens and both filter aliases. Exact 32% check retained, both catalog themes explicit; no changes to manifesto, tokens, filter roles or geometry. CI pending.

## Unified Liquid Glass Edition — owner-approved candidate
Main aa625abb, PR #50 CI #660: 198/198, 60/60 geometry. Sole Unified appearance/layout, migrated preferences, legacy URL redirects, original wallpapers, technical opaque fallback. Retired Optical CSS and four derivatives removed; historical token names retained for compatibility. CI/manual acceptance pending; no consumer sync.

## PR #51 owner-approved material correction
Unified-only layout, default Flat UI (Solid), one Glass switch enables Liquid. Restore conditional wallpaper selection and account-scoped preferences; retain legacy glass migration, original wallpapers, no Optical renderer. CI pending.
