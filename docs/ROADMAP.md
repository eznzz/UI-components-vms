# Universal Monitoring Design System Kit — roadmap

## PR #56 — Side Sheet checkpoint (2026-12-02)

Exact head `1b13f55f539f57ceaa3bb16e771134c9cabb5056`: static PASS; [Core](https://github.com/eznzz/UMDS-kit/actions/runs/46903855754) 258/261; [Candidate](https://github.com/eznzz/UMDS-kit/actions/runs/46903855296) 78/78; [Published](https://github.com/eznzz/UMDS-kit/actions/runs/46903855490) 66/66 (production only). All three failures are the new Switch test targeting a visually hidden native input instead of its visible label. Exit modality tests passed. Correction exercises visible label and keyboard Space with checked-state assertions; pending CI. Native browser zoom 80–200%, manual visual review and comparative performance remain open. No merge or notification implementation.

## PR #56 — verified checkpoint (2026-12-02)

Exact tested head `0f557fbb0dabddf3fba40a4c4f1adb3af58a82b9`: [Core](https://github.com/eznzz/UMDS-kit/actions/runs/46885440479) static PASS and 246/246; [Candidate Visual](https://github.com/eznzz/UMDS-kit/actions/runs/46885440639) 78/78; [Published Pages](https://github.com/eznzz/UMDS-kit/actions/runs/46885440785) 66/66 (production, not candidate). Total 390/390. Draft, mergeable at inspection. Node dependency deprecation warnings non-blocking. Next increment adds dynamic Skyline height recovery regression test (expected Core 249); preserve source order and existing assertions, defer generalized backfill until measured need. Manual screenshot review, native zoom, exact profile inset, canonical Side Sheet audit and performance remain open. No merge or notification implementation.

## Post-merge visual refinement — candidate

Owner visual review identified missing Pietra indicator, duplicate catalog theme controls, footer alignment, rail styling/profile inset, chart-family whitespace and Side Sheet control/motion issues. Candidate branch `fix/post-merge-visual-refinement` addresses these incrementally. Separate Sparkline into an independent source-ordered packing tile before considering generalized backfill; retain no-overlap/order checks. Native zoom, manual acceptance and performance remain open. Notification System remains future scope.

## Active checkpoint — PR #55 merged (2026-12-02)

PR #55 merged into main at `cf49ab563b19f418ae358488f3261a9fb40041ba` on 2026-12-02 with owner approval. Exact pre-merge head `e4a35b54d8fb63c689018a23481481e4444e879e`: [Foundations/Core Browser](https://github.com/eznzz/UMDS-kit/actions/runs/46876413622) static PASS and 243/243; [Candidate Visual](https://github.com/eznzz/UMDS-kit/actions/runs/46876413653) 78/78; [Published Pages](https://github.com/eznzz/UMDS-kit/actions/runs/46876413879) 66/66 (pre-merge production only). Total 387/387. No stable release or consumer certification implied.

Post-merge acceptance remains open: verify published deployment of the merged revision; manually inspect candidate/published screenshots; native browser zoom 80–200% (effective viewport tests are not native zoom); compare Liquid Glass performance against `7c627398d8738e28b700c721c14a1919f442f7a1`; verify original Midnight Depth upscale and physical-device rendering. Owner approved merge before these checks. Keep Skyline frozen unless a defect is demonstrated.

## Future roadmap — UMDS Notification System (approved concept, not implemented)

Extend the existing notification surfaces with a transport-neutral event adapter, deduplication, authoritative unread count, Bell Motion, Counter Motion, quick Popover and a contextual Notification Center Side Sheet. New unique events trigger a bounded bell animation (600–700 ms, up to ±18°) and counter transition (250–350 ms); coalesce bursts, hide zero, display 99+ while exposing the exact accessible count, respect reduced motion, and keep sound opt-in/off by default. Opening a panel does not mark items read. Host owns delivery (SSE/WebSocket/polling), persistence, authorization and read-state reconciliation. Preserve distinct existing attention/Unseen semantics; reconcile the proposed counter cap with existing badge contracts before implementation. Add keyboard, screen-reader, burst, reconnect, duplicate-event and Liquid Glass tests in a separate future PR after current acceptance. No implementation authorized in this checkpoint.

## Historical roadmap (superseded status where conflicting)

> Responsive candidate: the current normative geometry, desktop Notification Center placement, floating surface rules and acceptance matrix are defined in [Design System Constitution](DESIGN_SYSTEM_CONSTITUTION.md) and [Responsive audit](RESPONSIVE_AUDIT.md). Historical geometry below is superseded where it conflicts; CI and visual acceptance remain pending.

The approved expansion includes exactly 17 new components. No domain-specific data formats; Data Table remains the data presentation family. Versions below are planning labels, not released tags.

| Increment | Scope | Status |
| --- | --- | --- |
| 0.6.6–0.6.8 | Typography, shared foundations, constitution | Initial candidate; further token migration and QA pending |
| 0.7.0 | Breadcrumbs, Textarea, Tag / Chip, Progress Bar, Pagination | Implemented in candidate; browser smoke suite available |
| 0.7.1 | Dropdown Menu, Autocomplete, Combobox, MultiSelect | Candidate implemented; browser smoke suite available |
| 0.7.2 | Accordion, Stepper, Tree View | Candidate implemented; browser QA pending |
| 0.8.0 | File Upload, File Preview | Candidate implemented; browser QA pending |
| 0.8.1 | Notification Center, Context Menu | Candidate implemented; browser QA pending |
| 0.8.2 | Error Page | Candidate implemented; browser QA pending |
| 0.8.3 | Data Grid consolidation, Page Header, App Shell, Confirmation Dialog | Candidate implemented; browser QA pending |
| 0.9 | Browser/AT QA, regression tests, integration | Static and browser test suite in candidate; review results before release |
| 1.0 | Release candidate | Not stable; approval and QA required |

Reference sources: original VMS catalog; Monitoring Project constitution, mobile QA and confirmation pattern; VMS Custom typography/spacing/control-size experience. Consumer migration is a separate step after canonical review. Do not copy business logic or project-specific CSS wholesale.

## v1.1 RC — Core acceptance
Core static/browser gates and visual review before consumer adoption. Full-kit release remains RC.

## Canonical App Shell
[Compact Shell](compact-shell.md) — layout accepted 2026-12-01; implementation QA pending, not a new component family or release. Compact is the default reference; Classic URL redirects to the canonical Dashboard. Decorative shell borders removed; revised CI pending.

Historical refinement: the former fixed 98px rail has been superseded by responsive desktop rail and mobile Burger. Revised QA pending.

## Minimal Enterprise visual refinement
Owner approved 2026-12-01: neutral Light/Dark palette, accessible functional control borders, reduced secondary weights, restrained Primary usage. Implemented candidate; automated and manual visual acceptance pending. No separate release tag.

## Analytical Edition — Graphite & Midnight Blue
Owner-approved canonical palette and Solid Active Compact navigation, monochrome identity, neutral KPIs. Retain geometry/type scale. Analytical data provenance (actual/calculated/plan/forecast), objective-relative status and uncertainty visualization are design principles; dedicated analytical specimens and validation are follow-up work, not new implemented calculation features. Candidate CI/manual QA pending.

## Current responsive rail refinement
Desktop expanded rail has a 112px minimum with measured label-based growth up to min(240px,40vw); collapsed remains 56px. The muted, transparent 36px-high toggle is permanently visible inside the rail after navigation and before the profile. Mobile Burger and notification badge are unchanged. See docs/compact-shell.md for the canonical contract.

Unified Liquid Glass Edition is the sole appearance and layout. Preserve technical opaque fallback, Light/Dark/Auto, accessibility and old URLs. No consumer sync before manual acceptance.
