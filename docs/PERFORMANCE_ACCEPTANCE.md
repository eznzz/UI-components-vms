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


## Integrated candidate — font parity and acceptance gates
The previous 4,732-byte icon asset failed strict pixel parity for U+F00D at 24/44px. [Font candidates #4](https://github.com/eznzz/UMDS-kit/actions/runs/47031843884) verified the replacement 8,388-byte binary at all 47 mapped glyphs and three sizes in three engines (3/3 tests). The full original icon asset remains generation/test reference only. The new filename avoids stale cached icon binaries.

[Inter isolated acceptance #1](https://github.com/eznzz/UMDS-kit/actions/runs/47028533150) passed 78/78 comparisons and 64/64 samples on source revision `10222f93c112e09f95c2d95613e062e732a2cb4d`: the verified 249,640-byte Inter subset reduced observable local transfer by 100,384 bytes and full cold-load time by approximately 12–15% across the eight synthetic mobile groups; LCP varied from -12.5% to +1.5%. These are experimental results, not final candidate or physical-device performance. The same binary is now activated with original fallback and complementary Unicode ranges. The same-revision parity runner reverses only the Inter change in a disposable baseline when testing the activated candidate, verifying the committed subset and CSS against generated coverage. The candidate itself stays unchanged except diagnostic markers and fixture. Font generation now verifies both committed binaries byte-for-byte; transient base64 log export is removed.

PR performance comparisons pin the target base commit and exact head, run localhost and synthetic mobile 4G/4x CPU, and retain separate reports. Full browser, visual, parity, physical-device/native zoom, owner-reviewed regression budgets and exact deployed SHA are mandatory before stable publication. Published Pages pre-merge tests remain evidence for currently published production only. No bundling, lazy rendering, or new architecture work in this candidate.


## Integrated candidate measurements (2026-12-03)
Measured source `f4bfe36f3aac4ccf46ff1b9ea4b904df973a556f` versus main `a4bd7b2494b81d9372ec66fd63ba506198584fb6`: [Performance comparison](https://github.com/eznzz/UMDS-kit/actions/runs/47034415145) 128/128 localhost and 64/64 synthetic mobile 4G/4x CPU; [Inter acceptance](https://github.com/eznzz/UMDS-kit/actions/runs/47034415182) 78/78 pixel/geometry comparisons and 64/64 same-revision mobile samples. [Font candidates](https://github.com/eznzz/UMDS-kit/actions/runs/47034415128) 3/3 strict icon parity and exact binary regeneration. [Candidate visual](https://github.com/eznzz/UMDS-kit/actions/runs/47034415135) 78/78; [Published Pages](https://github.com/eznzz/UMDS-kit/actions/runs/47034415208) 66/66 for existing production only. [Foundations](https://github.com/eznzz/UMDS-kit/actions/runs/47034415191) static PASS, browser 340/342: two Chromium CDP assertions expect original internal Inter name despite the renamed licensed subset. Correct the assertions to require the actual custom subset on Overview numerals and report platform-font metadata, retaining CSS and full pixel/geometry checks. Rerun on the new exact head; previous results remain historical.

| Diagnostic (median per group, four repetitions per revision) | Dashboard | Components |
| --- | --- | --- |
| Cold load, localhost | -36.6% to -40.7% | -7.6% to -15.9% |
| Cold load, mobile | -30.6% to -30.7% | -25.5% to -25.6% |
| Observable cold transfer | approximately -15.6% | approximately -12.3% |
| Cold LCP, mobile | +4 to +36 ms | -4 to +20 ms |
| Cold LCP, localhost, 390 CSS px | -12 to 0 ms | +28 to +32 ms |
| Scroll frame P95 (both profiles) | 16.7–16.8 ms | 16.7–16.8 ms |

Cold external requests 1 to 0 in all groups; warm external counts not universally zero (candidate 0–1), investigate attribution rather than claiming total network autonomy. No observed scroll long tasks in these median groups. Synthetic results are not field or physical-device evidence. Components localhost LCP regression is repeatable; investigate the LCP element and timing on target hardware before approving an explicit regression budget. Do not start speculative layout/Glass/Skyline changes. Freeze functionality and design for this release. Target-device/native zoom, owner visual review, exact deployment and version/checkpoint approval remain open.
