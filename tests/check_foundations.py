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
for block in re.findall(r"(?:\:root|body\.dark)\s*\{([^{}]+)\}",tokens):
    colors = dict(re.findall(r"--umds-color-([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;",block))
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

legacy = (root / "tokens/legacy-vms.css").read_text()
aliases = dict(re.findall(r"(--vms-[\w-]+):\s*var\((--umds-[\w-]+)\)", legacy))
assert set(aliases.values()) == defined
assert all(old.replace("--vms-", "--umds-") == new for old,new in aliases.items())
for p in [root / "style.css", root / "tokens/tokens.css", * (root / "components").glob("*.css"), root / "index.html", root / "components/index.html", root / "compact.html", root / "classic.html"]:
    assert not re.search(r"\bvms-|\bVMS\b", p.read_text()), p
print("Namespace and token alias checks passed")

assert (root / "index.html").read_bytes() == (root / "compact.html").read_bytes(), "Canonical dashboard and compatibility demo must match"

# Canonical typography guard: exactly two named text families; no raw text sizes/weights.
assert re.search(r"--umds-font-body:\s*'Inter', Arial, sans-serif;", tokens)
assert re.search(r"--umds-font-mono:\s*var\(--umds-font-body\);", tokens)
for p in [root / "style.css", *(root / "components").glob("*.css")]:
    css = re.sub(r"/\*.*?\*/", "", p.read_text(), flags=re.S)
    assert not re.search(r"(?<![-\w])font-(?:size|weight)\s*:\s*\d", css), p
    for value in re.findall(r"(?<![-\w])font-family\s*:\s*([^;}]+)", css):
        assert value.strip() in ("inherit","var(--umds-font-body)","var(--font-body)"), (p,value)
    for value in re.findall(r"(?<![-\w])font\s*:\s*([^;}]+)", css):
        assert value.strip() == "inherit", (p,value)
print("Typography reference static checks passed")

# Disabled module remains distinguishable without relying on opacity.
for block in re.findall(r"(?:\:root|body\.dark)\s*\{([^{}]+)\}",tokens):
    colors = dict(re.findall(r"--umds-color-([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;",block))
    bg = luminance(colors['surface-subtle'])
    def ratio(c):
        a,b=sorted([luminance(colors[c]),bg])
        return (b+.05)/(a+.05)
    assert 3 <= ratio('inactive-module') < ratio('muted')

assert '--umds-type-nav-count-size: .625rem;' in tokens
assert '--umds-rail-expanded: 112px;' in tokens
assert '--umds-rail-collapsed: 56px;' in tokens

assert '--umds-rail-label-width: var(--umds-rail-expanded);' in tokens
assert aliases.get('--vms-rail-label-width') == '--umds-rail-label-width'

# Glass wallpaper assets must exist and remain optimized; never accept a broken image URL.
for name in ("midnight-depth-light", "midnight-depth-dark", "prism-glass-light", "prism-glass-dark"):
    wallpaper = root / "assets/glass" / (name + ".webp")
    assert wallpaper.is_file(), f"Missing required wallpaper: {wallpaper}"
    data = wallpaper.read_bytes()
    assert 0 < len(data) <= 350000, (wallpaper, len(data))
    assert data[:4] == b"RIFF" and data[8:12] == b"WEBP", wallpaper
print("Glass wallpaper asset checks passed")

# Static Glass has no live blur or filter, and all four exact soft raster assets exist.
import hashlib
soft_hashes = {
    "midnight-depth-light": "a666383669039b7f27519b72c5548372c3a5b9ea",
    "midnight-depth-dark": "74a9532c6b778bcdb25e1ac246e541e107d1bb00",
    "prism-glass-light": "3b73a08a07a7e2a9db2bf997632a7e716637547b",
    "prism-glass-dark": "c08986e26d027b50abeb5376cef2367228c60928",
}
glass_css = (root / "components/glass.css").read_text()
assert not re.search(r"(?<![-\w])(?:-webkit-)?(?:backdrop-)?filter\s*:", glass_css)
for name, sha in soft_hashes.items():
    data = (root / "assets/glass" / (name + "-soft.webp")).read_bytes()
    assert 0 < len(data) <= 350000
    assert data[:4] == b"RIFF" and data[8:12] == b"WEBP"
    assert hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest() == sha
    assert name + "-soft.webp" in glass_css
    assert name + ".webp" in glass_css
for filename in ("index.html", "compact.html"):
    html = (root / filename).read_text()
    sidebar = html.split('<aside class="sidebar"', 1)[1].split("</aside>", 1)[0]
    assert 'data-umds-center' not in sidebar
    assert 'href="#notifications"' not in sidebar
    assert 'data-count-kind="attention"' not in sidebar
    assert html.count('class="umds-desktop-notifications"') == 1
    assert html.count('class="umds-mobile-notifications"') == 1
print("Static Glass and notification placement checks passed")

# Optical material: verify theoretical foreground contrast over extreme wallpaper pixels.
# This is a conservative tint/alpha calculation, not physical-device visual acceptance.
def glass_value(name):
    return float(re.search(r"--umds-glass-" + name + r":\s*([\d.]+)", tokens).group(1))
def mix_rgb(a, b, weight):
    return tuple(x * weight + y * (1 - weight) for x, y in zip(a, b))
def rgb(hex_color):
    return tuple(int(hex_color[i:i+2], 16) for i in (1, 3, 5))
def rgb_lum(value):
    v = [x/255 for x in value]
    return sum((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4)*w for x,w in zip(v,(.2126,.7152,.0722)))
for block in re.findall(r"(?:\:root|body\.dark)\s*\{([^{}]+)\}", tokens):
    colors = {k:rgb(v) for k,v in re.findall(r"--umds-color-([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;",block)}
    muted = mix_rgb(colors["muted"],colors["text"],glass_value("muted-ratio")/100)
    for extreme in ((0,0,0),(255,255,255)):
        wallpaper = mix_rgb(colors["canvas"],extreme,glass_value("wallpaper-wash")/100)
        rail = mix_rgb(colors["surface-subtle"],wallpaper,glass_value("rail-opacity"))
        card = mix_rgb(colors["surface"],wallpaper,glass_value("opacity"))
        kpi = mix_rgb(colors["surface-subtle"],card,glass_value("kpi-opacity"))
        for surface in (rail,card,kpi):
            for fg in (colors["text"],muted):
                a,b = sorted((rgb_lum(fg),rgb_lum(surface)))
                assert (b+.05)/(a+.05)>=4.5, (surface,fg)
assert "box-shadow:var(--umds-glass-rim)" in glass_css
assert "background-image:var(--glass-light)" in glass_css
print("Optical Glass material and theoretical contrast checks passed")

# All native Select specimens must use the shared component, including grid filters.
for name in ("index.html", "compact.html", "classic.html", "components/index.html"):
    html = (root / name).read_text()
    for tag in re.findall(r"<select\b[^>]*>", html):
        assert re.search(r'class="[^"]*\bumds-select\b[^"]*"', tag), (name,tag)
    assert "select.css?v=" in html
dashboard_html = (root / "index.html").read_text()
assert 'id="chart-sparkline"' not in dashboard_html
assert len(re.findall(r'class="chart-kpi"', dashboard_html)) == 4
assert ".umds-compact-footer" in glass_css
assert ".umds-notification-popup" in glass_css and "background-color:var(--glass-float)" in glass_css
print("Canonical Select, uniform dashboard KPI and notification Glass checks passed")

# Liquid is separate from the existing static Optical stylesheet.
liquid_css=(root/"components/liquid-motion.css").read_text()
assert "body[data-umds-appearance=liquid]" in liquid_css
assert "prefers-reduced-transparency:reduce" in liquid_css and "prefers-reduced-motion:reduce" in liquid_css
assert "grid-auto-flow:row" in liquid_css and "grid-auto-flow:dense" not in liquid_css
assert (root/"workspace.html").is_file()
assert "layout=unified" in (root/"workspace.html").read_text()
for p in ("index.html","compact.html","classic.html","components/index.html"):
    html=(root/p).read_text()
    assert html.index("glass.css?v=")<html.index("liquid-motion.css?v=")
print("Liquid and Motion source checks passed")

# Runtime resolves the exact canonical material values, never hardcodes an alternative tint.
assert liquid_css.count("--liquid-filter-role: navigation") == 3
assert liquid_css.count("--liquid-filter-role: overlay") == 1
assert "--umds-liquid-blur: 20px;" in tokens and "--umds-liquid-overlay-blur: 24px;" in tokens
assert "--umds-liquid-saturation: 150%;" in tokens
print("Liquid concrete filter role and token contract checks passed")

# Owner-approved unified nested material reuses the Optical tint, not new filters.
assert "--umds-glass-kpi-opacity: 0.32;" in tokens
assert "--liquid-child:color-mix(in srgb,var(--umds-color-surface) calc(var(--umds-glass-kpi-opacity) * 100%),transparent)" in liquid_css
assert "background-color:var(--liquid-child);background-image:var(--umds-liquid-highlight);box-shadow:var(--umds-glass-rim)" in liquid_css
assert "background-color:var(--liquid-child-kpi)" in liquid_css
print("Unified nested Glass material source checks passed")

# Nested material must not inherit the legacy background transition.
assert "[data-umds-layout=unified]" in liquid_css and "{transition-property:color}" in liquid_css
print("Unified nested material transition contract passed")
