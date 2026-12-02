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
From the candidate checkout, install the same Playwright dependency as Foundations CI (npm install --no-save @playwright/test@1.51.1; npx playwright install chromium). Serve the baseline and candidate worktrees on ports 8081 and 8082 respectively using python3 -m http.server. On a desktop with a graphical session run:

```sh
node tests/performance-compare.cjs http://127.0.0.1:8081/ http://127.0.0.1:8082/ performance-report.json
```

The runner records 80 samples, five repetitions per revision and scenario, and raw frame intervals, median/range/delta summaries and valid sample counts. It takes at least 16 minutes plus navigation overhead. Verify both URLs serve the intended revisions and equivalent default app preferences before running. The runner does not set UMDS material or theme preferences, verify revision identity, capture hardware traces, or perform native zoom. Its scope is headed Chromium idle and scripted scroll at two CSS viewport widths; complete the other manual scenarios separately. Reject incomplete or invalid sample groups rather than declaring acceptance. Not yet executed or validated on a real browser.
