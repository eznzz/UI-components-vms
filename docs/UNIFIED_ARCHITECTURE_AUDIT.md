# UMDS Unified Architecture — audit and proposed contract

Status: design/implementation candidate, not an approved replacement Constitution. Parent issue: [#59](https://github.com/eznzz/UMDS-kit/issues/59). Audited baseline: `6985fce6e1df032ef5ee81192b19821f6b01fa95`. Owner reported gaps at native zoom 125%, inconsistent Components grid even at 100%, unequal rail width, uncentered catalog caption, asymmetric Hint spacing and inconsistent Shared Patterns spacing. Prior catalog control/motion refinements must be preserved. No new runtime changes in this audit.

## Source inventory and findings

| Source | Current behavior | Problem / next validation |
| --- | --- | --- |
| tokens/tokens.css | 212 unique declared UMDS token names; 31 color roles, 29 typography size roles, 10 spacing roles, 6 radius roles | Role count is not count of distinct colors; retain semantic APIs, consolidate base values after contrast/geometry review |
| components/composition.js | Source-ordered Skyline with monotonic cursor and full-width barriers; active threshold differs for catalog and Dashboard | Cannot revisit holes before cursor; owner screenshots show gaps; assess semantic grouping and bounded row planning rather than dense visual reorder |
| components/responsive.css | Dashboard container breakpoints 44/72/100rem; catalog viewport breakpoints 90/126rem plus nested 94/126rem grids | Different coordinate systems and nested grids; unify around measured available content width |
| components/responsive.css + script.js | Catalog rail fixed 13.5rem; Dashboard measures label text | Shared appearance but separate geometry; inventory actual bounds before selecting shared width policy |
| components/catalog.css | Hint margin block-start 1rem, block-end zero | Define symmetric rhythm and avoid double spacing inside gap-managed groups |
| components/patterns.css | Header gap, paragraph margin and action gap use separate values | Define explicit local spacing contract and test computed geometry |
| tokens/tokens.css | Workspace cap 160rem; minimum layout column 20rem | Review cap for Grid; Feed entire shell max 1920 CSS px, centered |

## Owner requirements / proposed implementation sequence

1. Minimal foundations: reduce redundant color shades and near-identical size values; preserve semantic token names, status/focus distinctions, accessible contrast, analytical chart categories, existing compatibility. Candidate base palette: existing canvas/surface/subtle/border/control-border/text/muted/accent plus success/warning/error; retain required on-colors and state distinctions. Candidate standard type ladder 12/14/16/20/24/32px, controls 32/40/48px and 44px touch, common radius 6/8/12/pill, common spacing 4/8/12/16/24/32/48/64px. These values are proposals, not approved deletion or accessibility certification. Compare Solid/Liquid radius choices and typography scaling before changing.
2. Layout prototype: inventory direct tiles, semantic groups and intentional full-width barriers. Define deterministic container-width-driven track policy and source-order-compatible row planning. Allow bounded span selection based on intrinsic min/preferred/max sizes; do not blindly stretch charts, reorder keyboard focus or guarantee zero whitespace for arbitrary rectangles. Compare avoidable empty area, total extent, overflow, order and layout churn with Skyline on representative fixtures including screenshot-inspired three-track Dashboard and catalog. Unit tests first; browser fixture and owner review before switching production renderer.
3. Integration: shared Sidebar measurement/bounds and centered catalog caption; symmetric Hint spacing and consistent Shared Patterns rhythm; preserve header controls, focus, mobile and motion. No global motion changes without measured evidence.
4. Grid acceptance: native zoom 80–200% including 100/125/150/175/200, CSS viewport 320–3840 and 5120 where feasible, all themes/materials/type scales, long labels, accessibility, actual devices and performance. Simulated viewport is not native zoom.
5. Only after owner approves Grid: add account-scoped Feed/Grid preference independent of theme, material, wallpaper and type scale. Feed = single column of components; entire Sidebar + Content + Footer shell centered, max 1920 CSS px (not physical display resolution). Grid = adapt to available Full HD/wide/ultrawide workspace; review 160rem cap, preserve local readable widths and intrinsic sizes. Shared components and renderer, not duplicated pages. Grid default remains proposal. Mobile single-column fallback.
6. Final: reconcile Constitution, CURRENT, Roadmap, QA and conflicting version labels; owner approval before stable tag, consumers or Notification System expansion.

## Token inventory (exact declarations; values may be aliases)

### colors

| Token | Declared values (source order, distinct) |
| --- | --- |
| `--umds-color-info` | `#24518F` / `#81B4F1` |
| `--umds-color-warning` | `#92400E` / `#FBBF24` |
| `--umds-color-destructive` | `#B42330` / `#FFA8AE` |
| `--umds-color-on-destructive` | `#FFFFFF` / `#121418` |
| `--umds-color-info-bg` | `#EFF6FF` / `#263344` |
| `--umds-color-warning-bg` | `#FFFBEB` / `#3B2C13` |
| `--umds-color-success-bg` | `#ECFDF5` / `#123529` |
| `--umds-color-error-bg` | `#FEF2F2` / `#44252B` |
| `--umds-color-selected-bg` | `#E6E9ED` / `#39404F` |
| `--umds-color-unseen-bg` | `var(--umds-color-surface)` |
| `--umds-color-unseen-marker` | `#30476D` / `#A0B7E0` |
| `--umds-color-disabled-text` | `#626B79` / `#A4ADBB` |
| `--umds-color-inactive-module` | `#78818F` / `#798392` |
| `--umds-color-overlay` | `rgba(18,20,24,.65)` / `rgba(0,0,0,.65)` |
| `--umds-color-primary` | `#30476D` / `#A0B7E0` |
| `--umds-color-primary-hover` | `#293D5E` / `#B1C4E6` |
| `--umds-color-primary-active` | `#23334E` / `#C1D0EB` |
| `--umds-color-on-primary` | `#FFFFFF` / `#121418` |
| `--umds-color-text` | `#232833` / `#E4E7ED` |
| `--umds-color-muted` | `#596373` / `#A4ADBB` |
| `--umds-color-canvas` | `#F4F5F7` / `#121418` |
| `--umds-color-surface` | `#FFFFFF` / `#1C2027` |
| `--umds-color-surface-subtle` | `#EFF0F3` / `#242831` |
| `--umds-color-border` | `#D1D5DC` / `#454B57` |
| `--umds-color-control-border` | `#758091` / `#748196` |
| `--umds-color-focus` | `#30476D` / `#A0B7E0` |
| `--umds-color-focus-ring` | `rgba(48, 71, 109, .18)` / `rgba(160, 183, 224, .22)` |
| `--umds-color-error` | `#B42330` / `#FFA8AE` |
| `--umds-color-success` | `#067647` / `#6CE0B0` |
| `--umds-color-input-bg` | `#FFFFFF` / `#121418` |
| `--umds-color-input-disabled-bg` | `#E9EBEF` / `#242831` |

### type

| Token | Declared values (source order, distinct) |
| --- | --- |
| `--umds-type-caption-size` | `0.75rem` / `0.625rem` / `0.6875rem` |
| `--umds-type-label-size` | `0.8125rem` / `0.6875rem` / `0.75rem` |
| `--umds-type-body-size` | `0.875rem` / `0.75rem` / `0.8125rem` |
| `--umds-type-button-size` | `0.875rem` / `0.75rem` / `0.8125rem` |
| `--umds-type-input-size` | `0.875rem` / `0.75rem` / `0.8125rem` |
| `--umds-type-navigation-size` | `0.875rem` / `0.75rem` / `0.8125rem` |
| `--umds-type-data-size` | `0.875rem` / `0.75rem` / `0.8125rem` |
| `--umds-type-data-compact-size` | `0.8125rem` / `0.6875rem` / `0.75rem` |
| `--umds-type-table-header-size` | `0.75rem` / `0.625rem` / `0.6875rem` |
| `--umds-type-badge-size` | `0.75rem` / `0.625rem` / `0.6875rem` |
| `--umds-type-section-size` | `0.9375rem` / `0.8125rem` / `0.875rem` |
| `--umds-type-panel-size` | `1.0625rem` / `0.9375rem` / `1rem` |
| `--umds-type-heading-size` | `1.25rem` / `1rem` / `1.125rem` |
| `--umds-type-page-title-size` | `1.5rem` / `1.25rem` / `1.375rem` |
| `--umds-type-display-size` | `2rem` / `1.5rem` / `1.75rem` |
| `--umds-type-kpi-size` | `2rem` / `1.5rem` / `1.75rem` |
| `--umds-type-chart-label-size` | `0.75rem` / `0.625rem` / `0.6875rem` |
| `--umds-type-mobile-input-size` | `1rem` |
| `--umds-type-brand-size` | `0.875rem` |
| `--umds-type-brand-compact-size` | `0.75rem` |
| `--umds-type-brand-mark-size` | `1.25rem` |
| `--umds-type-avatar-size` | `0.8125rem` |
| `--umds-type-avatar-large-size` | `1rem` |
| `--umds-type-profile-name-size` | `0.875rem` / `0.75rem` / `0.8125rem` |
| `--umds-type-rail-size` | `0.75rem` / `0.625rem` / `0.6875rem` |
| `--umds-type-rail-active-size` | `0.75rem` / `0.625rem` / `0.6875rem` |
| `--umds-type-body-emphasis-size` | `0.875rem` / `0.75rem` / `0.8125rem` |
| `--umds-type-navigation-active-size` | `0.875rem` / `0.75rem` / `0.8125rem` |
| `--umds-type-nav-count-size` | `.625rem` |

### spacing

| Token | Declared values (source order, distinct) |
| --- | --- |
| `--umds-space-1` | `0.25rem` |
| `--umds-space-2` | `0.5rem` |
| `--umds-space-3` | `0.75rem` |
| `--umds-space-4` | `1rem` |
| `--umds-space-5` | `1.25rem` |
| `--umds-space-6` | `1.5rem` |
| `--umds-space-8` | `2rem` |
| `--umds-space-10` | `2.5rem` |
| `--umds-space-12` | `3rem` |
| `--umds-space-16` | `4rem` |

### radius

| Token | Declared values (source order, distinct) |
| --- | --- |
| `--umds-radius-sm` | `4px` |
| `--umds-radius-control` | `6px` |
| `--umds-radius-panel` | `8px` |
| `--umds-radius-card` | `12px` |
| `--umds-radius-liquid-tile` | `24px` |
| `--umds-radius-pill` | `999px` |

## Evidence limitations

Source inspection only; no native zoom or real-device measurement performed in this audit. Owner screenshots are observations, not proof of a specific deployed SHA. No palette contrast matrix or new layout benchmark has yet been run. The next implementation increment should prototype and test the layout contract and consolidate token mappings without changing public semantic roles. Existing merged implementation remains the reference until reviewed changes replace it.

## Minimal Foundations — increment 1 (candidate)

Consolidate Info with Primary and use Surface Secondary for Info background, retaining the semantic names and explicit status text. Alias equal-valued destructive/error, on-destructive/on-primary, focus/primary, novelty/primary, and theme-specific input/disabled roles in their declaring scopes. Keep independent warning/success/error, analytical chart colors, decorative and functional borders, inactive module and interaction states. Resolved distinct opaque color values in color roles are expected to fall from 22 to 20 in Light and 20 to 18 in Dark; alpha/material values and chart-specific tokens excluded. Info text contrast against the proposed neutral background calculated as 8.20:1 Light and 7.27:1 Dark. This is a color-pair check, not rendered accessibility certification. Row density sizes reuse control geometry without numerical changes. All 212 public token names and legacy aliases remain. Update cache keys and add alias-aware static tests preserving the existing contrast thresholds, plus browser test for both themes/pages. Typography and radius consolidation are separate next increments: existing exact geometry assertions must be reviewed together with new specimens, not silently weakened. Grid and Feed remain unchanged. Candidate CI and owner visual approval pending.

## Unified Typography — increment 2 (candidate)

Standard six-anchor ladder 12/14/16/20/24/32px; Small 12/12/14/16/20/24px; Large 14/16/20/24/32/40px. Keep semantic roles/weights and fixed rail, identity, mobile input and 10px numeric badge exceptions. Alias matching role size/line to the scale anchor in each declaring scope. Root Large remains compatibility default; body preferences re-declare aliases to avoid inherited resolution. Update catalog reference labels, typography specification and exact browser assertions; new all-role/preference/theme test. No layout or control-height changes. Previous increment Foundations static PASS, Core 269/270 with WebKit Combobox click selection failure (Aurora expected, empty actual), Candidate and Published workflow success; root cause unresolved, existing test retained. New CI and visual approval pending. No claim of stable release.

## Unified Spacing — increment 3 (candidate)

Primary spacing ladder 4/8/12/16/24/32/48/64 CSS px at 16px root; retain 20/40 and all existing tokens for compatibility and established special uses. Standalone Hint uses symmetric 16px block margins; gap-managed typography/foundation specimens use 8px gap and zero child margins. Shared Patterns header text stack, action group and confirmation form use 16px gaps, zero paragraph margins; keep empty live status region accessible without a blank layout row. Replace catalog hero 28px and section 42px with 32px and 48px token values respectively. Preserve native dialog behavior and existing source-order layout. Cache keys updated. New browser geometry/interaction regression at 320/1280/2560 CSS px, across three engines. No global spacing token numerical changes, no runtime Grid Engine or Feed preference changes. Previous Typography static and candidate/published workflows passed as inspected; Core Browser still running at start of increment. Actual native zoom, rendered appearance and new CI pending.

## Unified Radius — increment 4 (candidate)

Retain micro 4px (small menu items), controls 6px, panels/floating/KPI 8px, cards/shell/dialogs 12px and pill 999px. Liquid tile token remains a compatibility alias to card (12px), not a separate 24px material radius. Apply shared role selectors to Solid and Liquid/fallback; material only supplies fills, rim, highlight and wallpaper. Keep Side Sheet edge/mobile geometry, avatar/spinner/dot/pill forms. Shared mobile header bottom corners are 12px. Preserve existing token names, legacy aliases and motion/tint values. Update exact radius checks to test both materials at 390/1280 CSS px, including all four corners, notifications, picker, modal, footer and controls. Prior Unified Spacing CI: static PASS, 270/276 browser passed, six Inactive Module failures in all three engines for mobile navigation legacy Large expectation 14px vs new 16px; correct stale expected font size/line height to 16/24 while retaining semantic and accessibility assertions. Earlier WebKit Combobox failure did not recur in that run; root cause remains unverified. New CI, native zoom and owner review pending. No new layout engine or Feed preference.


## Current status / historical audit
The inventory above records earlier increments, not a current computed-style guarantee. Current contracts: local Inter/Arial, Overview 24/16px padding and 12px gap, frozen Pietra Light/Dark, invariant shared backgrounds, Notification Center theme-primary count, catalog reference parity. See [final readiness](FINAL_READINESS.md) for acceptance evidence and outstanding discrepancies.
