# Typography — Universal Monitoring Design System Kit (Unified candidate)

Inter (SIL Open Font License) is the only downloaded text family. Arial is the only named system fallback; do not distribute Arial. Generic sans-serif is the final browser fallback, not a third named font. Font Awesome Free 6.5.2 is a separate icon-only asset. All text including code/previews uses the same font stack. The deprecated font-mono token is a read alias of font-body, not a separate font. Supported weights are 400, 500, 600, 700. Use semantic role tokens in [tokens.css](../tokens/tokens.css), with rem-based sizing. The following values assume a 16px root; do not lock the root font size or disable browser zoom.

## Unified Typography candidate

Standard ladder: 12 / 14 / 16 / 20 / 24 / 32 CSS px at a 16px root. Small and Large remap six semantic scale anchors; Small merges caption/body at 12px and Large reaches 40px for Display/KPI. Fixed identity, rail, mobile input and numeric badge roles are documented exceptions. All roles and weights are preserved; the root remains Large for legacy consumers. The table gives size / line height in CSS px. Candidate values require browser and owner acceptance.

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

Use all three role properties (size, weight, line) together. Headings follow document semantics, independent of visual style. Use tabular numerals for comparable numerical data when appropriate. Meaningful UI text defaults to at least 12px; decorative icon glyphs are not text and may use other sizes. Use 16px input text on coarse-pointer devices. SVG chart text scales with the viewBox; verify readability and retain the accessible data summary. Body and control sizes are the same in Light and Dark. Use localized labels; avoid clipping long text. CDN loading is retained for compatibility; local Inter distribution and actual font-loading verification remain future work.

The catalog shows the role samples. Dashboard KPI cards are repeated in the Components catalog with the same four data points and `chart-kpi` structure; their family is explicitly bound to `--umds-font-body`, while label, value and supporting text use the canonical label, KPI and caption role triples. This is the proposed unified scale; implementation acceptance is via visual review and browser QA, not a claim of existing WCAG compliance.

Analytical Edition (retaining semantic weights): 400 regular body/data, 500 medium controls/labels/secondary headings, 600 hierarchy/active rail/KPI, 700 reserved for display/brand. Compact rail captions 12/500/16; active 12/600/16. Footer 12/400/16. Same sizes and weights in both themes.

## Mandatory reference conformity
The canonical tokens, reusable component implementation, and matching catalog specimens form the reference contract. For the same semantic role, variant, state, density and device class, use the exact same family, size, weight and line-height in both themes and all consumers. Do not substitute a visually similar font, infer weight from HTML defaults, mix role properties, hard-code typography, or override canonical CSS locally. Use the complete role triple; explicit emphasis, icon-only geometry and native browser controls are documented exceptions. Compare computed styles against the matching specimen before acceptance. A new role/exception requires an upstream approved change, documentation, specimen and regression test; never silently diverge. Use data-numeric on comparable numeric table cells for tabular digits and end alignment; do not assume every column is numeric. Font Awesome is icon-only; native browser fallback and glyph substitution are not additional authored text families.


The 10px nav-count role remains a numeric badge-only exception to the 12px meaningful text minimum; exact counts are exposed in accessible labels and normal-size content. Never use it for other text.
