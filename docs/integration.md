# Consumer integration — v1.0 RC
Universal Monitoring Design System Kit is canonical. Pin a reviewed commit or future release, not an unreviewed main snapshot. Import tokens first, then selected component styles; basic.css/basic.js before advanced.css/advanced.js when using chips; advanced before interaction for Context Menu. structural, files and patterns expose independent helpers. system.css is markup-only. Never import *-demo.js or catalog.js into product code. Existing legacy catalog components still require catalog styles and documented adapters; do not claim all legacy styles are standalone.
Set body.dark for dark theme; preserve host theme preference. Labels and data come from host; use textContent for untrusted labels. Host owns routing, API calls, validation, authorization, file upload security and persistence. Preserve existing app shell contracts; use the dashboard as reference, not a drop-in replacement for app logic.
Monitoring Project adoption: separate PR after canonical approval; preserve its existing constitution's project-specific rules as an appendix or separate document. Record upstream SHA, import updated tokens incrementally, reconcile mp aliases and verify both themes, mobile dates and tables. Do not transfer WordPress or sector-specific business logic. No consumer changes in this PR.

Vendor approved files into consumer repositories; preserve local adapters and record a version manifest with commit and file integrity hashes. Do not load library code from GitHub at runtime. Use canonical UMDS identifiers and follow the migration guide for legacy consumers. Third-party fonts/icons currently use CDNs; offline availability requires a separate asset migration.

For new shell integrations, use [Compact Shell](compact-shell.md) as canonical. Classic remains a compatibility layout; migrate consumers separately after review. Preserve control borders, focus, business behavior and local adapters.

Minimal Enterprise synchronization must include tokens, legacy aliases, styles and updated role documentation together. Use control-border for necessary control boundaries; do not substitute it for all table/panel separators. Consumers review independently.

Analytical Edition supersedes the previous palette. Synchronize canonical tokens, shared CSS, Compact CSS, catalog specimens and documentation together; maintain existing aliases and APIs. Consumer adoption remains separately scoped.

Consumers use the exact canonical reference component variant and complete typography role triple. No extra named text fonts or local style approximations. Pin the updated tokens and CSS atomically; font-mono remains a deprecated alias to font-body.
