# Universal Monitoring Design System Kit Constitution — v1.1 release candidate

## Scope and authority
The canonical UI source is eznzz/UMDS-kit. UMDS supports an industry-neutral monitoring and decision intelligence system for company optimization through data analysis and computation. The kit supplies presentation and interaction primitives, not calculation engines or business rules. The system is framework-free HTML/CSS/JS and independent of WordPress, PHP, databases and application business logic. Monitoring Project and VMS Custom are consumers/reference implementations, not competing standards. Preserve the approved Analytical Edition — Graphite & Midnight Blue palette, Inter, Dashboard shell, existing public classes and demo URLs. Domain rules, permissions, licenses, sector-specific formats and calculation logic are out of scope; present application-provided data through Data Table. 

## Foundations
- The canonical values live in [tokens.css](../tokens/tokens.css). Follow [Foundations](foundations.md) and [Typography](typography.md). No competing token files or unreviewed hard-coded colors, sizes and type roles. Exceptions (icons, optical adjustments, third-party adapters) require an explicit rationale.
- Analytical Edition is normative: Primary is reserved for actions, selection, focus and meaningful visualizations. Compact navigation uses Solid Active (primary background, on-primary foreground), monochrome logo/avatar and neutral inactive items. Neutral text for ordinary KPIs and inactive navigation; functional control-border is distinct from decorative separators. Follow the approved palette and typography roles in Foundations and Typography.
- Light and Dark share typography, spacing and geometry. Use semantic foreground/background pairs, especially primary/on-primary. Resolve theme-dependent aliases at the consuming scope or body.
- Use a 4px spacing scale (4, 8, 12, 16, 20, 24, 32, 40, 48, 64 at 16px reference root), control sizes 32/40/48 and radius 6 for controls, 8 for panels, 12 for cards/modals, 999 for pills. Component-specific exceptions must be documented.
- Semantic warning/info/destructive colors, Flat UI, icon sizing, density and breakpoint policies are defined in Foundations. Apply tokens incrementally; browser verification and remaining migration are required.
- Use [Compact Shell](compact-shell.md) as the canonical App Shell: fixed 98px left rail (shell-specific exception to spacing scale), bottom profile, page-local title, no global Topbar and text footer. Classic Sidebar/Topbar/Content is retained for compatibility only. Extend shared patterns rather than duplicating shell logic. Breakpoints may be content-driven; document them.

## Components and patterns
- Reuse existing components first. Separate reusable CSS/JS behavior from catalog-only demos and product data. Use native semantics where possible; avoid page-specific IDs in reusable modules.
- New components have documented variants, applicable default/hover/active/focus/disabled/loading/error/empty states, keyboard and touch interaction, and both themes.
- Data Grid (existing Data Table component) is the single family for structured tabular data. Do not promote Key / Value, Grouped or Editable Table as separate components. Preserve semantic headers, density and managed horizontal scroll. Mobile card mode is not the default.
- The approved expansion is listed in [Roadmap](ROADMAP.md). Do not add unrelated families without review.
- Keep charts independent of form controls; every chart has a text equivalent. Distinguish actual, calculated, planned and forecast data using labels and line/marker patterns as well as color. Evaluate improvement relative to the metric objective, not simply the sign of change.

## Integration and CSS
- Load tokens before base styles and components, then patterns and narrowly scoped application adapters. Avoid global overrides and unjustified !important. Maintain a single umds namespace; migration aliases must be documented.
- Components receive labels, data and callbacks from the host; never embed business data, PHP or server assumptions. Support RU/EN and long strings without clipping. Demo data are fictional.
- Consumers pin a reviewed release/commit and record the version. Do not edit consumer repositories while developing the canonical system. Adopt the manifest via a separate reviewed change preserving product architecture; migrate code only in explicit increments.

## Accessibility and quality
Target WCAG 2.2 AA; no compliance claim without testing. Verify semantics, accessible names, focus visibility and restoration, keyboard (Tab, arrows, Enter/Space, Escape as relevant), contrast, zoom/reflow, reduced motion and both themes. Target 44px touch regions where feasible. Test widths 320/360/375/390/428/600/768/1024/1280/1440/1920; verify iOS Safari and Android Chrome, especially native date controls. 
Definition of Done: token usage, documented examples, no unrelated regression, interaction tests, keyboard and theme checks, responsive tests, changelog and known limitations. Automated checks complement manual browser and assistive-technology testing. No release is deemed stable solely because documentation exists.

## Governance
Review changes via PR; record rationale and affected consumers. Keep README, docs and catalog aligned. Add changes to CHANGELOG. Existing project-specific rules remain in consumers. This release candidate consolidates the agreed policy; browser/AT validation and consumer migration remain incremental. See [Integration](integration.md) and [QA](qa.md).

## Naming and autonomous distribution
Use the full name Universal Monitoring Design System Kit in documentation; the repository is `eznzz/UMDS-kit`. The kit is industry-neutral across transportation, infrastructure, industrial and other monitoring systems. The UMDS namespace is canonical; transitional compatibility is documented in [Namespace migration](namespace-migration.md). No domain-specific statuses or business rules are normative. Consumers embed approved files locally, pin the upstream revision and record adapted files; no runtime loading from the upstream repository or Git submodules. Update upstream first, then synchronize consumers in reviewed PRs.

## Flat UI (normative)
Permanent surfaces (cards, panels, controls, grids, sidebar, topbar) have no decorative shadows. Separate permanent shell surfaces with semantic surface colors and spacing, without decorative 1px borders. Functional component borders, table separation, validation and focus indicators remain. Temporary overlays (dropdown, context menu, notification panel, modal, toast and mobile overlay drawer) may use the shared popover/dialog shadow only where needed. The legacy shadow-panel token remains defined as none for compatibility. Focus rings are not elevation and must remain visible. Spacing / Radius specimens demonstrate geometry without shadows. Use Font Awesome Free 6.5.2 for UI icons. Visual approval of desktop/mobile and Light/Dark screenshots is required before consumer synchronization.

## Acceptance
Core (foundations, components, charts and shared shell) requires static, browser and manual visual review before stable release. Consumers must record approved pinned hashes. See [QA](qa.md).

## Mandatory reference conformity
Use exactly the approved text stack (Inter, Arial, sans-serif), with Font Awesome only for icons. Every component must match the canonical reference for the same variant, state, density and device class, including all three typography properties, color, spacing, radius, interaction and accessibility. Reuse the existing CSS/JS and tokens; no local visual approximations or competing component standards. Exceptions/new roles require approved upstream PR, matching specimen, documentation and regression tests before consumer adoption. See docs/typography.md and docs/qa.md.

Inactive Module (normative): a disabled module remains visible in the navigation, distinct from an available unselected Default item. Render a noninteractive `span.umds-nav-inactive-module[role=link][aria-disabled=true]` with the usual icon and label; no href, tabindex, click handler or aria-current. Use the shared inactive-module color for both icon and text (#78818F Light / #798392 Dark), transparent background, standard rail 12/500/16, icon 16px, min-height 64px, radius 6px. No hover/pressed/active treatment, opacity, extra badge or lock. Host must independently enforce module availability and permissions; if disabling the current module, navigate to an available destination before rendering the disabled item. The canonical Dashboard is the reference specimen; do not recreate locally. Classic compatibility uses its existing navigation geometry.

Compact rail navigation glyphs use `--umds-icon-sm` (16px) for Default, Active and Inactive Module, identically in both themes. Keep the 98px rail, 64px minimum item height, 12px labels, 6px radius and existing state colors. Logo, avatar and other component icon sizes are unaffected.
