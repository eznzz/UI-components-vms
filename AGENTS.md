# Universal Monitoring Design System Kit — development rules

Read [the constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md), [Foundations](docs/foundations.md), [Typography](docs/typography.md), [Component standards](docs/components.md) and [Roadmap](docs/ROADMAP.md) before editing UI.

Use canonical tokens, existing components and native semantics; preserve Light/Dark, accessibility, responsive behavior, existing class names and demo paths. Keep business logic and domain formatting outside the library. Do not duplicate the shell or introduce a new framework. Do not write to consumer projects without explicit scope. Document exceptions, tests and limitations in PRs. Update documentation, examples and changelog together. Do not claim untested behavior or WCAG compliance.

Before release review, follow [Integration](docs/integration.md) and [QA](docs/qa.md). Never import catalog-only scripts in consumers. Keep release candidate status until verification is recorded.

Use the full documentation name Universal Monitoring Design System Kit. Keep examples sector-neutral and use canonical UMDS identifiers; preserve only the documented compatibility bridges. Synchronize consumers only after upstream approval.

Read [Namespace migration](docs/namespace-migration.md). Keep canonical code in the UMDS namespace; legacy names are permitted only for explicit compatibility and historical references.

Flat UI is normative: no decorative shadows on permanent surfaces. Use semantic borders and backgrounds; temporary overlays may use approved popover/dialog elevation. Preserve focus indicators. Require manual visual acceptance before consumer synchronization.

Core static, browser and manual visual QA gates remain mandatory; consumer synchronization requires explicit scope, pinned hashes and manual visual approval.

Compact Shell is canonical for new application layouts with a fixed 98px rail in both themes at all viewport widths; Classic is compatibility-only. Follow docs/compact-shell.md. Do not add decorative 1px borders to Compact rail, content panels, KPI tiles or footer; preserve functional control/table boundaries and focus indicators. Consumer migration is separate.

Analytical Edition — Graphite & Midnight Blue is the approved visual standard. Use shared palette and typography roles (400/500/600; 700 display/brand only). Use control-border for functional control boundaries; use muted for inactive rail icons/footer links, text for ordinary KPI values. Preserve approved Midnight Blue Primary and semantic status hues; no decorative shell borders. Check contrast tests before merge.
 
Compact Solid Active: primary fill, on-primary text/icon, primary-hover and primary-active interaction states, contrasting keyboard focus. Neutral inactive navigation and monochrome identity. Keep selected-bg separate for non-navigation controls. Distinguish actual, planned, calculated and forecast data by text/pattern as well as color; business calculations are outside the kit.

## Mandatory reference conformity
Use exactly the approved text stack (Inter, Arial, sans-serif), with Font Awesome only for icons. Every component must match the canonical reference for the same variant, state, density and device class, including all three typography properties, color, spacing, radius, interaction and accessibility. Reuse the existing CSS/JS and tokens; no local visual approximations or competing component standards. Exceptions/new roles require approved upstream PR, matching specimen, documentation and regression tests before consumer adoption. See docs/typography.md and docs/qa.md.

Inactive Module (normative): a disabled module remains visible in the navigation, distinct from an available unselected Default item. Render a noninteractive `span.umds-nav-inactive-module[role=link][aria-disabled=true]` with the usual icon and label; no href, tabindex, click handler or aria-current. Use the shared inactive-module color for both icon and text (#78818F Light / #798392 Dark), transparent background, standard rail 12/500/16, icon 16px, min-height 64px, radius 6px. No hover/pressed/active treatment, opacity, extra badge or lock. Host must independently enforce module availability and permissions; if disabling the current module, navigate to an available destination before rendering the disabled item. The canonical Dashboard is the reference specimen; do not recreate locally. Classic compatibility uses its existing navigation geometry.

Compact rail navigation glyphs use `--umds-icon-sm` (16px) for Default, Active and Inactive Module, identically in both themes. Keep the 98px rail, 64px minimum item height, 12px labels, 6px radius and existing state colors. Logo, avatar and other component icon sizes are unaffected.
