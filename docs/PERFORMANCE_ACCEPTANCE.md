# Liquid Glass comparative performance acceptance

Status: protocol, no measurements yet.
Baseline: 7c627398d8738e28b700c721c14a1919f442f7a1.
Verified candidate: 2a7a187d1eb67c53181a2d544d90b02c8a234804 (Core 261/261, Candidate 78/78, Published 66/66 production only).

## Reproducible procedure
Check out baseline and candidate in separate worktrees and serve each locally on separate ports. Use identical browser versions, hardware, power mode, display refresh rate, viewport, theme, wallpaper and typography. Disable extensions and unrelated workloads. Record OS, GPU, hardware acceleration and actual zoom. Warm each page before measurement; alternate baseline/candidate order and collect five repetitions per scenario. Do not compare CI runner timings with desktop traces.

Scenarios: Dashboard and Components, Solid and Liquid where supported by both revisions, Light/Dark, 1440 and 2560 CSS px, idle 10s, continuous scroll 10s, resize/repack, repeated navigation. Record Side Sheet opening/closing separately as candidate-only if absent from baseline. Include reduced motion. Do not substitute unlike modes for missing baseline features.

Capture browser performance traces with frame intervals (median/P95/P99), dropped frames, long tasks over 50ms, scripting/layout/paint duration and renderer CPU. Record process memory and GPU metrics only when the platform exposes comparable measurements; otherwise mark N/A. Retain raw traces and screenshots. Report median across repetitions and range, candidate minus baseline, and percentage delta when baseline is nonzero. Separate warm-up and measurement. Native zoom acceptance remains a distinct manual gate.

## Decision
Investigate repeatable regressions rather than changing Skyline or visual tokens speculatively. No numerical regression budget has been approved; report measured deltas for owner review before declaring performance acceptance. No stable release or consumer certification until outstanding acceptance is resolved.

## Results
| Revision | Browser / hardware | Scenario | Mode / viewport | Frame P95 | Long tasks | CPU | Memory | Trace |
|---|---|---|---|---|---|---|---|---|
| Pending | — | — | — | — | — | — | — | — |

## Automated subset (experimental)

Run the benchmark from the final candidate checkout on a desktop with a graphical session. Install the same Playwright dependency as Foundations CI (npm install --no-save @playwright/test@1.51.1; npx playwright install chromium).

Use separate clean detached worktrees for the historical baseline and the candidate. Verify git status --porcelain is empty and record git rev-parse HEAD in each before creating the temporary marker. In each worktree create the marker:

```sh
git rev-parse HEAD > umds-benchmark-revision.txt
```

Serve the baseline and candidate worktrees on ports 8081 and 8082 respectively using python3 -m http.server bound to 127.0.0.1. From the candidate checkout run with full Git SHAs, substituting the final candidate SHA:

```sh
node tests/performance-compare.cjs http://127.0.0.1:8081/ http://127.0.0.1:8082/ performance-report.json 7c627398d8738e28b700c721c14a1919f442f7a1 CANDIDATE_FULL_SHA
```

Remove the temporary revision markers after the benchmark; never commit them. The marker is operator-provided evidence, not cryptographic verification of all served files. Do not edit the served files during measurement.

The runner requires successful navigation, matching revision markers, expected visible page structure, and observed movement for scroll scenarios. These checks do not prove all application features initialized correctly. It records 80 samples, five repetitions per revision and scenario, and raw frame intervals, median/range/delta summaries and valid sample counts. It takes at least 16 minutes plus navigation overhead. It checkpoints the JSON after each sample; complete must be true and all 80 matrix entries must be valid and unique, with finite positive frame metrics. Partial reports are diagnostic only. Unsupported long-task metrics remain null; zero is a measured value, not missing data.

Observed FPS is calculated from recorded inter-frame intervals, not total wall-clock duration. Probe percentiles use nearest rank; aggregation uses the lower middle sample for even counts (a complete group has five). Long tasks count only entries fully inside the measurement window. Report availability and sample counts for each metric; do not infer performance acceptance from completeness alone.

The runner uses default app preferences, light OS preference, headed Chromium, idle and scripted scroll at 1440 and 2560 CSS px, height 900. It does not set UMDS material preferences, capture hardware traces, or perform native zoom. Verify equivalent default preferences and record hardware, display refresh rate, GPU/acceleration, power mode and actual zoom separately. Five repetitions use alternating order (three baseline-first, two candidate-first per group); note this imbalance when interpreting results. Complete the other manual scenarios separately. No regression budget has been approved. The automated subset has not yet been validated on a real browser.


## Mandatory cross-page component conformity (owner instruction, 2026-12-03)
Components is the normative visual reference. Every change to a component requires inventory of all instances in Dashboard, Compact and Components, including dynamically rendered instances and variants. Reuse shared source, compare computed typography, colors, padding/gap, radius, border, surface, focus and state in matching variants across Light/Dark, Solid/Liquid, Small/Standard/Large and mobile/desktop. Do not approve a change based only on the catalog or declared CSS. Run static, cross-page browser and published visual checks against the exact revision; CI failure blocks acceptance. Record exceptions and uncovered instances. Hint has explicit standalone (16px top and bottom) and grouped (zero margin; parent owns the gap) roles. Notification Center count uses Inter 14px/600/20px, min 20px badge; sidebar counts and notification message/title typography remain unchanged. Heading and list share the text inset. Liquid reduces paint complexity by sharp rim, isolated wallpaper, static data-grid surfaces, animation-frame-coalesced popup positioning and shared incremental chart redraw, deferred during rail motion. Preserve tint and reduced-motion/transparency preferences. Comparative FPS, frame-time and CPU measurements on target devices remain mandatory before performance acceptance; no measured improvement is claimed from source edits alone.


## Final gate status
Open: comparative measurements have not been recorded for the exact release revision. Collect complete baseline/candidate measurements and manual Solid/Liquid, theme/wallpaper, rail, scroll, notification, chart resize and catalog interaction traces on target hardware. Owner approves a regression budget before sign-off. Source optimizations and CI tooling checks are not measured performance acceptance. See [final readiness](FINAL_READINESS.md).


## Performance optimization phase 1
Baseline frozen at 6ccc572618b87bb3afcb5619b054c0766293e7c9 (not a release tag). All external application scripts are discovered in head and deferred in dependency order; identical shared URLs permit cross-page cache reuse. Early account preference bootstrap precedes visible markup; the live controller remains authoritative. Charts inherit theme tokens through SVG CSS values and only rebuild on actual geometry changes. Removed obsolete Canvas rail-label measurements because 112/56px widths are fixed; animation geometry and material unchanged. Repair retired catalog selector in manual benchmark. No visual tokens, typography, icon shapes, layout endpoints or Liquid material changed. Source-level reduction is verified by static checks; measured LCP, frame intervals and device performance remain pending. Font/icon subset, bundles, lazy rendering and FLIP require controlled comparison and visual verification before activation.


### Automated diagnostic comparison (phase 1)
Performance comparison CI now pins the pre-optimization baseline 6ccc572618b87bb3afcb5619b054c0766293e7c9 and exact candidate GitHub SHA. Its independent headless Chromium runner records 64 samples (390/1440px, Dashboard/Components, Light/Dark, Solid/Liquid, Pietra wallpaper, two alternating repetitions per revision); cold and repeat navigation, FCP, observed LCP/CLS session, navigation timings, local transfer/decoded bytes, DOM count, external resources and scripted scroll rAF P95/FPS/long tasks. Report JSON is retained as a workflow artifact, with errors and valid sample counts. Shared CI/localhost results are diagnostic, not field INP, network-realistic or physical-device GPU evidence; no numerical improvement claimed before evidence. The full headed manual runner now accepts UMDS_BENCHMARK_APPEARANCE, UMDS_BENCHMARK_THEME and UMDS_BENCHMARK_WALLPAPER and verifies actual preferences; run separately for each desired combination, using the new baseline and exact candidate. Existing 80-sample validation remains per combination. Font/icon subset, layout containment and FLIP are deliberately deferred until baseline data and visual parity checks are available.


## Phase 2 — resource autonomy (candidate)
The demo pages now use the original upstream Font Awesome Free 6.5.2 Solid WOFF2 with local, restricted glyph mappings and upstream licensing. This removes the runtime CDN without altering font geometry or icon paths; the upstream binary is still full-size. CI checks the inventory and exercises pages with external requests blocked. The original Inter variable font remains intact until an exact-coverage subset (including Cyrillic, Latin, symbols, axes and shaping) passes cross-page visual and browser checks. Font subsetting, production bundling and lazy rendering remain measurement-gated; do not claim reductions before comparison. Performance CI runs four alternating repetitions (128 samples), checks served revision markers and records external resource count and per-group ranges. Localhost is not a mobile-network or target-device acceptance test.

Font candidate workflow generates separately named modified WOFF2 subsets, verifies source/output hashes, codepoint coverage, advance/side bearings and variable-axis ranges, and retains source license notices. Generated binaries and reports are artifacts only. Before enabling a text subset use explicit Unicode range selection and retain the original full font for excluded codepoints; compare real shaping, typography and visual states in all engines. The optional manual `mobile-4g` diagnostic uses Chromium CDP (150 ms latency, 1.6 Mbit/s down, 750 kbit/s up, 4× CPU slowdown) and 390 CSS px; it is a synthetic profile, not field or hardware data. A custom baseline SHA allows isolating each optimization. Report observable transfer separately from local-only bytes and flag cross-origin resource sizes hidden by Resource Timing.


Phase 2 candidate update: activate the 4,732-byte 47-glyph icon subset from successful Font candidates #2, keeping the original 156,404-byte binary solely for generation/visual reference. Verified artifact SHA-256 before commit. No full icon font request at runtime; new exact pixel/metrics parity tests in three engines are required before merge. Potential local payload reduction 151,672 bytes relative to the full local icon font; compare on exact revision. Inter is not changed yet; validate actual fallback/shaping before production use.


## Inter isolated acceptance experiment
Keep production Inter unchanged during the existing Phase 2 CI. `tools/inter-experiment.py` stages two disposable trees from the exact same source SHA, with a verified generated text subset, complementary unicode-range descriptors and subset-only preload in the variant. Original Inter remains available for excluded codepoints. `tests/inter-parity.cjs` compares exact text fixture pixels at 12/16/24/32px and weights 400/500/600/700, including Cyrillic, Latin, diacritics, tabular numerals and excluded glyph fallback, across Chromium, Firefox and WebKit. It also checks actual Dashboard/Compact/Components geometry and first viewport pixels at 390/1440 CSS px, Light/Dark, Solid/Liquid, rejects unexpected full-font requests for ordinary pages and external requests. Retain pixel differences and reports, investigate before activation. Only after parity passes run the isolated synthetic mobile 4G/4x CPU benchmark (64 samples) for the two derived variants; asset hashes and source SHA distinguish the generated variant, not different Git commits. This workflow does not modify or publish runtime assets, or certify field/hardware performance. Production activation and complete final QA remain separate decisions.
