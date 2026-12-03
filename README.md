# Universal Monitoring Design System Kit

**Release candidate — preparing for Final.** See [current status](CURRENT.md), [Final readiness and acceptance](docs/FINAL_READINESS.md), [Constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md), [Integration](docs/integration.md) and [QA](docs/qa.md). Older version-specific descriptions below are historical, not the current visual contract.

## Canonical source and development

`main` is the sole active development, canonical implementation and documentation branch of UMDS Kit. Commit changes directly to main, run CI against the exact main revision, verify GitHub Pages deployment, then perform owner visual acceptance on the published revision. No separate canonical/candidate branch or parallel preview implementation is required. Historical branches, PRs and candidate reports are archival evidence, not current instructions. Stable release tags and consumer synchronization still require explicit approval.

A correction to component X (font family, size, weight, line height, spacing, geometry, material or state) must propagate through the shared canonical implementation to every instance of the same semantic type and variant in Dashboard, Components and Compact. Inventory all occurrences, remove conflicting page-specific duplicates, and verify computed styles and actual Inter delivery for relevant scripts and weights. Document legitimate variant/device/state exceptions; a CSS font-family declaration alone is insufficient. Shared Overview summary uses charts.css and shared label/value/caption roles, 24px padding (16px on narrow screens), 12px gap and 8px radius. Shared standalone Hint uses symmetric 16px margins; gap-managed groups own spacing (no double margins). Shared Patterns use 16px group gaps. Font Awesome is icon-only. Inter is served locally under SIL OFL 1.1; verify actual rendered glyphs.


A lightweight, framework-free dashboard template and a growing design system for enterprise interfaces.

## Preview

The live demo can be deployed with GitHub Pages from the repository root (`main` / `/`).

## Component catalog

[Open interactive component catalog](components/index.html) — Buttons, Text Fields, Select, Checkbox, light/dark preview and usage guidelines.

When GitHub Pages is enabled, visit `/components/` on the published site.

## Included

- Canonical compact left navigation, bottom profile and text footer
- Profile dropdown and persisted light/dark theme
- Primary action button and outlined text input
- Foundations and component documentation

## Design decisions (v0.4)

| Token | Light | Dark |
| --- | --- | --- |
| Primary | `#24518F` | `#81B4F1` |
| Primary hover | `#1B4074` | `#A4CAFA` |
| Input background | `#FFFFFF` | `#111827` |
| Input border | `#748295` | `#68798F` |
| Input focus | `#24518F` | `#81B4F1` |

Outlined input: 40px minimum height, 6px radius, 14px text. See the component standards for implemented states.

## Data Visualization (v0.6.5)

Responsive Line, Bar, Donut, Area and Overview/Sparkline examples are now included in the [catalog](components/index.html#charts). The charts use standalone SVG, shared light/dark tokens and accompanying accessible data summaries; all values are demo data.

## Essential Components (v0.6.4)

Search/Filters, Date Range, Status Badge, Switch/Radio, Alert/Validation, Tooltip, Skeleton and Empty State are documented in [Component Catalog](components/index.html). Data visualization was added in v0.6.5.

## Advanced Components (v0.6)

Interactive Data Table, Tabs, Modal Dialog and Toast notifications; the table provides search, sorting, status filtering, row selection and pagination in the [catalog](components/index.html). Demo data only. See [component documentation](docs/components.md).

## Component standards (v0.5)

Documented variants, sizes and states for Button, Text Field, Select and Checkbox, including loading, success, error and mixed checkbox states. See [Component standards](docs/components.md).

## Shared token architecture

Both the Dashboard and the component catalog import [`tokens/tokens.css`](tokens/tokens.css) as the single source of truth for light/dark colors, focus, and input dimensions. Component-specific CSS remains separate. See [Foundations](docs/foundations.md) for the canonical token table.

## Run locally

Open `index.html` in a browser. Fonts and Font Awesome icons load from third-party CDNs when online.

## v0.6.8 candidate — foundations and constitution

The unified typography scale, foundational tokens and development rules are under review. This milestone established the foundations; all 17 approved components are now included in the v1.0 release candidate. See [Constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md), [Typography](docs/typography.md), [Roadmap](docs/ROADMAP.md) and [Changelog](CHANGELOG.md).

## Documentation

- [Foundations](docs/foundations.md)
- [Components](docs/components.md)

## Project status

v1.1 RC: Core is reviewed through static, browser and manual visual checks. Neither automated smoke tests nor catalog examples establish production readiness or WCAG compliance. See [current status](CURRENT.md) and [QA](docs/qa.md).

### Static checks
Run `python3 tests/check_foundations.py` from the repository root. This checks token references, semantic color pairs and catalog IDs; it is not browser QA.

## v0.7.0 Basic components candidate
Breadcrumbs, Textarea, Tag / Chip, Progress Bar and standalone Pagination are available in the catalog. Import `tokens/tokens.css`, `components/basic.css` and optionally `components/basic.js`; keep demo JS separate. See [component standards](docs/components.md).

## v1.0 release candidate
All 17 approved new components and shared consolidation patterns are in this candidate. See [Integration](docs/integration.md), [QA](docs/qa.md), [Constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md) and [Roadmap](docs/ROADMAP.md). Not a stable release; browser and manual verification required.

## Naming and distribution
The repository is `eznzz/UMDS-kit`. Universal Monitoring Design System Kit is the full documentation name. The kit is sector-neutral; examples use fictional monitored objects. Canonical identifiers are `--umds-*`, `umds-*`, `UMDS*` JavaScript exports and `umds-theme`. Consumers vendor the approved snapshot locally, pin the commit and test their own integrations. See [Namespace migration](docs/namespace-migration.md) for compatibility and migration requirements.

The namespace migration is described in [Namespace migration](docs/namespace-migration.md).

## Canonical App Shell
[Compact Shell Dashboard](index.html) — 112/56px desktop rail and mobile Burger drawer, bottom account menu, page-local title and text footer. Same Light/Dark tokens; [classic.html](classic.html) redirects to the canonical Dashboard. Decorative shell borders are removed. [Specification](docs/compact-shell.md). Layout accepted; revised implementation QA and screenshot review pending.

## Minimal Enterprise
Approved neutral Light/Dark palette and Inter roles; Primary unchanged, functional control-border distinct from decorative separators. See [Foundations](docs/foundations.md) and [Typography](docs/typography.md). Review in Dashboard and component catalog. Candidate QA pending.

## Canonical Analytical Edition
Graphite & Midnight Blue · Solid Active. Industry-neutral monitoring and decision intelligence presentation for data-driven company optimization. See [Foundations](docs/foundations.md), [Compact Shell](docs/compact-shell.md) and [Constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md). Supersedes the prior Minimal Enterprise palette; retains typography; responsive navigation supersedes the earlier fixed rail. No calculation engine or stable release implied.

## Typography reference contract
Inter (open font) + Arial (installed fallback), generic sans-serif last. Font Awesome is icon-only. Use the exact canonical role/variant/state from [Typography](docs/typography.md) and [Component standards](docs/components.md); no independent consumer typography overrides.

### v1.2 RC preview
- [Unified Liquid workspace](workspace.html) — same Dashboard with one content sheet.
- [Unified component catalog](components/index.html?layout=unified) — same interactive specimens in one content sheet.
- Unified Flat UI is the default; optional Liquid Glass is the only glass effect; old appearance/layout choices migrate automatically. Opaque fallback is technical only. See the Constitution and QA gates.

Owner-approved material correction: Unified is the only layout; default Auto/Solid/Standard. The canonical Glass switch enables only Liquid, preserving Light/Dark/Auto, wallpaper and typography. Legacy glass migrates to liquid; solid and liquid are preserved. No Optical renderer. Wallpaper selector is conditional; unsupported live material retains opaque fallback.


## Overview and readable Liquid Glass (2026-12-03)
The former KPI component is replaced by the canonical Overview Card and fluid Overview Grid on Dashboard, Compact and Components. Overview uses shared label/value/caption roles, 24px padding (16px on narrow screens), 12px internal gap and 8px radius; the grid uses 16px gap, one/two/four equal flexible tracks at available container thresholds 432px/896px, without the bounded Tiles cap. Sparkline remains a separate Overview variant. Light Liquid tints: navigation 88%, card/control 94%, overlay 96%, wallpaper wash 55%, nested surfaces 72%; Dark retains 70/82/88%, 25% wash and 32% nested tint. Apply static tint/highlight/rim to neutral controls; preserve Primary, selected, disabled, native select arrow, checked semantics, keyboard focus and opaque fallback. Rail width transition 180ms open/150ms close; mobile 200/160ms. Catalog includes the source-derived component/token register without eyebrow. Performance changes coalesce label measurements and input filtering per animation frame; comparative browser traces and published visual acceptance remain required. No stable release or consumer synchronization implied.


## Final preparation — current normative update (2026-12-03)
Pietra Noctis Light and Dark are owner-approved: Primary #3B3B3B / #DCDCDC. Both complete neutral override sets are frozen pending explicit owner direction; static regression checks enforce exact equality. All palettes inherit identical base Light/Dark backgrounds and Liquid material; functional semantic colors remain unchanged. Foundations displays Midnight Depth, Aurora Breeze, Pietra Noctis, Semantic states, then Spacing / Radius, with 24px between groups and 8px compact color specimen gap. Notification Center counter uses theme Primary/on-primary on all pages, mobile and desktop, including attention counts; retain accessible exact counts, 0/1–9/9+ behavior and event severity, and unchanged module activity badges. Notification counter typography 14/600/20, 20px minimum; no changes to message typography. Overview uses shared 24px/16px padding, 12px internal gap, 8px radius, Inter proportional lining numerals, zero tracking. See [final readiness dossier](docs/FINAL_READINESS.md) for gates; approval of a palette does not approve the whole system or authorize release tagging or consumer synchronization.


## Final preparation — namespace cleanup and catalog sequence
VMS namespace cleanup is owner-authorized: remove tokens/legacy-vms.css (220 CSS aliases) and the six obsolete browser global API aliases. Canonical UMDS token names, component classes, public UMDS APIs and CommonJS exports remain unchanged. The only runtime exception is the isolated, idempotent preference migration in script.js: copy a valid retired theme value only if the canonical theme key is absent, then remove the retired key; existing account preferences retain precedence. Never write the retired key or introduce new compatibility aliases. Old releases remain recoverable in Git; consumers must update imports and identifiers atomically and remain pinned until separately authorized. No consumer repository changed; available organization code search returned no matches for the retired stylesheet, which is not an exhaustive dependency audit. Require exact-revision static/browser/Pages and owner visual evidence before Final.
Catalog order: Typography (left) and Foundations (right) form the first pair of Half regions. Buttons and Checkbox form the next independent pair, followed by Text Fields and Select. On narrow containers each row stacks in source order. The menu follows the exact section source sequence. Foundations contains palettes, semantic states and Spacing / Radius only.
