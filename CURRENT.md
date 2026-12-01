# CURRENT — UMDS-kit Responsive Analytical Edition

**Checkpoint:** 2026-12-01  
**Release:** v1.1 RC, candidate only (not stable).  
**Main baseline:** PR #45, 18df1032a24df00f8d8e335a60efd468e9889a08.  
**Candidate:** [PR #46](https://github.com/eznzz/UMDS-kit/pull/46), feat/responsive-system-rework; Optical Glass material revision.  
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
| 5a — Static Glass and final rail cleanup | Implemented | Removed remaining sidebar notification styles; four checked-in offline-softened raster assets; no runtime filter/backdrop-filter; opaque floating panels. |
| 5b — Optical Glass material | Implemented; review pending | Owner reported wallpaper-only effect. Reduce shell/card alpha, avoid nested opacity, add gradient and inset highlights, preserve opaque overlays and static artwork. |
| 6 — CI | 180/180 before Optical Glass; new recheck pending | Run 46687733189: static success; 57/60 in each browser. All nine failures at catalog inventory assertion: 31 expected versus 32 actual (31 ID sections plus Data Grid width/novelty specimen). Corrected inventory assertion; geometry remains tested for every section. |
| 7 — Visual acceptance | Pending | Manual component states, long content, typography/zoom, contrast, physical devices, performance and published Pages. |

Every stage has a separate checkpoint commit in Git history. Earlier documents and decisions retained in Git history rather than competing appendices.

## Current implementation
- Dashboard/Compact canonical and byte-identical. Grid 1/2/3/4 tracks at available main width 44/72/100rem, mobile 1, workspace ceiling 160rem. Catalog 1/2/3 tracks at 90/126rem viewport; dense sections span all.
- Charts: plot 14rem height, 40rem max width; sparkline 4rem height; resize redraw with measured coordinates. Fields 28rem cap in specimens. Typography only Small/Standard/Large; no automatic viewport scaling.
- Rail 96–112px tablet, 112–160px desktop, 56px collapsed, primary labels measured, no animated width. No Notification Center trigger, attention badge or destination in Sidebar. Desktop bell fixed at upper right, mobile header bell unchanged. Attention and per-module unseen counters separate.
- Notification popup adaptive 330–480px, below bell, independent feed scroll, ellipsis «Прочитать всё», close X, whole-row navigation/chevron, dot-only novelty. Full center retains headers and borders; sole mass Seen action independent of Ack.
- Theme panel uses shared Switch & Radio, 12px padding, 32px desktop/44px touch rows, groups separated, no redundant inner border. Immediate account-scoped preferences and wallpaper switcher retained.
- Static Glass uses a single fixed aria-hidden raster layer without live CSS filter, backdrop sampling, Canvas, element opacity or animation. Four original owner-supplied 1920×1080 WebP files remain unchanged; four offline derivatives (`*-soft.webp`, 640×360) are Gaussian-softened at radius 16 on the original 1920×1080 raster, then Lanczos-resized and encoded as WebP quality 70. This compact derivative resolution is a candidate choice for intentionally soft wallpapers, subject to ultrawide visual acceptance. Use `scripts/prepare_glass_wallpapers.py` to regenerate offline with Pillow. Keep sharp originals for selector preview only. Optical Glass is a static, Liquid Glass-inspired material, not native optical refraction. Sidebar/TOC use 76% semantic background alpha, primary information cards and shell headers 78%, nested KPI surfaces 32% over their parent; nested chart wrappers are transparent. A 25% canvas wash over the prepared wallpaper and a contrast-adjusted muted foreground (65% muted + 35% text) support readability. Directional surface gradients and theme-specific inset edge highlights create a visible glass boundary without changing geometry, live filters or elevation. This is a Glass-only exception to Flat UI; Solid and reduced-transparency fallback have no optical gradient/rim. Interactive floating panels/dialogs, controls, tables, chart plots, selected and active surfaces remain opaque. Preserve native status badge styles. No live backdrop blur; prior 12px backdrop policy and runtime 16px filter are superseded. Reduced transparency and unsupported color-mix fall back to Solid; a semantic gradient covers missing artwork. CI checks actual asset hashes, decoded image dimensions, no live filters, alpha, account isolation and theme switching. Performance and visual acceptance remain pending.
- 192 canonical tokens and corresponding aliases verified by source comparison, no duplicate HTML IDs, index/compact identical at inspected checkpoint. Full CI is still the authoritative validation.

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
