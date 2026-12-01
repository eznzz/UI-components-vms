# Compact Shell — accepted layout (v1.1 RC)

Alternative App Shell layout, not a palette or a separate component family. Classic Sidebar/Topbar/Content remains the default and unchanged. This specimen extends existing Dashboard CSS and script.js; do not copy the catalog-only compact-shell-demo.js into products. No new theme storage key. Both variants use the same semantic tokens, Inter and Font Awesome Free 6.5.2.

## Accepted geometry
- Left navigation rail: default 80px (5rem), alternative 64/96px, 64px on narrow screens by default. Width control is a catalog specimen only.
- Vertical icon plus visible caption: 20px icon, 12px caption with 16px line height, minimum 64px row. Labels wrap instead of shrinking. Selected semantic background and primary foreground. Flat permanent surfaces.
- No global topbar: page title belongs to content. Left rail is sticky and persists on mobile; scroll primary navigation when viewport is short. Profile is at the bottom with 32px avatar and accessible name; existing disclosure opens to its right, bottom aligned, bounded width and scrollable height. Escape/outside click use existing behavior; shared theme toggle inside profile.
- Footer follows content, rests at bottom on short pages, wraps text links on narrow screens; no fixed overlay. Host supplies real destinations, permissions and account actions. Demo logout disabled.
- Existing layout classes and script IDs preserved where applicable. Load tokens, style.css and components/compact-shell.css in order; add .umds-shell-compact on existing .app with the markup arrangement shown in compact.html. Use script.js for account/theme. The absence of burger and overlay makes classic drawer initialization a no-op.
- Content uses existing shared typography and palette. KPI/chart/table examples are illustrative only. No consumer change or stable release.
- Review 64/80/96 widths, 320–1920 viewport widths, short screens, Light/Dark, focus and profile popup clipping, 200% zoom, touch, long labels, screenshots and assistive technology. Layout and geometry accepted by the owner on 2026-12-01 in the design review. Actual browser screenshots, physical devices and accessibility acceptance remain open; no Stable release or consumer migration approval.
