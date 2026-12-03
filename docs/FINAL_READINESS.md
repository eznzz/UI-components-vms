# Universal Monitoring Design System Kit — Final readiness and acceptance dossier

Status: **release candidate / preparation for Final**, not a stable release.
Date: 2026-12-03. Main is the canonical implementation and documentation branch. The owner has approved Pietra Noctis Light and Dark; that approval is specific to the palette, not the entire system.

## Current release scope and authoritative contracts

- Canonical demo: Dashboard / Compact (byte-identical); Components is the visual and interaction reference; Classic is compatibility redirect.
- Framework-free tokens, shared CSS/JS and accessible native semantics. Local Inter / Arial fallback; Font Awesome icon-only. No consumer repository changes.
- Theme / appearance / typography preferences: Light/Dark/Auto, Solid/Liquid, Small/Standard/Large; Liquid wallpaper-specific Midnight Depth, Aurora Breeze and Pietra Noctis palettes; shared base backgrounds and material unchanged.
- Pietra Light Primary #3B3B3B, Dark #DCDCDC. Exact neutral overrides frozen for both modes. Aurora Primary #27675F / #74BAB1; Midnight #30476D / #A0B7E0. Semantic status colors and shared backgrounds remain independent.
- Foundations: three theme groups, semantic colors, then Spacing / Radius; 24px group separation and compact swatches. Notification Center count: Primary/on-primary, 14/600/20, minimum 20px, distinct attention semantics; actual alert severity remains semantic. Module badges unchanged.
- Overview/Sparkline: 24px padding, 16px narrow, 12px gap, 8px radius, Inter proportional lining numerals; 1/2/4 Summary grid tracks. Standalone and grouped Hint use 16px symmetric margins. Standalone Combobox retired; native/ARIA semantics retained in applicable controls.
- Detailed contracts: [Constitution](DESIGN_SYSTEM_CONSTITUTION.md), [Foundations](foundations.md), [Typography](typography.md), [Components](components.md), [Workspace](CONTINUOUS_WORKSPACE.md), [Compact Shell](compact-shell.md), [Integration](integration.md), [Namespace](namespace-migration.md), [Responsive audit](RESPONSIVE_AUDIT.md), [Performance](PERFORMANCE_ACCEPTANCE.md), [QA](qa.md). [CURRENT](../CURRENT.md) records current evidence; prior PR/RC references in the older sections are historical, not certification. [Roadmap](ROADMAP.md) tracks deferred work.

## Evidence available before this preparation commit

| Gate | Evidence | Status |
| --- | --- | --- |
| Palette approval | Owner approved Pietra Light/Dark; exact token locks added | Approved (palette only) |
| Prior deployment | SHA 02c36fe9d1ea10a6aab60481685949321f8a79d7, [Pages run 47011015566](https://github.com/eznzz/UMDS-kit/actions/runs/47011015566) | Success for prior revision |
| Prior static | [Foundations run 47011017573](https://github.com/eznzz/UMDS-kit/actions/runs/47011017573) static job 143928698619 | Success for prior revision |
| Prior browser | Same run still in progress at inspection; several rapid intermediate runs canceled | Not certified |
| Known regression history | [5c435350 run 47006895177](https://github.com/eznzz/UMDS-kit/actions/runs/47006895177): 258 passed / 45 failed; mobile overflow and other assertions. Later changes address some issues; no full current result yet. | Open until verified |
| Final source revision | Record exact main SHA after this commit, CI, deployment and visual artifacts | Pending |
| Published visual, accessibility and performance | No complete exact-revision evidence recorded | Pending |

## Mandatory release decision gates

| Gate | Required evidence | Status |
| --- | --- | --- |
| G1 Source integrity | Exact main SHA; no unreviewed changes; static token/namespace/JS/unit checks; confirm API/export and licensed assets; docs and live examples aligned | Pending exact SHA |
| G2 Browser and parity | Full existing Playwright Chromium/Firefox/WebKit suite green; every changed component matched in all hosts, modes, variants and viewports; actual Inter font rendered; no suppressed failures | Pending |
| G3 Deployment | Exact SHA successfully deployed to Pages; public smoke and screenshot artifacts of exact revision; no cache mismatch | Pending |
| G4 Manual visual | Owner reviews published Dashboard/Compact/Components, all palettes, focus and open overlays; confirm palette grouping, count, Overview, responsive rail, Side Sheet, independent Sparkline, data grid and charts | Pending overall |
| G5 Accessibility / responsiveness | Existing QA matrix, native zoom 80–200%, keyboard, screen reader, reduced motion/transparency, mobile iOS/Android, long strings and actual composited Liquid contrast; no claim of WCAG certification | Pending |
| G6 Performance | Complete valid comparative report (80 automated samples for specified subset) and manual target-hardware scenarios, frame-time/long tasks/CPU/memory, Liquid on/off and each relevant interaction, owner-reviewed regression thresholds | Pending |
| G7 Release scope | Resolve or explicitly defer roadmap gaps; reconcile RC labels; choose initial semantic version, pin exact reviewed SHA and record owner approval | Pending |
| G8 Checkpoint | Only after explicit authorization: immutable tag and GitHub Release, release notes, evidence links, restorable snapshot and rollback procedure; verify independent backup as applicable | Not authorized |

Any failing required gate blocks stable release. Do not equate palette/style approval, static pass, historical browser pass, deployment or incomplete measurements with release approval. No stable tag, version claim, or consumer synchronization without explicit owner approval.

## Release record — fill after verification

- Exact main SHA: pending.
- Version/tag: pending owner decision (1.0.0 may be considered only after reviewing existing version history and compatibility).
- Static/browser run and published deployment/smoke URLs: pending exact revision.
- Manual screenshots, device/browser/zoom evidence and performance report: pending.
- Scope, known limitations and approved exceptions: pending review.
- Owner final approval and date: pending.
- Release URL / snapshot / rollback SHA: pending.

## Operational notes

Freeze changes during exact-revision acceptance; new changes invalidate affected evidence. Preserve prior Git history and approved tags. The kit is a UI reference, not a notification backend, monitoring domain engine, or guarantee of production consumer integration. Host applications own event permissions, business data, persistence and security. A stable release is possible after all gates pass; current state is not ready to certify.


Catalog order: Typography (left) and Foundations (right) form the first pair of Half regions. Buttons and Checkbox form the next independent pair, followed by Text Fields and Select. On narrow containers each row stacks in source order. The menu follows the exact section source sequence. Foundations contains palettes, semantic states and Spacing / Radius only.


Data Grid row and select-all Checkbox reuse the canonical native Checkbox indicator (17px, theme Primary accent, identical state and focus presentation), via forms.css. Text-input editor rules exclude checkbox/radio and other non-text inputs. Grid labels provide a 24px desktop / 44px mobile or coarse-pointer hit area without changing the indicator size. Preserve keyboard, disabled, checked, partial selection and selection semantics. Dashboard and Compact inherit the same shared rules; their current grids have no selection checkbox specimens.


Dashboard is the canonical shell/rail and Personal Cabinet reference for Dashboard, Compact and Components. Components uses the same markup roles, shared style.css / compact-shell.css / desktop-rail.css and script.js controller; catalog-specific links remain. Expanded 112px, collapsed 56px, shared account-scoped storage, mobile Burger/drawer, profile, System Theme, Light/Dark/Auto, Liquid/Wallpaper and typography are unified. The catalog header preference shortcuts are retired to avoid duplicate controls; Dashboard link remains in the catalog hero. Notification Center specimen remains independent in Components, not an additional shell notification feed. Exact browser parity and owner review are required; no release authorization inferred.


## Final refinement — modal, Checkbox order and Hint
All Hint variants, including grouped, retain symmetric 16px block margins; parent gaps remain independent. Native Modal Dialog and Confirmation Dialog use fixed viewport inset and auto margins (Side Sheet remains right-aligned). Catalog order: Typography (left) and Foundations (right) form the first pair of Half regions. Buttons and Checkbox form the next independent pair, followed by Text Fields and Select. On narrow containers each row stacks in source order. The menu follows the exact section source sequence. Foundations contains palettes, semantic states and Spacing / Radius only.


## Final preparation — namespace cleanup and catalog sequence
VMS namespace cleanup is owner-authorized: remove tokens/legacy-vms.css (220 CSS aliases) and the six obsolete browser global API aliases. Canonical UMDS token names, component classes, public UMDS APIs and CommonJS exports remain unchanged. The only runtime exception is the isolated, idempotent preference migration in script.js: copy a valid retired theme value only if the canonical theme key is absent, then remove the retired key; existing account preferences retain precedence. Never write the retired key or introduce new compatibility aliases. Old releases remain recoverable in Git; consumers must update imports and identifiers atomically and remain pinned until separately authorized. No consumer repository changed; available organization code search returned no matches for the retired stylesheet, which is not an exhaustive dependency audit. Require exact-revision static/browser/Pages and owner visual evidence before Final.
Catalog order: Typography (left) and Foundations (right) form the first pair of Half regions. Buttons and Checkbox form the next independent pair, followed by Text Fields and Select. On narrow containers each row stacks in source order. The menu follows the exact section source sequence. Foundations contains palettes, semantic states and Spacing / Radius only.


## Performance optimization phase 1
Baseline frozen at 6ccc572618b87bb3afcb5619b054c0766293e7c9 (not a release tag). All external application scripts are discovered in head and deferred in dependency order; identical shared URLs permit cross-page cache reuse. Early account preference bootstrap precedes visible markup; the live controller remains authoritative. Charts inherit theme tokens through SVG CSS values and only rebuild on actual geometry changes. Removed obsolete Canvas rail-label measurements because 112/56px widths are fixed; animation geometry and material unchanged. Repair retired catalog selector in manual benchmark. No visual tokens, typography, icon shapes, layout endpoints or Liquid material changed. Source-level reduction is verified by static checks; measured LCP, frame intervals and device performance remain pending. Font/icon subset, bundles, lazy rendering and FLIP require controlled comparison and visual verification before activation.


### Automated diagnostic comparison (phase 1)
Performance comparison CI now pins the pre-optimization baseline 6ccc572618b87bb3afcb5619b054c0766293e7c9 and exact candidate GitHub SHA. Its independent headless Chromium runner records 64 samples (390/1440px, Dashboard/Components, Light/Dark, Solid/Liquid, Pietra wallpaper, two alternating repetitions per revision); cold and repeat navigation, FCP, observed LCP/CLS session, navigation timings, local transfer/decoded bytes, DOM count, external resources and scripted scroll rAF P95/FPS/long tasks. Report JSON is retained as a workflow artifact, with errors and valid sample counts. Shared CI/localhost results are diagnostic, not field INP, network-realistic or physical-device GPU evidence; no numerical improvement claimed before evidence. The full headed manual runner now accepts UMDS_BENCHMARK_APPEARANCE, UMDS_BENCHMARK_THEME and UMDS_BENCHMARK_WALLPAPER and verifies actual preferences; run separately for each desired combination, using the new baseline and exact candidate. Existing 80-sample validation remains per combination. Font/icon subset, layout containment and FLIP are deliberately deferred until baseline data and visual parity checks are available.


### Mobile drawer scrolling correction
At mobile widths the shared rail remains viewport-bounded; the navigation list is an independently scrolling flex child (min-block-size 0, overflow-y auto, native vertical touch pan, overscroll containment). Personal Cabinet footer is nonshrinking and stays accessible, including safe-area bottom padding. Lock document scrolling only while the mobile drawer is open; unlock before fragment navigation, preserving keyboard focus. Desktop widths, menu styling, palettes and material are unchanged. Test actual wheel scrolling, reachable final item, fixed footer, background scroll isolation and close/navigation across Dashboard, Compact and Components in Solid/Liquid, short and normal viewports; physical touch-device verification remains a manual gate.


## Integrated performance candidate — 2026-12-03
PR #64 includes the mobile stabilization (#63) and Inter experiment (#65) histories. Candidate `f4bfe36f3aac4ccf46ff1b9ea4b904df973a556f` achieved 78/78 candidate visual, 78/78 Inter parity, 3/3 icon parity, and 192/192 main-vs-candidate diagnostic measurements plus 64/64 isolated Inter measurements. Foundations static passed; browser 340/342 due to two Chromium internal font-name assertions, corrected in subsequent source. See [performance evidence](PERFORMANCE_ACCEPTANCE.md). Current exact-head CI must pass before merge; prior published visual checks cover existing production only. Physical iOS/Android, native zoom, accessibility/visual owner review, target-device performance and approval of regression thresholds (including Components LCP), exact deployed SHA, and explicit initial stable version/checkpoint authorization remain outstanding. Do not certify them from CI.
