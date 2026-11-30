from pathlib import Path
import re
import sys
core_only = '--core' in sys.argv
root = Path(__file__).resolve().parents[1]
tokens = (root / "tokens/tokens.css").read_text()
defined = set(re.findall(r"(--umds-[\w-]+)\s*:", tokens))
map_defined = set() if core_only else set(re.findall(r"(--umds-[\w-]+)\s*:", (root / "tokens/map-tokens.css").read_text()))
def is_map(p):
    rel = p.relative_to(root).as_posix()
    return rel.startswith("maps/") or rel in {"components/map.css", "tokens/map-tokens.css"}
for p in root.rglob("*.css"):
    if core_only and is_map(p):
        continue
    refs = set(re.findall(r"var\((--umds-[\w-]+)", p.read_text()))
    assert not refs - (defined | map_defined), (p, refs - (defined | map_defined))
for p in [root / "index.html", root / "components/index.html"] + ([] if core_only else [root / "maps/index.html"]):
    ids = re.findall(r'\bid="([^"]+)"', p.read_text())
    assert len(ids) == len(set(ids)), p
def luminance(h):
    vals = [int(h[i:i+2],16)/255 for i in (1,3,5)]
    vals = [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in vals]
    return sum(x*y for x,y in zip(vals,(.2126,.7152,.0722)))
for block in re.findall(r"(?:\:root|body\.dark)\s*\{([^{}]+)\}",tokens):
    colors = dict(re.findall(r"--umds-color-([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;",block))
    for a,b in [("primary","on-primary"),("destructive","on-destructive"),("info","info-bg"),("warning","warning-bg"),("success","success-bg"),("error","error-bg")]:
        x,y=sorted([luminance(colors[a]),luminance(colors[b])])
        assert (y+.05)/(x+.05)>=4.5,(a,b)
print("Foundation static checks passed")

legacy = (root / "tokens/legacy-vms.css").read_text()
aliases = dict(re.findall(r"(--vms-[\w-]+):\s*var\((--umds-[\w-]+)\)", legacy))
assert set(aliases.values()) == defined
assert all(old.replace("--vms-", "--umds-") == new for old,new in aliases.items())
for p in [root / "style.css", root / "tokens/tokens.css", * (root / "components").glob("*.css"), root / "index.html", root / "components/index.html"]:
    if core_only and is_map(p):
        continue
    assert not re.search(r"\bvms-|\bVMS\b", p.read_text()), p
print("Namespace and token alias checks passed")
