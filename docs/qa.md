# v1.1 release candidate QA

> Responsive candidate: the current normative geometry, desktop Notification Center placement, floating surface rules and acceptance matrix are defined in [Design System Constitution](DESIGN_SYSTEM_CONSTITUTION.md) and [Responsive audit](RESPONSIVE_AUDIT.md). Historical geometry below is superseded where it conflicts; CI and visual acceptance remain pending.

The static and browser CI jobs remain strict. Manual visual and accessibility approval is required before stable release.

Core: python3 tests/check_foundations.py; node tests/basic.test.cjs; node tests/advanced.test.cjs; node tests/files.test.cjs; syntax check Core JS.
Local browser setup: npm install --no-save --no-package-lock @playwright/test@1.51.1; npx playwright install chromium firefox webkit.
Core: npx playwright test tests/browser.spec.cjs --retries=0.
Full suite: npx playwright test --retries=0. All Core assertions are retained.

## Visual acceptance gate
Review actual screenshots from the exact candidate commit, both themes, desktop 1280 and mobile 390. Core: dashboard, foundations, picker, accordion, notification/context overlays. Verify real font/icon delivery (not just link declarations), spacing, clipping, contrast, flat surfaces and focus. HTML artifacts are published. Screenshots are not approved merely because CI passed.

Manual matrix: both themes, 320/360/375/390/428/600/768/1024/1280/1440/1920 widths, 200% zoom, keyboard-only, reduced motion, localized long strings, popup clipping, native dates, file preview fallback, focus restoration, actual iOS Safari and Android Chrome, screen reader. No approved screenshot baseline yet. WCAG 2.2 AA is a target, not certification. Consumers may synchronize only a reviewed pinned snapshot after visual approval.

Canonical Dashboard at index.html: verify responsive Compact rail geometry, no desktop Topbar, bottom profile, footer, absence of decorative borders/shadows, bounded disclosure and persisted theme across Compact/Classic. Verify classic.html and workspace.html redirect, preserving query/hash. Component catalog remains its dedicated documentation shell.

Compact rail measures 112/56 CSS px on desktop; mobile drawer uses Burger. Check both themes. Check narrow content, disclosure containment and functional control boundaries.

Minimal Enterprise: verify token contrast (normal text >=4.5:1, functional borders >=3:1 across primary surfaces), computed control borders and typography weights, inactive/active rail icons, neutral KPIs, both themes. Existing regression suite retained; visual review of exact candidate required.

Analytical Edition: verify every Compact navigation item's default, active, hover, pressed and keyboard focus states, exactly one aria-current=page, on-primary icon/text, neutral inactive icons, monochrome logo/avatar, theme persistence, and responsive rail/drawer geometry. Verify actual/plan/forecast distinctions in future analytical specimens. Full visual/device/AT acceptance remains required.

Typography reference gate: static checks reject raw font-size/weight declarations and unapproved explicit families in canonical component CSS; browser tests explicitly set the Large preference before comparing the canonical role table in both themes, then separately verify Small, Standard and Large caption/body scales. This does not prove every possible consumer variant or actual downloaded font rendering; manual font-loading/fallback/device review remains required.

Inactive Module: verify exact colors, unchanged geometry, no href/tab stop/aria-current, no navigation on click, no hover or active fill, both themes, and one available current item. Host access enforcement is separate.

Responsive navigation gate: desktop internal toggle bounds and single-line labels, both widths, per-account preference persistence and isolation, mobile closed drawer/inert content and focus restoration, count 0/1/9/10/99, clipping at 320/360/375/390/428/767 widths, both themes. Manual touch/AT/device visual QA required.

Regression: verify all navigation glyphs 16px across the viewport/theme matrix; all canonical desktop labels including active Notifications fit on one line. Verify internal toggle geometry and permanent visibility; preserve mobile focus restoration after fragment navigation.

Check independent module and attention counts, badge bounds in both desktop widths and mobile drawer, header bell, no Burger badge, filters, explicit seen vs acknowledgment, visible New marker and state in grid and cards, no selection/status loss. Device and AT review pending.

## Liquid & Motion candidate QA
Replace retired appearance scenarios with migration, single Unified layout and original wallpaper checks; verify Liquid persistence, opaque fallback, motion/reduced-motion, packed multi-track geometry, catalog sidebar navigation, unified workspace and Select computed style. Verify iOS Safari/Android Chrome on physical devices, rendered contrast and GPU/scroll performance before acceptance. No WCAG certification.

Owner-approved material correction: Unified is the only layout; default Auto/Solid/Standard. The canonical Glass switch enables only Liquid, preserving Light/Dark/Auto, wallpaper and typography. Legacy glass migrates to liquid; solid and liquid are preserved. No Optical renderer. Wallpaper selector is conditional; unsupported live material retains opaque fallback.
