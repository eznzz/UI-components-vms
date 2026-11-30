# Release candidate QA
Run python3 tests/check_foundations.py, node tests/basic.test.cjs, node tests/advanced.test.cjs, node tests/files.test.cjs, and node --check for every JS file. Browser checks in tests/browser.spec.cjs use Playwright on Chromium, Firefox and WebKit at representative widths; actual mobile Safari and Android Chrome plus screen reader review are manual requirements.
Manual matrix: both themes, 320/360/375/390/428/600/768/1024/1280/1440/1920 widths, 200% zoom, keyboard-only, reduced motion, localized long strings, popup clipping, native date inputs, file preview fallback, focus restoration. Compare visual screenshots against approved baseline before claiming visual regression coverage. No approved screenshot baseline yet. WCAG 2.2 AA is a target, not certification. Release remains RC until results reviewed.

Local browser setup: npm install --no-save --no-package-lock @playwright/test@1.51.1; npx playwright install chromium firefox webkit; npx playwright test. The CI browser job runs the same suite. Browser tests are smoke checks, not full visual regression or accessibility coverage.

Map family adds [Map QA](map-qa.md); mock tests do not validate live map providers or geospatial correctness.

## Visual acceptance gate
Review actual screenshots from the exact candidate commit, in Light/Dark, desktop 1280 and mobile 390, including dashboard, picker states, accordion, notification/context overlays, map workspace, selected object and fullscreen. Check typography, font/icon delivery, spacing, clipping, contrast, flat permanent surfaces and focus visibility. CI generates an HTML report and screenshot attachments; passing automated assertions does not constitute manual visual approval.
