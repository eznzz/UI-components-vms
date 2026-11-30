# Universal Monitoring Design System Kit — development rules

Read [the constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md), [Foundations](docs/foundations.md), [Typography](docs/typography.md), [Component standards](docs/components.md) and [Roadmap](docs/ROADMAP.md) before editing UI.

Use canonical tokens, existing components and native semantics; preserve Light/Dark, accessibility, responsive behavior, existing class names and demo paths. Keep business logic and domain formatting outside the library. Do not duplicate the shell or introduce a new framework. Do not write to consumer projects without explicit scope. Document exceptions, tests and limitations in PRs. Update documentation, examples and changelog together. Do not claim untested behavior or WCAG compliance.

Before release review, follow [Integration](docs/integration.md) and [QA](docs/qa.md). Never import catalog-only scripts in consumers. Keep release candidate status until verification is recorded.

Use the full documentation name Universal Monitoring Design System Kit. Keep examples sector-neutral and use canonical UMDS identifiers; preserve only the documented compatibility bridges. Synchronize consumers only after upstream approval.

Read [Namespace migration](docs/namespace-migration.md). Keep canonical code in the UMDS namespace; legacy names are permitted only for explicit compatibility and historical references.

For map UI read docs/maps.md, docs/map-tokens.md, docs/map-patterns.md and docs/map-qa.md. Keep maps engine-neutral, mock demos offline-capable and domain logic in the consumer. Preserve attribution, accessible object registry, independent theme/basemap and fullscreen focus restoration.

Flat UI is normative: no decorative shadows on permanent surfaces. Use semantic borders and backgrounds; temporary overlays may use approved popover/dialog elevation. Preserve focus indicators. Require manual visual acceptance before consumer synchronization.

Core and Map have independent QA gates; never weaken or skip Map assertions to accept Core. Full-kit stable release requires both, and consumer synchronization requires explicit scope, pinned hashes and manual visual approval.

Map scope override: follow docs/MAP_VISUAL_ROADMAP.md. Do not build map engines, providers, async data workflows, geographic algorithms, or business actions. Only local presentation specimens. Spatial geometry and each stage require explicit visual approval. Old map engine tests are archived, not current visual requirements. Core checks unchanged.
