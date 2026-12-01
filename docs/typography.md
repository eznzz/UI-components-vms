# Typography — Universal Monitoring Design System Kit v1.1 RC

Inter (SIL Open Font License) is the only downloaded text family. Arial is the only named system fallback; do not distribute Arial. Generic sans-serif is the final browser fallback, not a third named font. Font Awesome Free 6.5.2 is a separate icon-only asset. All text including code/previews uses the same font stack. The deprecated font-mono token is a read alias of font-body, not a separate font. Supported weights are 400, 500, 600, 700. Use semantic role tokens in [tokens.css](../tokens/tokens.css), with rem-based sizing. The following values assume a 16px root; do not lock the root font size or disable browser zoom.

| Role | Size px | Weight | Line px |
| --- | ---: | ---: | ---: |
| caption | 12 | 400 | 16 |
| label | 13 | 500 | 18 |
| body | 14 | 400 | 20 |
| button | 14 | 500 | 20 |
| input | 14 | 400 | 20 |
| navigation | 14 | 500 | 20 |
| data | 14 | 400 | 20 |
| data-compact | 13 | 400 | 18 |
| table-header | 12 | 500 | 16 |
| badge | 12 | 500 | 16 |
| section | 15 | 500 | 22 |
| panel | 17 | 600 | 24 |
| heading | 20 | 600 | 28 |
| page-title | 24 | 600 | 32 |
| display | 32 | 700 | 40 |
| kpi | 32 | 600 | 40 |
| chart-label | 12 | 400 | 16 |
| mobile-input | 16 | 400 | 24 |
| brand | 14 | 700 | 20 |
| brand-compact | 12 | 700 | 16 |
| brand-mark | 20 | 600 | 24 |
| avatar | 13 | 600 | 18 |
| avatar-large | 16 | 600 | 24 |
| profile-name | 14 | 600 | 20 |
| rail | 12 | 500 | 16 |
| rail-active | 12 | 600 | 16 |
| body-emphasis | 14 | 600 | 20 |
| navigation-active | 14 | 600 | 20 |

Use all three role properties (size, weight, line) together. Headings follow document semantics, independent of visual style. Use tabular numerals for comparable numerical data when appropriate. Meaningful UI text defaults to at least 12px; decorative icon glyphs are not text and may use other sizes. Use 16px input text on coarse-pointer devices. SVG chart text scales with the viewBox; verify readability and retain the accessible data summary. Body and control sizes are the same in Light and Dark. Use localized labels; avoid clipping long text. CDN loading is retained for compatibility; local Inter distribution and actual font-loading verification remain future work.

The catalog shows the role samples. Dashboard KPI cards are repeated in the Components catalog with the same four data points and `chart-kpi` structure; their family is explicitly bound to `--umds-font-body`, while label, value and supporting text use the canonical label, KPI and caption role triples. This is the approved unified scale; implementation acceptance is via visual review and browser QA, not a claim of existing WCAG compliance.

Analytical Edition (retaining the approved Minimal Enterprise type scale): 400 regular body/data, 500 medium controls/labels/secondary headings, 600 hierarchy/active rail/KPI, 700 reserved for display/brand. Compact rail captions 12/500/16; active 12/600/16. Footer 12/400/16. Same sizes and weights in both themes.

## Mandatory reference conformity
The canonical tokens, reusable component implementation, and matching catalog specimens form the reference contract. For the same semantic role, variant, state, density and device class, use the exact same family, size, weight and line-height in both themes and all consumers. Do not substitute a visually similar font, infer weight from HTML defaults, mix role properties, hard-code typography, or override canonical CSS locally. Use the complete role triple; explicit emphasis, icon-only geometry and native browser controls are documented exceptions. Compare computed styles against the matching specimen before acceptance. A new role/exception requires an upstream approved change, documentation, specimen and regression test; never silently diverge. Use data-numeric on comparable numeric table cells for tabular digits and end alignment; do not assume every column is numeric. Font Awesome is icon-only; native browser fallback and glyph substitution are not additional authored text families.

| Additional role | Size px | Weight | Line px |
|---|---:|---:|---:|
| nav-count | 10 | 600 | 14 |

The 10px nav-count role is an owner-approved numeric badge-only exception to the 12px meaningful text minimum; the exact unread count is exposed in accessible labels and normal-size content. Never use it for other text.
