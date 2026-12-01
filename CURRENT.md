# CURRENT — UMDS-kit Responsive Analytical Edition

**Checkpoint:** 2026-12-01  
**Release:** v1.1 RC, candidate only (not stable).  
**Main baseline:** PR #45, 18df1032a24df00f8d8e335a60efd468e9889a08.  
**Candidate:** feat/responsive-system-rework.  
**Authority:** [Recreated Constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md) · [Responsive audit](docs/RESPONSIVE_AUDIT.md).

## Verified baseline
[PR #45 CI 46677698672](https://github.com/eznzz/UMDS-kit/actions/runs/46677698672): static success; browser 148/162, 14 failed (11 old rail width assertions after long footer label expanded rail, one transient rail geometry failure, two WebKit pseudo-element filter computed-style failures). PR #44 restored the four original WebP files to main; blur and wallpaper collection controls already merged. No regression is waived. Pages publication and physical-device acceptance are not verified.

## Global checkpoints
| Stage | Status | Change |
|---|---|---|
| 1 — Audit | Source review complete; visual audit open | Reviewed major CSS/JS families, existing CI logs and 31 catalog sections; identified unbounded chart geometry, stretched cards, limited catalog composition and inconsistent floating panels. |
| 2 — Foundations/grid | Implemented | Shared responsive tokens; available-width Dashboard tracks, bounded plots, catalog specimen widths. |
| 3 — Shell/overlays | Implemented | Bounded rail without width animation, desktop upper-right bell, mobile header bell, 330–480px notification popup, theme spacing, real wallpaper layer. |
| 4 — Catalog/test matrix | Implemented | 31 section geometry checks, wide catalog tracks, shared overlay bounds, three typography scales and six appearance screenshots. |
| 5 — Documentation | Candidate recreated | Single constitution; responsive audit inventory; supporting docs defer to current contract. |
| 6 — CI | Pending | New suite expected 180 cases across Chromium/Firefox/WebKit. Do not equate authored tests with passed tests. |
| 7 — Visual acceptance | Pending | Manual component states, long content, typography/zoom, contrast, physical devices, performance and published Pages. |

Every stage has a separate checkpoint commit in Git history. Earlier documents and decisions retained in Git history rather than competing appendices.

## Current implementation
- Dashboard/Compact canonical and byte-identical. Grid 1/2/3/4 tracks at available main width 44/72/100rem, mobile 1, workspace ceiling 160rem. Catalog 1/2/3 tracks at 90/126rem viewport; dense sections span all.
- Charts: plot 14rem height, 40rem max width; sparkline 4rem height; resize redraw with measured coordinates. Fields 28rem cap in specimens. Typography only Small/Standard/Large; no automatic viewport scaling.
- Rail 96–112px tablet, 112–160px desktop, 56px collapsed, primary labels measured, no animated width. Desktop bell fixed at upper right, mobile header bell unchanged. Attention and per-module unseen counters separate.
- Notification popup adaptive 330–480px, below bell, independent feed scroll, ellipsis «Прочитать всё», close X, whole-row navigation/chevron, dot-only novelty. Full center retains headers and borders; sole mass Seen action independent of Ack.
- Theme panel uses shared Switch & Radio, 12px padding, 32px desktop/44px touch rows, groups separated, no redundant inner border. Immediate account-scoped preferences and wallpaper switcher retained.
- Real isolated wallpaper layer in all demos; 16px image blur, 12px backdrop blur and 94% surface alpha independent. Original art unchanged; Solid/reduced transparency fallback. WebKit fix requires CI confirmation.
- 192 canonical tokens and corresponding aliases verified by source comparison, no duplicate HTML IDs, index/compact identical at inspected checkpoint. Full CI is still the authoritative validation.

## Acceptance and release gates
1. Run candidate CI, resolve all regressions against updated contract.
2. Inspect mobile/tablet/desktop/ultrawide 320–3840 CSS px. Review all component variants, overlay open states, keyboard, touch, zoom, long content. Six appearances and three font scales; screenshots are evidence, not automatic visual approval.
3. Tune 160rem workspace cap, spans and panel geometry after visual review. Confirm real-device contrast and rendering performance; do not claim WCAG or FPS results without measurements.
4. Update this checkpoint and manifest with verified results. Merge only after acceptance gate; verify exact Pages publication. No stable release or consumer synchronization yet.

**Known scope:** Classic remains compatibility. Date Picker, Pagination and File Preview are catalog specimens, not integrated dashboard workflows. This revision improves source composition and geometry but does not yet prove every interactive state is adaptive.
