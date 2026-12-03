# Release candidate QA — Responsive Analytical Edition

## Active acceptance contract

Use [Continuous Workspace](CONTINUOUS_WORKSPACE.md) for all geometry assertions. Test Full/Half/Third actual track widths, 916/1382 content breakpoints, 12/16/24 region padding, 24/32 row gap, 16 column/component gap, 8 field/header gap, 24 group/action spacing. Check no duplicate margins, tall neighbors, wrapping, bounded/intrinsic/fluid widths, 3 local tile tracks and 3072 shell cap. Compare Solid/Liquid computed geometry; require exact main CI and deployment, native zoom and owner review. Earlier Skyline or universal 900px expectations are superseded.

## Version checkpoints and history policy

Owner proposal: use immutable approved version checkpoints instead of accumulating intermediate development narratives in active documentation. Main remains the sole active canonical branch. Each separately owner-approved version must pin an exact main commit via a Git tag and GitHub Release, record the test/deployment/visual evidence and preserve a restorable source snapshot. Never move an approved tag; corrections receive a new version. Use semantic versioning (major incompatible, minor compatible feature, patch compatible fix). A release checkpoint is not a substitute for an independent backup of repository and any external data. Historical PR/commit evidence stays in Git; active documents can be condensed after recording the approved checkpoint. Do not rewrite Git history or delete tags/releases. Delete obsolete branches only after confirming their contents are retained and obtaining explicit approval for cleanup. The initial version number and checkpoint SHA require a separate owner decision; do not infer a stable release from component acceptance.


## Active QA procedure — main-first

`main` is the sole active development, canonical implementation and documentation branch of UMDS Kit. Commit changes directly to main, run CI against the exact main revision, verify GitHub Pages deployment, then perform owner visual acceptance on the published revision. No separate canonical/candidate branch or parallel preview implementation is required. Historical branches, PRs and candidate reports are archival evidence, not current instructions. Stable release tags and consumer synchronization still require explicit approval.

A correction to component X (font family, size, weight, line height, spacing, geometry, material or state) must propagate through the shared canonical implementation to every instance of the same semantic type and variant in Dashboard, Components and Compact. Inventory all occurrences, remove conflicting page-specific duplicates, and verify computed styles and actual Inter delivery for relevant scripts and weights. Document legitimate variant/device/state exceptions; a CSS font-family declaration alone is insufficient. Shared Overview summary uses charts.css and shared label/value/caption roles, 24px padding (16px on narrow screens), 12px gap and 8px radius. Shared standalone Hint uses symmetric 16px margins; gap-managed groups own spacing (no double margins). Shared Patterns use 16px group gaps. Font Awesome is icon-only. Inter is served locally under SIL OFL 1.1; verify actual rendered glyphs.

Record exact SHA, CI results, deployment identity and owner visual verdict separately. Historical matrices below are not current acceptance totals. Do not equate published availability with revision identity.


> The [Design System Constitution](DESIGN_SYSTEM_CONSTITUTION.md) defines normative policy; [Responsive audit](RESPONSIVE_AUDIT.md) describes coverage and [CURRENT](../CURRENT.md) records revision-specific evidence. PR #56 is merged; final visual, deployment, performance and manual acceptance remain pending. A merge is not stable certification.

The static and browser CI jobs remain strict. Manual visual and accessibility approval is required before stable release.

Core: `python3 tests/check_foundations.py`; `node tests/basic.test.cjs`; `node tests/advanced.test.cjs`; `node tests/files.test.cjs`; `node --test tests/performance-probe.test.cjs`; `node --test tests/performance-compare.test.cjs`; syntax check all tracked JS/CJS as in Foundations CI.
Local browser setup: npm install --no-save --no-package-lock @playwright/test@1.51.1; npx playwright install chromium firefox webkit.
Core: npx playwright test tests/browser.spec.cjs --retries=0.
Full suite: npx playwright test --retries=0. All Core assertions are retained.

## Revision-specific automated acceptance

PR #56 merged at `8db081516960335530ad57d7a63f7abc2367ec85` with owner authorization; identical tree to final candidate `70044bb70d9b736e3ed13a807e7ea80e9f6ebf9a`. [Foundations run](https://github.com/eznzz/UMDS-kit/actions/runs/46934733084) confirms static PASS, Probe 5/5, Runner 13/13, Core 261/261 on that candidate. Candidate Visual 78/78 and Published Pages 66/66 were confirmed on earlier revision `2a7a187d1eb67c53181a2d544d90b02c8a234804`, not the final candidate. The target counted matrix is 423 tests; only 279 confirmed on the final candidate. Additional static checks are not included in that count.

| Gate | Workflow / target | Evidence required |
| --- | --- | --- |
| Foundations static + Core | foundations.yml; exact main SHA | Current full suite; logs and SHA |
| Local visual regression (optional existing workflow) | candidate-visual.yml; manually run on main | Exact main SHA and screenshot/HTML artifacts; no separate candidate branch |
| Published Pages | pages-visual.yml; deployed Pages URL | 66/66, report and separate exact deployment SHA evidence |
| Deployment | pages build and deployment | Successful publication of intended main revision |

Record run URLs, checked-out SHA, target deployment SHA where applicable, counts, failures/skips, environment and artifacts. A successful Published Pages run alone does not establish deployed revision identity. Git tree equality supports source equivalence but is not a separate CI run. Do not waive assertions or combine historical counts as final acceptance. Main CI/publication are unverified at this checkpoint.

## Visual acceptance gate
Review actual screenshots from the exact main commit, both themes, desktop 1280 and mobile 390. Core: dashboard, foundations, picker, accordion, notification/context overlays. Verify real font/icon delivery (not just link declarations), spacing, clipping, contrast, flat surfaces and focus. HTML artifacts are published. Screenshots are not approved merely because CI passed.

Manual matrix: both themes, 320/360/375/390/428/600/768/1024/1280/1440/1920/2560/3440/3840 CSS px widths, native browser zoom 80–200%, keyboard-only, reduced motion, localized long strings, popup clipping, native dates, file preview fallback, focus restoration, actual iOS Safari and Android Chrome, screen reader. No approved screenshot baseline yet. WCAG 2.2 AA is a target, not certification. Consumers may synchronize only a reviewed pinned snapshot after visual approval.

Canonical Dashboard at index.html: verify responsive Compact rail geometry, no desktop Topbar, bottom profile, footer, absence of decorative borders/shadows, bounded disclosure and persisted theme across Compact/Classic. Verify classic.html and workspace.html redirect, preserving query/hash. Component catalog remains its dedicated documentation shell.

Expanded rail is content-measured within 96–112 CSS px at 768–1199px and 112–160 CSS px at 1200px and wider; collapsed rail is 56 CSS px; mobile under 768px uses Burger. Check both themes. Check narrow content, disclosure containment and functional control boundaries.

Minimal Enterprise: verify token contrast (normal text >=4.5:1, functional borders >=3:1 across primary surfaces), computed control borders and typography weights, inactive/active rail icons, neutral KPIs, both themes. Existing regression suite retained; visual review of exact deployed main revision required.

Analytical Edition: verify every Compact navigation item's default, active, hover, pressed and keyboard focus states, exactly one aria-current=page, on-primary icon/text, neutral inactive icons, monochrome logo/avatar, theme persistence, and responsive rail/drawer geometry. Verify actual/plan/forecast distinctions in future analytical specimens. Full visual/device/AT acceptance remains required.

Typography reference gate: static checks reject raw font-size/weight declarations and unapproved explicit families in canonical component CSS; browser tests explicitly set the Large preference before comparing the canonical role table in both themes, then separately verify Small, Standard and Large caption/body scales. This does not prove every possible consumer variant or actual downloaded font rendering; manual font-loading/fallback/device review remains required.

Inactive Module: verify exact colors, unchanged geometry, no href/tab stop/aria-current, no navigation on click, no hover or active fill, both themes, and one available current item. Host access enforcement is separate.

Responsive navigation gate: desktop internal toggle bounds, canonical labels and wrapping for long translations, both rail ranges, per-account preference persistence and isolation, mobile closed drawer/inert content and focus restoration, count 0/1/9/10/99, clipping at 320/360/375/390/428/767 widths, both themes. Manual touch/AT/device visual QA required.

Regression: verify all navigation glyphs 16px across the viewport/theme matrix; preserve existing single-line assertions for canonical desktop labels where tested, and separately verify long translations wrap without clipping or shrinking. Notification Center trigger is not a Sidebar destination. Verify internal toggle geometry and permanent visibility; preserve mobile focus restoration after fragment navigation.

Check independent module and attention counts, badge bounds in both desktop widths and mobile drawer, header bell, no Burger badge, filters, explicit seen vs acknowledgment, visible New marker and state in grid and cards, no selection/status loss. Device and AT review pending.

## Liquid & Motion candidate QA
Verify migration, single Unified layout, all three wallpaper collections (Midnight Depth, Aurora Flow, Pietra Noctis; Light/Dark variants), selected indicators and original Midnight Depth upscale; verify Liquid persistence, opaque fallback, motion/reduced-motion, packed multi-track geometry, catalog sidebar navigation, unified workspace and Select computed style. Verify iOS Safari/Android Chrome on physical devices, rendered contrast and GPU/scroll performance before acceptance. No WCAG certification.

Owner-approved material correction: Unified is the only layout; default Auto/Solid/Standard. The canonical Glass switch enables only Liquid, preserving Light/Dark/Auto, wallpaper and typography. Legacy glass migrates to liquid; solid and liquid are preserved. No Optical renderer. Wallpaper selector is conditional; unsupported live material retains opaque fallback.

## PR #56 targeted manual verification

- Catalog: one Auto/Light/Dark Select, separate Glass Switch, Dashboard navigation, content-aligned footer; shared desktop rail styling, no duplicate theme control; verify exact profile inset.
- Skyline: independent Sparkline tile, source/keyboard order, natural height recovery, no overlap or unintended whitespace; generalized backfill remains deferred unless a defect is demonstrated.
- Side Sheet: native modal focus/inertness, 240 ms entry/exit with native modality retained until exit completes, immediate Reduced Motion close, visible Switch label and Space keyboard interaction, validation, pending save guard, discard confirmation, conflict/uncertain outcomes and focus return. Demo behavior is not production mutation certification.
- Native zoom: record browser, OS, actual zoom setting (80–200%), viewport, theme, material, typography, clipping/reflow and accessible controls; CSS viewport simulation is not native zoom.
- Performance: follow [comparative protocol](PERFORMANCE_ACCEPTANCE.md). Require 80 complete valid unique automated samples plus manual mode/theme/resize/navigation/trace scenarios; record hardware, actual zoom and raw evidence. Unit tests validate tooling, not rendering speed. No numerical regression budget has been approved; owner review of deltas remains required.

Stable release requires all outstanding gates, aligned normative documentation/version labels and explicit owner acceptance. No downstream pin or stable tag based solely on merge or CI. Notification System expansion is separate future scope.


## Mandatory cross-page component conformity (owner instruction, 2026-12-03)
Components is the normative visual reference. Every change to a component requires inventory of all instances in Dashboard, Compact and Components, including dynamically rendered instances and variants. Reuse shared source, compare computed typography, colors, padding/gap, radius, border, surface, focus and state in matching variants across Light/Dark, Solid/Liquid, Small/Standard/Large and mobile/desktop. Do not approve a change based only on the catalog or declared CSS. Run static, cross-page browser and published visual checks against the exact revision; CI failure blocks acceptance. Record exceptions and uncovered instances. Hint has explicit standalone (16px top and bottom) and grouped (zero margin; parent owns the gap) roles. Notification Center count uses Inter 14px/600/20px, min 20px badge; sidebar counts and notification message/title typography remain unchanged. Heading and list share the text inset. Liquid reduces paint complexity by sharp rim, isolated wallpaper, static data-grid surfaces, animation-frame-coalesced popup positioning and shared incremental chart redraw, deferred during rail motion. Preserve tint and reduced-motion/transparency preferences. Comparative FPS, frame-time and CPU measurements on target devices remain mandatory before performance acceptance; no measured improvement is claimed from source edits alone.


## Final acceptance gate — current
Use the [readiness dossier](FINAL_READINESS.md) as the consolidated sign-off checklist. Verify exact main SHA, full static/browser suite and published checks, owner visual acceptance, real mobile/keyboard/AT and zoom matrix, all approved palettes and preference combinations, Notification Center Primary/on-primary count computed styles, invariant backgrounds, actual Inter glyphs, and comparative Liquid performance. Canceled or earlier results cannot certify the release. Preserve failing assertions and repair the source; no release based on a partial suite.


## Final preparation — namespace cleanup and catalog sequence
VMS namespace cleanup is owner-authorized: remove tokens/legacy-vms.css (220 CSS aliases) and the six obsolete browser global API aliases. Canonical UMDS token names, component classes, public UMDS APIs and CommonJS exports remain unchanged. The only runtime exception is the isolated, idempotent preference migration in script.js: copy a valid retired theme value only if the canonical theme key is absent, then remove the retired key; existing account preferences retain precedence. Never write the retired key or introduce new compatibility aliases. Old releases remain recoverable in Git; consumers must update imports and identifiers atomically and remain pinned until separately authorized. No consumer repository changed; available organization code search returned no matches for the retired stylesheet, which is not an exhaustive dependency audit. Require exact-revision static/browser/Pages and owner visual evidence before Final.
Catalog order: Typography (left) and Foundations (right) form the first pair of Half regions. Buttons and Checkbox form the next independent pair, followed by Text Fields and Select. On narrow containers each row stacks in source order. The menu follows the exact section source sequence. Foundations contains palettes, semantic states and Spacing / Radius only.
