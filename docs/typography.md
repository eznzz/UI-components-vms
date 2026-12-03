# Typography — Universal Monitoring Design System Kit (Unified typography)
## Global typography conformity — owner approved

A correction to component X (font family, size, weight, line height, spacing, geometry, material or state) must propagate through the shared canonical implementation to every instance of the same semantic type and variant in Dashboard, Components and Compact. Inventory all occurrences, remove conflicting page-specific duplicates, and verify computed styles and actual Inter delivery for relevant scripts and weights. Document legitimate variant/device/state exceptions; a CSS font-family declaration alone is insufficient. Shared Overview summary uses charts.css and shared label/value/caption roles, 24px padding (16px on narrow screens), 12px gap and 8px radius. Shared standalone Hint uses symmetric 16px margins; gap-managed groups own spacing (no double margins). Shared Patterns use 16px group gaps. Font Awesome is icon-only. Inter is served locally under SIL OFL 1.1.

`main` is the sole active development, canonical implementation and documentation branch of UMDS Kit. Commit changes directly to main, run CI against the exact main revision, verify GitHub Pages deployment, then perform owner visual acceptance on the published revision. No separate canonical/candidate branch or parallel preview implementation is required. Historical branches, PRs and candidate reports are archival evidence, not current instructions. Stable release tags and consumer synchronization still require explicit approval.



Inter (SIL Open Font License) is the only downloaded text family. Arial is the only named system fallback; do not distribute Arial. No generic or third named font is declared. Font Awesome Free 6.5.2 is a separate icon-only asset. All text including code/previews uses the same font stack. The deprecated font-mono token is a read alias of font-body, not a separate font. Supported weights are 400, 500, 600, 700. Use semantic role tokens in [tokens.css](../tokens/tokens.css), with rem-based sizing. The following values assume a 16px root; do not lock the root font size or disable browser zoom.

## Unified Typography

Standard ladder: 12 / 14 / 16 / 20 / 24 / 32 CSS px at a 16px root. Small and Large remap six semantic scale anchors; Small merges caption/body at 12px and Large reaches 40px for Display/KPI. Fixed identity, rail, mobile input and numeric badge roles are documented exceptions. All roles and weights are preserved; the root remains Large for legacy consumers. The table gives size / line height in CSS px. Values are the current main implementation; release-level browser and visual verification remains required.

| Role | Small size / line | Standard size / line | Large size / line | Weight |
| --- | ---: | ---: | ---: | ---: |
| caption | 12 / 16 | 12 / 16 | 14 / 20 | 400 |
| label | 12 / 16 | 14 / 20 | 16 / 24 | 500 |
| body | 12 / 16 | 14 / 20 | 16 / 24 | 400 |
| button | 12 / 16 | 14 / 20 | 16 / 24 | 500 |
| input | 12 / 16 | 14 / 20 | 16 / 24 | 400 |
| navigation | 12 / 16 | 14 / 20 | 16 / 24 | 500 |
| data | 12 / 16 | 14 / 20 | 16 / 24 | 400 |
| data-compact | 12 / 16 | 12 / 16 | 14 / 20 | 400 |
| table-header | 12 / 16 | 12 / 16 | 14 / 20 | 500 |
| badge | 12 / 16 | 12 / 16 | 14 / 20 | 500 |
| section | 14 / 20 | 16 / 24 | 20 / 28 | 500 |
| panel | 14 / 20 | 16 / 24 | 20 / 28 | 600 |
| heading | 16 / 24 | 20 / 28 | 24 / 32 | 600 |
| page-title | 20 / 28 | 24 / 32 | 32 / 40 | 600 |
| display | 24 / 32 | 32 / 40 | 40 / 48 | 700 |
| kpi | 24 / 32 | 32 / 40 | 40 / 48 | 600 |
| chart-label | 12 / 16 | 12 / 16 | 14 / 20 | 400 |
| mobile-input | 16 / 24 | 16 / 24 | 16 / 24 | 400 |
| brand | 14 / 20 | 14 / 20 | 14 / 20 | 700 |
| brand-compact | 12 / 16 | 12 / 16 | 12 / 16 | 700 |
| brand-mark | 20 / 24 | 20 / 24 | 20 / 24 | 600 |
| avatar | 14 / 20 | 14 / 20 | 14 / 20 | 600 |
| avatar-large | 16 / 24 | 16 / 24 | 16 / 24 | 600 |
| profile-name | 12 / 16 | 14 / 20 | 16 / 24 | 600 |
| rail | 12 / 16 | 12 / 16 | 12 / 16 | 500 |
| rail-active | 12 / 16 | 12 / 16 | 12 / 16 | 600 |
| body-emphasis | 12 / 16 | 14 / 20 | 16 / 24 | 600 |
| navigation-active | 12 / 16 | 14 / 20 | 16 / 24 | 600 |
| nav-count | 10 / 14 | 10 / 14 | 10 / 14 | 600 |

Use all three role properties (size, weight, line) together. Headings follow document semantics, independent of visual style. Use tabular numerals for comparable numerical data when appropriate. Meaningful UI text defaults to at least 12px; decorative icon glyphs are not text and may use other sizes. Use 16px input text on coarse-pointer devices. SVG chart text scales with the viewBox; verify readability and retain the accessible data summary. Body and control sizes are the same in Light and Dark. Use localized labels; avoid clipping long text. Inter is distributed locally under SIL OFL 1.1; actual font-loading verification is a browser gate.

The catalog shows the role samples. Dashboard KPI cards are repeated in the Components catalog with the same four data points and `chart-kpi` structure; their family is explicitly bound to `--umds-font-body`, while label, value and supporting text use the canonical label, KPI and caption role triples. This is the proposed unified scale; implementation acceptance is via visual review and browser QA, not a claim of existing WCAG compliance.

Analytical Edition (retaining semantic weights): 400 regular body/data, 500 medium controls/labels/secondary headings, 600 hierarchy/active rail/KPI, 700 reserved for display/brand. Compact rail captions 12/500/16; active 12/600/16. Footer 12/400/16. Same sizes and weights in both themes.

## Mandatory reference conformity
The canonical tokens, reusable component implementation, and matching catalog specimens form the reference contract. For the same semantic role, variant, state, density and device class, use the exact same family, size, weight and line-height in both themes and all consumers. Do not substitute a visually similar font, infer weight from HTML defaults, mix role properties, hard-code typography, or override canonical CSS locally. Use the complete role triple; explicit emphasis, icon-only geometry and native browser controls are documented exceptions. Compare computed styles against the matching specimen before acceptance. A new role/exception requires an upstream approved change, documentation, specimen and regression test; never silently diverge. Use data-numeric on comparable numeric table cells for tabular digits and end alignment; do not assume every column is numeric. Font Awesome is icon-only; native browser fallback and glyph substitution are not additional authored text families.


The 10px nav-count role remains a numeric badge-only exception to the 12px meaningful text minimum; exact counts are exposed in accessible labels and normal-size content. Never use it for other text.


## Local Inter and canonical Notification Center
Inter Variable is served from the repository under SIL OFL 1.1, with Arial fallback; no Google Fonts request is required. Numeric overview roles explicitly use normal Inter, lining/proportional numerals, and no synthesized weight. The Dashboard corner and mobile header use the Components Notification Center trigger, count, panel, actions and list classes; shell CSS supplies placement only. All Notification Center counters use theme Primary/on-primary; attention semantics and event severity remain independent. Dashboard event/Seen and acknowledgment logic remains host-specific. Actual rendered font and shared component style parity are browser-test gates.


## Owner-approved Components reference — 2026-12-03
The current Components catalog, canonical tokens and component CSS/JS are the approved visual standard. Reuse the matching component and variant across Dashboard and Compact; no local visual approximations. The catalog register records the source stylesheet/controller and usage across all three entry points. Style approval is not proof of implementation QA or a stable-release checkpoint. Foundations and Typography form one Half/Half row at available content width >=916px; below that threshold they stack. Foundation swatch, semantic and geometry grids fill the immediate panel without the ordinary local Tile cap. Overview Sparkline card and plot fill their region. Dropdown is intrinsic to its label; menu fits its entries, at least trigger width, at most 20rem and viewport-safe. Standalone Combobox is retired (use Select for constrained choice, Autocomplete for free input and MultiSelect for multiple choices); keep native/ARIA combobox semantics for accessible retained controls. Inter (self-hosted SIL OFL) and Arial (system fallback, not redistributed) are the only text families; Font Awesome Free is icon-only. No generic or alternate text family is declared. Common field presentation is implemented in forms.css; Data Grid specimens use the shared patterns.css primitive. Manual visual verification and exact revision CI remain separate acceptance gates. Consumer repositories are out of scope.


### Overview display
Use Inter / Arial, weight 600, optical sizing auto, lining proportional numerals, normal OpenType settings and zero tracking. Summary and Sparkline share the same type role and 24px padding (16px on narrow screens), with 12px internal spacing. Actual Inter glyph rendering is checked via Chromium CDP, not merely the declared CSS font stack.


## Final preparation — current normative update (2026-12-03)
Pietra Noctis Light and Dark are owner-approved: Primary #3B3B3B / #DCDCDC. Both complete neutral override sets are frozen pending explicit owner direction; static regression checks enforce exact equality. All palettes inherit identical base Light/Dark backgrounds and Liquid material; functional semantic colors remain unchanged. Foundations displays Midnight Depth, Aurora Breeze, Pietra Noctis, Semantic states, then Spacing / Radius, with 24px between groups and 8px compact color specimen gap. Notification Center counter uses theme Primary/on-primary on all pages, mobile and desktop, including attention counts; retain accessible exact counts, 0/1–9/9+ behavior and event severity, and unchanged module activity badges. Notification counter typography 14/600/20, 20px minimum; no changes to message typography. Overview uses shared 24px/16px padding, 12px internal gap, 8px radius, Inter proportional lining numerals, zero tracking. See [final readiness dossier](FINAL_READINESS.md) for gates; approval of a palette does not approve the whole system or authorize release tagging or consumer synchronization.
