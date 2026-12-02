# Universal Monitoring Design System Kit — roadmap

- Side Sheet interaction contract adopted in the Constitution: contextual CRUD/history, permission gates, modal focus, guarded cancel and uncertain-write reconciliation. PR #55 demo and existing tests do not certify full application-level mutation workflows; expand QA before integration.

## Active stabilization checkpoint — PR #55 (2026-12-02)

Verified candidate `d5bfb858defdb99b1743ffe213d795986919b075`: [Foundations CI](https://github.com/eznzz/UMDS-kit/actions/runs/46869891286) static PASS, browser 242/243. Skyline effective viewport 80–200%, three typography scales, adaptive charts, mobile Glass and Pietra Noctis automated checks pass. Freeze Skyline implementation unless a new defect is demonstrated. Native browser zoom remains unverified.

Remaining failure: WebKit Side Sheet dirty Escape does not expose the discard confirmation (browser.spec.cjs:747). Diagnose and fix universal dismissal without weakening tests. [Published Pages](https://github.com/eznzz/UMDS-kit/actions/runs/46869891419) 66/66 checks production only.

Release gates, in order: Side Sheet fix; fresh exact-head full CI; native zoom; independent candidate visual acceptance; Liquid Glass performance comparison against main `7c627398d8738e28b700c721c14a1919f442f7a1`; final documentation and conflict review; explicit merge approval. HOLD MERGE. No consumer adoption or stable release yet.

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
