from pathlib import Path
import re
root = Path(__file__).resolve().parents[1]
tokens = (root / "tokens/tokens.css").read_text()
defined = set(re.findall(r"(--umds-[\w-]+)\s*:", tokens))
for p in root.rglob("*.css"):
    refs = set(re.findall(r"var\((--umds-[\w-]+)", p.read_text()))
    assert not refs - defined, (p, refs - defined)
for p in [root / "index.html", root / "components/index.html", root / "compact.html", root / "classic.html"]:
    ids = re.findall(r'\bid="([^"]+)"', p.read_text())
    assert len(ids) == len(set(ids)), p
def luminance(h):
    vals = [int(h[i:i+2],16)/255 for i in (1,3,5)]
    vals = [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in vals]
    return sum(x*y for x,y in zip(vals,(.2126,.7152,.0722)))
def resolve_color_roles(block):
    roles = dict(re.findall(r"--umds-color-([\w-]+):\s*([^;]+);", block))
    def resolve(name, visited=()):
        assert name in roles and name not in visited, ("invalid color alias", name, visited)
        value = roles[name].strip()
        alias = re.fullmatch(r"var\(--umds-color-([\w-]+)\)", value)
        return resolve(alias[1], visited + (name,)) if alias else value
    return {name: resolve(name) for name in roles}

for block in re.findall(r"(?:\:root|body\.dark)\s*\{([^{}]+)\}",tokens):
    colors = resolve_color_roles(block)
    for a,b in [("primary","on-primary"),("primary-hover","on-primary"),("primary-active","on-primary"),("text","canvas"),("muted","on-primary"),("destructive","on-destructive"),("info","info-bg"),("warning","warning-bg"),("success","success-bg"),("error","error-bg")]:
        x,y=sorted([luminance(colors[a]),luminance(colors[b])])
        assert (y+.05)/(x+.05)>=4.5,(a,b)
    for surface in ("canvas","surface","surface-subtle","input-bg"):
        for fg in ("text","muted","primary","focus"):
            x,y=sorted([luminance(colors[fg]),luminance(colors[surface])])
            assert (y+.05)/(x+.05)>=4.5,(fg,surface)
        x,y=sorted([luminance(colors["control-border"]),luminance(colors[surface])])
        assert (y+.05)/(x+.05)>=3,("control-border",surface)
    x,y=sorted([luminance(colors["primary"]),luminance(colors["selected-bg"])])
    assert (y+.05)/(x+.05)>=4.5,("primary","selected-bg")
    for state in ("primary","primary-hover","primary-active"):
        x,y=sorted([luminance(colors[state]),luminance(colors["surface-subtle"])])
        assert (y+.05)/(x+.05)>=3,(state,"surface-subtle")
print("Foundation static checks passed")

assert "--umds-radius-liquid-tile: var(--umds-radius-card);" in tokens
for p in [root / "style.css", root / "tokens/tokens.css", * (root / "components").glob("*.css"), root / "index.html", root / "components/index.html", root / "compact.html", root / "classic.html"]:
    assert not re.search(r"\bvms-|\bVMS\b", p.read_text()), p
print("Namespace and token alias checks passed")

assert (root / "index.html").read_bytes() == (root / "compact.html").read_bytes(), "Canonical dashboard and compatibility demo must match"

# Canonical typography guard: exactly two named text families; no raw text sizes/weights.
assert re.search(r"--umds-font-body:\s*'Inter', Arial;", tokens)
assert re.search(r"--umds-font-mono:\s*var\(--umds-font-body\);", tokens)
for p in [root / "style.css", *(root / "components").glob("*.css")]:
    css = re.sub(r"/\*.*?\*/", "", p.read_text(), flags=re.S)
    assert not re.search(r"(?<![-\w])font-(?:size|weight)\s*:\s*\d", css), p
    for value in re.findall(r"(?<![-\w])font-family\s*:\s*([^;}]+)", css):
        assert value.strip() in ("inherit","var(--umds-font-body)","var(--font-body)"), (p,value)
    for value in re.findall(r"(?<![-\w])font\s*:\s*([^;}]+)", css):
        assert value.strip() == "inherit", (p,value)
# Overview card specimens must use the canonical text stack and mirror Dashboard data.
charts_css = (root / "components/charts.css").read_text()
catalog_html = (root / "components/index.html").read_text()
chart_section = catalog_html.split('<section id="charts"', 1)[1].split('<section id="breadcrumbs"', 1)[0]
assert ".umds-overview-grid>.umds-overview-card{" in charts_css
assert "font-family:var(--umds-font-body)" in charts_css
assert len(re.findall(r'<article class="umds-overview-card" data-overview=', chart_section)) == 4
for value in ("128", "112", "11", "99,8%"):
    assert re.search(r'<strong class="umds-overview-value">' + re.escape(value) + r'</strong>', chart_section)
assert "repeat(2,minmax(0,1fr))" in charts_css and "repeat(4,minmax(0,1fr))" in charts_css
assert 'data-tile-kind="overview"' not in catalog_html
assert 'class="eyebrow"' not in catalog_html
assert 'id="component-register"' in catalog_html
print("Typography reference static checks passed")

# Disabled module remains distinguishable without relying on opacity.
for block in re.findall(r"(?:\:root|body\.dark)\s*\{([^{}]+)\}",tokens):
    colors = resolve_color_roles(block)
    bg = luminance(colors['surface-subtle'])
    def ratio(c):
        a,b=sorted([luminance(colors[c]),bg])
        return (b+.05)/(a+.05)
    assert 3 <= ratio('inactive-module') < ratio('muted')

assert '--umds-type-nav-count-size: .625rem;' in tokens
assert '--umds-rail-expanded: 112px;' in tokens
assert '--umds-rail-collapsed: 56px;' in tokens

assert '--umds-rail-label-width: var(--umds-rail-expanded);' in tokens

# Four self-contained 4K SVG wallpapers keep the Liquid background crisp without raster blur work.
for name in ("midnight-depth-light", "midnight-depth-dark", "aurora-flow-light", "aurora-flow-dark"):
    wallpaper = root / "assets/glass" / (name + ".svg")
    assert wallpaper.is_file(), f"Missing required wallpaper: {wallpaper}"
    svg = wallpaper.read_text()
    assert 'width="3840" height="2160" viewBox="0 0 3840 2160"' in svg, wallpaper
    assert "<svg " in svg and "</svg>" in svg and "http://" not in svg.replace('xmlns="http://www.w3.org/2000/svg"', "")
assert not list((root / "assets/glass").glob("prism-glass-*"))
assert not list((root / "assets/glass").glob("*.webp"))
print("4K Liquid wallpaper asset checks passed")

# Retired Optical renderer and derivatives must not return.
assert not (root / "components/glass.css").exists()
assert not (root / "scripts/prepare_glass_wallpapers.py").exists()
assert not list((root / "assets/glass").glob("*-soft.webp"))
liquid_css=(root/"components/liquid-motion.css").read_text()
assert "border-radius:var(--umds-radius-liquid-tile)" not in liquid_css
assert "){border-radius:var(--umds-radius-card)}" in liquid_css
assert "){border-radius:var(--umds-radius-panel)}" in liquid_css
for name in ("midnight-depth-light","midnight-depth-dark","aurora-flow-light","aurora-flow-dark"):
    assert name + ".svg" in liquid_css
assert "prism-glass" not in liquid_css
for filename in ("index.html", "compact.html"):
    html = (root / filename).read_text()
    sidebar = html.split('<aside class="sidebar"', 1)[1].split("</aside>", 1)[0]
    assert 'data-umds-center' not in sidebar
    assert 'href="#notifications"' not in sidebar
    assert 'data-count-kind="attention"' not in sidebar
    assert html.count('class="umds-desktop-notifications umds-notification-trigger"') == 1
    assert html.count('class="umds-mobile-notifications umds-notification-trigger"') == 1
print("Static Glass and notification placement checks passed")

# Canonical material parameters remain unchanged.
assert "--umds-liquid-nav-tint: 70%;" in tokens
assert "--umds-liquid-card-tint: 82%;" in tokens
assert "--umds-liquid-overlay-tint: 88%;" in tokens
assert "--umds-glass-wallpaper-wash: 25%;" in tokens
# All native Select specimens must use the shared component, including grid filters.
for name in ("index.html", "compact.html", "components/index.html"):
    html = (root / name).read_text()
    for tag in re.findall(r"<select\b[^>]*>", html):
        assert re.search(r'class="[^"]*\bumds-select\b[^"]*"', tag), (name,tag)
    assert "select.css?v=" in html
dashboard_html = (root / "index.html").read_text()
assert 'id="chart-sparkline"' not in dashboard_html
assert len(re.findall(r'class="umds-overview-card"', dashboard_html)) == 4
assert ".umds-compact-footer" in liquid_css
assert ".umds-notification-popup" in liquid_css and "background-color:var(--liquid-overlay)" in liquid_css
print("Canonical Select, uniform dashboard Overview and notification Glass checks passed")

# Liquid is the unified static material layer; the legacy Optical renderer is retired.
liquid_css=(root/"components/liquid-motion.css").read_text()
assert "body[data-umds-appearance=liquid]" in liquid_css
assert "prefers-reduced-transparency:reduce" in liquid_css and "prefers-reduced-motion:reduce" in liquid_css
responsive = (root / "components/responsive.css").read_text()
assert "grid-auto-flow:row" in responsive and "grid-auto-flow:dense" not in responsive
assert "grid-auto-rows:var(--umds-space-1)" not in liquid_css
assert "UMDSAdaptiveGrid" not in (root / "components/composition.js").read_text()
assert (root/"workspace.html").is_file()
assert "location.replace" in (root/"workspace.html").read_text()
for p in ("index.html","compact.html","components/index.html"):
    html=(root/p).read_text()
    assert "glass.css?v=" not in html and "liquid-motion.css?v=" in html
    assert not re.search(r'id="(?:liquid-toggle|umdsLiquid)"', html)
    assert len(re.findall(r'id="(?:glass-toggle|umdsGlass)"',html)) == 1
print("Liquid and Motion source checks passed")

# Liquid Glass is statically composited; no runtime blur, filter probing or backdrop sampling.
assert "--liquid-filter-role" not in liquid_css
assert not re.search(r"backdrop-filter\s*:\s*blur", liquid_css)
assert "--umds-liquid-blur:" not in tokens and "--umds-liquid-overlay-blur:" not in tokens
assert "--umds-liquid-saturation:" not in tokens
assert "--umds-glass-wallpaper-blur:" not in tokens
composition = (root / "components/composition.js").read_text()
assert "CSS.supports('background-color'" in composition
assert "CSS.supports('backdrop-filter'" not in composition
for p in ("index.html","compact.html","components/index.html","script.js","components/appearance.js","components/compact-shell.css","components/liquid-motion.css"):
    source = (root / p).read_text()
    assert "Prism Glass" not in source
    assert "prism" not in source.lower()
print("Static Liquid Glass performance contract checks passed")

# Owner-approved unified nested material reuses the Optical tint, not new filters.
assert "--umds-glass-nested-opacity: 0.32;" in tokens
assert "--umds-glass-nested-opacity: 0.72;" in tokens
assert "--umds-liquid-nav-tint: 88%;" in tokens
assert "--umds-liquid-card-tint: 94%;" in tokens
assert "--umds-liquid-overlay-tint: 96%;" in tokens
assert "--liquid-child:color-mix(in srgb,var(--umds-color-surface) calc(var(--umds-glass-nested-opacity) * 100%),transparent)" in liquid_css
assert "background-color:var(--liquid-child);background-image:var(--umds-liquid-highlight);box-shadow:var(--umds-glass-rim)" in liquid_css
assert "background-color:var(--liquid-child-subtle)" in liquid_css
print("Unified nested Glass material source checks passed")

# Nested material must not inherit the legacy background transition.
assert "[data-umds-layout=unified]" in liquid_css and "{transition-property:color}" in liquid_css
print("Unified nested material transition contract passed")

assert "body.dataset.umdsLayout='unified'" in (root/'components/composition.js').read_text()
assert "appearance:['glass','liquid'].includes(stored?.appearance)?'liquid':'solid'" in (root/'script.js').read_text()

# Minimal Foundations: alias roles are resolved within each theme, not inherited
# as a precomputed Light value on the Dark body.
for block in re.findall(r"(?:\:root|body\.dark)\s*\{([^{}]+)\}", tokens):
    colors = resolve_color_roles(block)
    for role, base in (("info","primary"),("info-bg","surface-subtle"),("destructive","error"),
                       ("on-destructive","on-primary"),("focus","primary"),("unseen-marker","primary")):
        assert colors[role] == colors[base], (role, base)
    assert len({v.upper() for v in colors.values() if re.fullmatch(r"#[0-9a-fA-F]{6}",v)}) <= 20
    assert len({colors[k] for k in ("primary","success","warning","error")}) == 4
for density, size in (("compact","sm"),("default","md"),("comfortable","lg")):
    assert f"--umds-row-{density}: var(--umds-control-{size});" in tokens
print("Minimal Foundations palette and geometry alias checks passed")

# Shared Overview contract and identical imports for all canonical pages.
for name in ("index.html","compact.html","components/index.html"):
    html=(root/name).read_text()
    assert "conformity.css?v=" in html
    summary=html.split('class="umds-overview-grid"',1)[1].split('data-chart-variant="summary">',1)[1]
    summary=summary.split('<section',1)[0].split('<div class="chart-grid">',1)[0]
    assert len(re.findall(r'class="umds-overview-label"',summary)) == 4
    assert len(re.findall(r'<strong class="umds-overview-value"(?:\s[^>]*)?>',summary)) == 4
assert ".umds-overview-grid strong{" not in (root/"components/compact-shell.css").read_text()
assert ".umds-shell-compact .umds-overview-grid small{" not in (root/"components/dashboard.css").read_text()
# Reject a competing standalone Hint rule, not scoped specimen exceptions.
assert not re.search(r"(?:^|})\s*\.hint\s*\{[^}]*margin-block\s*:", (root/"components/catalog.css").read_text())
assert "margin-block:var(--umds-space-4)" in (root/"components/conformity.css").read_text()
print("Shared component conformity checks passed")

for name in ("index.html","compact.html","components/index.html"):
    assert "adaptive-grid.js" not in (root/name).read_text()
assert ".umds-toast:not(" in liquid_css and ".umds-file-preview-body" in liquid_css and ".umds-track:before" in liquid_css


# Self-hosted font and canonical Notification Center markup.
assert (root/"assets/fonts/InterVariable.woff2").read_bytes()[:4] == b"wOF2"
assert (root/"assets/fonts/OFL-Inter.txt").is_file()
assert 'font-family:Inter;' in tokens
for name in ("index.html","compact.html","components/index.html"):
    html=(root/name).read_text()
    assert "fonts.googleapis.com" not in html and "UMDS-Text-Candidate.woff2" in html and "InterVariable.woff2" not in html
    assert "interaction.css?v=" in html and "notification-center.css?v=" in html
    assert "umds-notification-trigger" in html and "umds-notification-panel umds-notification-center-popup" in html
    assert "data-notification-more" in html and "data-notification-close" in html and "data-mark-all" in html
print("Local Inter and canonical notification source checks passed")

assert 'notificationPopup(root' in (root/"script.js").read_text()
assert 'function notificationPopup(' in (root/"components/interaction.js").read_text()

# Canonical foundations and form imports, no retired product component.
for name in ("index.html","compact.html","components/index.html"):
    html=(root/name).read_text()
    assert "forms.css?v=" in html
    assert 'id="combobox"' not in html and "adv-combo" not in html
assert 'umds-foundations-row' in catalog_html
assert 'umds-foundation-grid' in catalog_html
assert 'mode="combo"' not in (root/"components/advanced.js").read_text()
assert 'role","combobox"' in (root/"components/advanced.js").read_text() # ARIA role for retained autocomplete/multiselect
print("Approved reference source checks passed")

assert 'umds-type-notification-count-size:.875rem' in tokens
assert '.hint.umds-hint--grouped{margin-block:var(--umds-space-4)}' in (root/"components/conformity.css").read_text()
assert 'data-umds-reference="hint"' in catalog_html
assert 'contain:strict' in liquid_css
assert 'new win.ResizeObserver(queuePosition)' in (root/"components/interaction.js").read_text()

assert (root/"index.html").read_bytes() == (root/"compact.html").read_bytes()
assert "data-umds-reference" in catalog_html
assert "Mandatory cross-page component conformity" in (root/"AGENTS.md").read_text()

# Wallpaper palettes are layered on the base Light/Dark semantic roles.
base_roles = re.findall(r"(?:\:root|body\.dark)\s*\{([^{}]+)\}", tokens)
base_roles = [b for b in base_roles if "--umds-color-primary:" in b]
assert len(base_roles) == 2
for name, dark_primary in (("aurora", "#74BAB1"), ("pietra", "#DCDCDC")):
    for dark, suffix in ((False, ":not(.dark)"), (True, ".dark")):
        selector = f"body[data-umds-appearance=liquid][data-umds-wallpaper={name}]" + suffix
        block = tokens.split(selector+"{",1)[1].split("}",1)[0]
        colors = resolve_color_roles(base_roles[int(dark)] + block)
        if dark: assert colors["primary"] == dark_primary
        def ratio(a,b):
            x,y=sorted((luminance(colors[a]),luminance(colors[b])))
            return (y+.05)/(x+.05)
        for surface in ("canvas","surface","surface-subtle","input-bg"):
            for fg in ("text","muted","primary","focus"):
                assert ratio(fg,surface)>=4.5,(name,dark,fg,surface)
            assert ratio("control-border",surface)>=3,(name,dark,surface)
        for role in ("primary","primary-hover","primary-active"):
            assert ratio(role,"on-primary")>=4.5,(name,dark,role)
        assert ratio("primary","selected-bg")>=4.5,(name,dark,"selected")
assert "--umds-overview-padding: var(--umds-space-6)" in tokens
assert "padding:var(--umds-overview-padding)" in charts_css
assert "font-variant-numeric:lining-nums proportional-nums" in charts_css
print("Wallpaper palette and Overview geometry source checks passed")

assert 'Aurora Breeze / Light &amp; Dark' in catalog_html
assert 'Pietra Noctis / Light &amp; Dark' in catalog_html
assert '.swatches .swatch{grid-column:1;grid-row:1 / span 2' in (root/'components/catalog.css').read_text()

# Owner invariant: wallpaper-specific palettes cannot redefine any background or glass material.
for name in ("aurora","pietra"):
    for suffix in (":not(.dark)",".dark"):
        selector=f"body[data-umds-appearance=liquid][data-umds-wallpaper={name}]"+suffix
        block=tokens.split(selector+"{",1)[1].split("}",1)[0]
        for role in ["canvas","surface","surface-subtle","selected-bg","input-disabled-bg","input-bg","unseen-bg","info-bg","warning-bg","error-bg","success-bg","overlay"]:
            assert f"--umds-color-{role}:" not in block,(name,suffix,role)
        assert "--umds-liquid-highlight:" not in block and "--umds-glass-rim:" not in block

# Pietra is achromatic; shared backgrounds and functional state colors are inherited.
for suffix in (":not(.dark)", ".dark"):
    block=tokens.split("body[data-umds-appearance=liquid][data-umds-wallpaper=pietra]"+suffix+"{",1)[1].split("}",1)[0]
    for value in re.findall(r"#[0-9A-Fa-f]{6}",block):
        assert value[1:3].lower()==value[3:5].lower()==value[5:7].lower(),value
    for r,g,b in re.findall(r"rgba\((\d+),(\d+),(\d+),",block):
        assert r==g==b,(r,g,b)

# Owner-approved Pietra Dark is frozen pending explicit owner direction.
pietra_dark_block = tokens.split("body[data-umds-appearance=liquid][data-umds-wallpaper=pietra].dark{",1)[1].split("}",1)[0]
assert dict(re.findall(r"--umds-color-([\w-]+):\s*([^;]+);",pietra_dark_block)) == {"primary":"#DCDCDC","primary-hover":"#E7E7E7","primary-active":"#F2F2F2","on-primary":"#1C1C1C","text":"#F0F0F0","muted":"#C0C0C0","border":"#575757","control-border":"#9C9C9C","inactive-module":"#909090","focus-ring":"rgba(220,220,220,.22)"}

# Both Pietra palettes are owner-approved; protect all individual neutral roles.
pietra_light_block = tokens.split("body[data-umds-appearance=liquid][data-umds-wallpaper=pietra]:not(.dark){",1)[1].split("}",1)[0]
assert dict(re.findall(r"--umds-color-([\w-]+):\s*([^;]+);",pietra_light_block)) == {"primary":"#3B3B3B","primary-hover":"#2D2D2D","primary-active":"#222222","on-primary":"#FFFFFF","text":"#1E1E1E","muted":"#505050","border":"#B8B8B8","control-border":"#6E6E6E","disabled-text":"#535353","inactive-module":"#737373","focus-ring":"rgba(59,59,59,.18)"}
foundations_section = catalog_html.split('id="foundations"',1)[1].split("</section>",1)[0]
assert re.findall(r'data-palette-group="([^"]+)"',foundations_section) == ["theme","theme","theme","semantic","spacing"]
assert '#foundations{gap:var(--umds-space-6)}' in (root/"components/responsive.css").read_text()
notification_css=(root/"components/notification-center.css").read_text()
assert ".umds-notification-count[data-count-kind=attention]" not in notification_css
count_rule=notification_css.split(".umds-notification-count{",1)[1].split("}",1)[0]
assert "background:var(--umds-color-primary)" in count_rule and "color:var(--umds-color-on-primary)" in count_rule

# Typography/Foundations and independent Buttons/Checkbox rows precede Text Fields/Select.
assert catalog_html.count('id="buttons"') == 1

# Checkbox and Data Grid share a single indicator size; input editor rules exclude checkbox.
assert "--umds-checkbox-size: 1.0625rem" in tokens
assert "input[type=checkbox]:not([role=switch])" in (root/"components/forms.css").read_text()
assert ".umds-data-grid input:not([type=checkbox]" in (root/"components/patterns.css").read_text()
assert ".data-table input[type=checkbox]" not in (root/"components/catalog.css").read_text()
assert 'class="umds-checkbox-target"><input id="table-select-all"' in catalog_html
assert "target.append(checkbox)" in (root/"components/catalog.js").read_text()

# All hosts use the actual shared shell controller and account menu markup.
for name in ("index.html","compact.html","components/index.html"):
    html=(root/name).read_text()
    for marker in ('class="umds-rail-toggle"','id="userMenu"','id="umdsThemePanel"','id="umdsProfilePanel"','class="burger umds-mobile-burger"'):
        assert marker in html,(name,marker)
assert 'umds-catalog-shell' in catalog_html
assert 'id="umdsCatalogTheme"' not in catalog_html and 'id="glass-toggle"' not in catalog_html

# Catalog navigation exactly follows section source order.
nav_markup=catalog_html.split('id="umdsCatalogNav"',1)[1].split('</nav>',1)[0]
assert re.findall(r'href="#([^"]+)"',nav_markup)==re.findall(r'<section\b[^>]*id="([^"]+)"',catalog_html)
assert 'dialog:is(.umds-dialog,.umds-confirm){position:fixed;inset:0;margin:auto' in (root/'components/conformity.css').read_text()

assert not (root/"tokens/legacy-vms.css").exists()
assert re.findall(r'<section\b[^>]*id="([^"]+)"',catalog_html)[:6]==["typography","foundations","buttons","checkboxes","inputs","selects"]
assert re.search(r'<div class="umds-row umds-controls-row">\s*<section id="buttons"[^>]*>[\s\S]*?</section>\s*<section id="checkboxes"[^>]*>[\s\S]*?</section>\s*</div>',catalog_html)
# Only the isolated one-time storage migration may mention the retired namespace in runtime source.
for p in [*root.glob("*.js"),*root.glob("*.html"),*root.glob("*.css"),*(root/"components").glob("*.js"),*(root/"components").glob("*.css"),*(root/"components").glob("*.html"),*(root/"tokens").glob("*.css")]:
    src=p.read_text()
    if p==root/"script.js":
        assert src.count("'vms-theme'")==1
        src=src.replace("'vms-theme'","'retired-theme'")
    assert not re.search(r"(?i)\b vms[-_a-z0-9]".replace(" ",""),src),p

# First-paint preferences and script ordering are shared across the live hosts.
boot_scripts=[]
for name in ("index.html","compact.html","components/index.html"):
    html=(root/name).read_text()
    boot_scripts.append(re.search(r'<script data-umds-early-preferences>([\s\S]*?)</script>',html).group(1))
    assert all(" defer" in tag for tag in re.findall(r'<script src="[^"]+"[^>]*>',html))
assert len(set(boot_scripts))==1
assert "measureText(" not in (root/"script.js").read_text()
assert "var(--umds-color-primary)" in (root/"components/charts.js").read_text()
assert "themeChanged" not in (root/"components/charts.js").read_text()

# Mobile navigation owns scroll; footer stays outside the scrolling region.
mobile_shell=(root/"components/compact-shell.css").read_text().split("/* Mobile drawer: the navigation list owns scrolling",1)[1]
assert "min-block-size:0;min-inline-size:0;overflow-y:auto" in mobile_shell
assert "overscroll-behavior-y:contain;touch-action:pan-y pinch-zoom" in mobile_shell
assert "html:has(.umds-shell-compact[data-drawer-open=true]){overflow:hidden" in mobile_shell


# Mobile controls have no shared painted header or wordmark.
for p in ("index.html","compact.html","components/index.html"):
    html=(root/p).read_text()
    assert "umds-mobile-header" not in html and "umds-mobile-brand" not in html
shell_css=(root/"components/compact-shell.css").read_text()
assert ".umds-mobile-header" not in shell_css and ".umds-mobile-header" not in liquid_css
assert re.search(r"\.umds-shell-compact :is\(\.umds-mobile-burger,\.umds-mobile-notifications\)\{[^}]*position:fixed;[^}]*border:0;[^}]*background:var\(--umds-color-surface\)",shell_css)
print("Independent borderless mobile controls source checks passed")


# Self-hosted, exact-version Font Awesome inventory; dynamic script fragments are explicit.
icon_css=(root/"assets/icons/fontawesome-6.5.2.css").read_text()
assert (root/"assets/icons/fa-solid-900.woff2").read_bytes()[:4] == b"wOF2"
assert (root/"assets/icons/LICENSE-Font-Awesome.txt").is_file()
icon_map=set(re.findall(r"\.(fa-[a-z0-9-]+):before\{content:",icon_css))
assert icon_map == set(["fa-align-left","fa-arrow-left","fa-bars","fa-bars-progress","fa-bell","fa-book","fa-calculator","fa-chart-line","fa-chart-simple","fa-check-double","fa-chevron-down","fa-chevron-left","fa-chevron-right","fa-comment","fa-desktop","fa-diagram-project","fa-ellipsis","fa-ellipsis-vertical","fa-file","fa-folder","fa-folder-open","fa-font","fa-gear","fa-house","fa-layer-group","fa-list","fa-list-ol","fa-list-ul","fa-magnifying-glass","fa-moon","fa-pen","fa-right-from-bracket","fa-route","fa-sitemap","fa-sliders","fa-square","fa-square-check","fa-sun","fa-table","fa-table-columns","fa-tags","fa-triangle-exclamation","fa-upload","fa-user","fa-users","fa-window-maximize","fa-xmark"])
for p in [root/"index.html",root/"compact.html",root/"components/index.html",root/"script.js",*(root/"components").glob("*.js")]:
    source=p.read_text()
    used=set(re.findall(r"\bfa-[a-z0-9-]+",source))-{"fa-solid","fa-chevron-","fa-"}
    assert used <= icon_map, (str(p),used-icon_map)
    if p.suffix==".html":
        assert "assets/icons/fontawesome-6.5.2.css" in source and "cdnjs.cloudflare.com" not in source
print("Local Font Awesome inventory and license checks passed")

import hashlib
subset_font=(root/"assets/icons/umds-icons-47-v2.woff2").read_bytes()
assert subset_font[:4] == b"wOF2" and len(subset_font)==8388
assert hashlib.sha256(subset_font).hexdigest()=="033abd9e8cf02ef09a72ad96ac2125eb4f643fdbe9b7d1bc2665f2d2bfc15839"
assert "url(./umds-icons-47-v2.woff2)" in icon_css and "url(./fa-solid-900.woff2)" not in icon_css
print("Verified exact CI-generated 47-glyph icon subset")

# Freeze the exact accepted Inter binary and complementary CSS font faces.
inter_subset=(root/"assets/fonts/UMDS-Text-Candidate.woff2").read_bytes()
assert inter_subset[:4] == b"wOF2" and len(inter_subset)==249640
assert hashlib.sha256(inter_subset).hexdigest()=="89c6e068f2c21b72c2618079317837ca46dc4ea22f32aad2521236c544775576"
assert hashlib.sha256((root/"assets/fonts/InterVariable.woff2").read_bytes()).hexdigest()=="693b77d4f32ee9b8bfc995589b5fad5e99adf2832738661f5402f9978429a8e3"
assert re.findall(r"@font-face\s*\{\s*font-family:Inter;[^}]*unicode-range:[^}]*\}",tokens) and tokens.count("unicode-range:")==2
print("Verified exact accepted Inter subset and original fallback")
