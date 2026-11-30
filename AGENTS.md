# Universal Monitoring Design System Kit — development rules

Read [the constitution](docs/DESIGN_SYSTEM_CONSTITUTION.md), [Foundations](docs/foundations.md), [Typography](docs/typography.md), [Component standards](docs/components.md) and [Roadmap](docs/ROADMAP.md) before editing UI.

Use canonical tokens, existing components and native semantics; preserve Light/Dark, accessibility, responsive behavior, existing class names and demo paths. Keep business logic and domain formatting outside the library. Do not duplicate the shell or introduce a new framework. Do not write to consumer projects without explicit scope. Document exceptions, tests and limitations in PRs. Update documentation, examples and changelog together. Do not claim untested behavior or WCAG compliance.

Before release review, follow [Integration](docs/integration.md) and [QA](docs/qa.md). Never import catalog-only scripts in consumers. Keep release candidate status until verification is recorded.

Use the full documentation name Universal Monitoring Design System Kit. Keep examples sector-neutral and preserve existing technical VMS identifiers until a reviewed compatibility migration. Synchronize consumers only after upstream approval.
