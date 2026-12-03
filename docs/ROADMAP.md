# Universal Monitoring Design System Kit — roadmap

## Version checkpoints and history policy

Owner proposal: use immutable approved version checkpoints instead of accumulating intermediate development narratives in active documentation. Main remains the sole active canonical branch. Each separately owner-approved version must pin an exact main commit via a Git tag and GitHub Release, record the test/deployment/visual evidence and preserve a restorable source snapshot. Never move an approved tag; corrections receive a new version. Use semantic versioning (major incompatible, minor compatible feature, patch compatible fix). A release checkpoint is not a substitute for an independent backup of repository and any external data. Historical PR/commit evidence stays in Git; active documents can be condensed after recording the approved checkpoint. Do not rewrite Git history or delete tags/releases. Delete obsolete branches only after confirming their contents are retained and obtaining explicit approval for cleanup. The initial version number and checkpoint SHA require a separate owner decision; do not infer a stable release from component acceptance.


## Active roadmap — main-first

`main` is the sole active development, canonical implementation and documentation branch of UMDS Kit. Commit changes directly to main, run CI against the exact main revision, verify GitHub Pages deployment, then perform owner visual acceptance on the published revision. No separate canonical/candidate branch or parallel preview implementation is required. Historical branches, PRs and candidate reports are archival evidence, not current instructions. Stable release tags and consumer synchronization still require explicit approval.

Owner accepted Global Component Conformity and the [Bounded Continuous Workspace contract](CONTINUOUS_WORKSPACE.md). Current sequence: (1) integrate Third and spacing, (2) resolve cascade/formatting audit, (3) exact main CI and deployment, (4) owner visual and native zoom acceptance, (5) comparative performance/accessibility, (6) clean active documentation and verified repository cleanup, (7) separately approved initial stable release. Historical milestones below are archival; no Adaptive Grid/Skyline/Feed-Grid work remains normative.


## Active roadmap — post-merge acceptance (2026-12-02)

PR #56 merged with owner authorization at `8db081516960335530ad57d7a63f7abc2367ec85`. Final candidate `70044bb70d9b736e3ed13a807e7ea80e9f6ebf9a` has the identical Git tree. [Foundations CI](https://github.com/eznzz/UMDS-kit/actions/runs/46934733084) confirms static PASS, Performance Probe 5/5, Performance Runner 13/13 and Core Browser 261/261. Candidate Visual 78/78 and Published Pages 66/66 are historical results from `2a7a187d1eb67c53181a2d544d90b02c8a234804` (Published Pages targets production). Do not combine them into a final-revision 423/423 result. Main CI and publication remain unverified at this checkpoint.

| Stage | Status / exit evidence |
| --- | --- |
| Merge integrity | Verified identical candidate/main Git trees; see [CURRENT](../CURRENT.md). |
| Manifest synchronization | PR #57 documentation candidate; reconcile Constitution, CURRENT, Roadmap, QA, remaining supporting docs and conflicting v1.1 RC/v1.2 RC labels before stable version assignment. |
| Deployment and visual regression | Confirm exact deployed main revision and final Candidate Visual / Published Pages runs; review actual screenshots and profile inset. |
| Manual accessibility and responsiveness | Native zoom 80–200%, physical devices, keyboard, contrast, reduced motion/transparency and assistive technology; see [QA](qa.md). |
| Comparative performance | [Protocol](PERFORMANCE_ACCEPTANCE.md): 80 valid automated samples plus manual scenarios and owner review of deltas; no approved numeric budget or measured result yet. |
| Stable release | Final owner acceptance, consistent version identifier, pinned tag and documented evidence. No consumer synchronization before approval. |
| Notification System | Separate future PR after current acceptance; resolve counter semantics before implementation. |

The [Constitution](DESIGN_SYSTEM_CONSTITUTION.md) governs normative geometry and behavior. Keep Skyline unchanged unless measured evidence establishes a defect; generalized backfill remains deferred. Historical checkpoints below retain original context but do not describe the current release status.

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
Follow the Constitution: expanded rail is content-measured within 96–112px at 768–1199px and 112–160px at 1200px and wider; collapsed remains 56px. The muted, transparent 36px-high toggle is permanently visible inside the rail after navigation and before the profile. Mobile Burger and notification badge are unchanged. See docs/compact-shell.md for the canonical contract.

Unified is the sole layout; Solid is the default material and Liquid Glass is optional. Preserve technical opaque fallback, Light/Dark/Auto, accessibility and old URLs. No consumer sync before manual acceptance.


## Active roadmap — Final preparation
1. Complete exact-main static and all browser tests, published smoke and actual rendered visual acceptance; resolve all failures. 2. Complete accessibility, responsive/zoom/device and comparative performance evidence. 3. Reconcile documentation and scope/version labels; confirm remaining roadmap work is deferred rather than falsely marked implemented. 4. Owner approves exact SHA and semantic version; only then create immutable tag and release with evidence and rollback record. 5. Consumer sync is a separate approved task. See [final readiness](FINAL_READINESS.md). No stable release yet.
