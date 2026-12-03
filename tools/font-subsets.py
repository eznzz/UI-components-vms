#!/usr/bin/env python3
"""Build non-published font subset candidates from licensed local originals.

This is an experiment, not the production asset pipeline. Preserve original
assets and record exact source and output hashes for subsequent visual QA.
Requires fonttools[woff]==4.55.3. Never edit runtime pages or publish output.
"""
import argparse
import hashlib
import json
import re
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
# Include the supported Latin/Cyrillic text repertoire, combining marks,
# typographic punctuation, currencies, arrows, mathematical/geometric symbols.
TEXT_RANGES = (
    (0x20, 0x024F), (0x0300, 0x036F), (0x0400, 0x052F),
    (0x1C80, 0x1C8F), (0x1D00, 0x1D7F), (0x1E00, 0x1EFF),
    (0x2000, 0x22FF), (0x25A0, 0x25FF), (0x2C60, 0x2C7F),
    (0x2DE0, 0x2DFF), (0xA640, 0xA69F), (0xA720, 0xA7FF),
    (0xAB30, 0xAB6F), (0xFE20, 0xFE2F),
)

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def axes(font):
    if "fvar" not in font:
        return []
    return [(a.axisTag, a.minValue, a.defaultValue, a.maxValue)
            for a in font["fvar"].axes]

def source_chars():
    paths = [ROOT / "index.html", ROOT / "compact.html", ROOT / "script.js"]
    paths += list((ROOT / "components").glob("*.html"))
    paths += list((ROOT / "components").glob("*.js"))
    paths += list((ROOT / "components").glob("*.css"))
    return {ord(ch) for p in paths for ch in p.read_text(encoding="utf-8")}

def rename(font, family, ps_name):
    # Subsets are modified fonts, not upstream font distributions. Preserve
    # copyright/license records and axis/style information, but change family
    # and PostScript names, including typographic/WWS names where present.
    table = font["name"]
    mapping = {1: family, 3: ps_name + "-subset", 4: family,
               6: ps_name, 16: family, 21: family}
    for record in list(table.names):
        if record.nameID in mapping:
            table.setName(mapping[record.nameID], record.nameID,
                          record.platformID, record.platEncID, record.langID)
        elif record.nameID == 25:
            table.setName(ps_name, 25, record.platformID,
                          record.platEncID, record.langID)

def make_subset(src, dst, wanted, family, ps_name):
    original = TTFont(src, recalcTimestamp=False)
    cmap = original.getBestCmap()
    missing = wanted - set(cmap)
    if missing:
        raise ValueError(f"{src.name}: requested absent glyphs: {sorted(missing)}")
    if not wanted:
        raise ValueError(f"{src.name}: empty subset")
    widths = {cp: original["hmtx"].metrics[cmap[cp]] for cp in wanted}
    original_axes = axes(original)
    options = subset.Options()
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.name_legacy = True
    options.name_languages = ["*"]
    options.recalc_timestamp = False
    options.hinting = True
    candidate = TTFont(src, recalcTimestamp=False)
    cutter = subset.Subsetter(options=options)
    cutter.populate(unicodes=wanted)
    cutter.subset(candidate)
    rename(candidate, family, ps_name)
    candidate.flavor = "woff2"
    candidate.save(dst)
    result = TTFont(dst, recalcTimestamp=False)
    actual = result.getBestCmap()
    if not wanted <= set(actual):
        raise ValueError(f"{dst.name}: subset lost required Unicode code points")
    if axes(result) != original_axes:
        raise ValueError(f"{dst.name}: variable axes changed")
    for cp, metric in widths.items():
        if result["hmtx"].metrics[actual[cp]] != metric:
            raise ValueError(f"{dst.name}: advance or side bearing changed for U+{cp:04X}")
    if dst.stat().st_size >= src.stat().st_size:
        raise ValueError(f"{dst.name}: subset is not smaller than original")
    coverage = sorted(actual)
    return {
        "source": str(src.relative_to(ROOT)), "candidate": dst.name,
        "source_sha256": digest(src), "candidate_sha256": digest(dst),
        "source_bytes": src.stat().st_size, "candidate_bytes": dst.stat().st_size,
        "source_codepoints": len(cmap), "candidate_codepoints": len(actual),
        "required_codepoints": len(wanted), "axes": original_axes,
        "coverage": [f"U+{cp:04X}" for cp in coverage],
        "excluded_codepoints": [f"U+{cp:04X}" for cp in sorted(set(cmap)-set(actual))],
        "hmtx_metrics_preserved": True,
    }

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    out = args.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    inter = ROOT / "assets/fonts/InterVariable.woff2"
    icons = ROOT / "assets/icons/fa-solid-900.woff2"
    css = (ROOT / "assets/icons/fontawesome-6.5.2.css").read_text()
    glyphs = {int(x, 16) for x in re.findall(r'\.fa-[a-z0-9-]+:before\{content:"\\([0-9a-fA-F]+)"\}', css)}
    if not glyphs:
        raise ValueError("No icon glyph mappings found")
    cmap = TTFont(inter).getBestCmap()
    text = {cp for cp in cmap if any(a <= cp <= b for a,b in TEXT_RANGES)}
    text |= source_chars() & set(cmap)
    for cp in map(ord, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюя"):
        if cp not in text:
            raise ValueError(f"Missing canonical Latin/Cyrillic U+{cp:04X}")
    # The rasterizer uses Latin glyphs to derive auto-hinting metrics. Keeping
    # only PUA mappings changes U+F00D at 24/44px despite equal outlines/hmtx.
    # Retain the original Latin-1 cmap support; demo CSS still exposes 47 icons.
    icon_cmap = TTFont(icons).getBestCmap()
    icon_support = {cp for cp in icon_cmap if 0x20 <= cp <= 0xFF}
    reports = [
        make_subset(inter, out / "UMDS-Text-Candidate.woff2", text,
                    "UMDS Text Candidate", "UMDSTextCandidate"),
        make_subset(icons, out / "UMDS-Icons-Candidate.woff2", glyphs | icon_support,
                    "UMDS Icons Candidate", "UMDSIconsCandidate"),
    ]
    reports[1]["demo_codepoints"] = len(glyphs)
    reports[1]["rasterizer_support_codepoints"] = len(icon_support - glyphs)
    # Include redistribution terms for the experimental binaries.
    (out / "OFL-Inter.txt").write_bytes((ROOT/"assets/fonts/OFL-Inter.txt").read_bytes())
    (out / "LICENSE-Font-Awesome.txt").write_bytes((ROOT/"assets/icons/LICENSE-Font-Awesome.txt").read_bytes())
    report = {"scope": "experimental assets only; no runtime substitution or visual acceptance",
              "fonttools": "4.55.3", "fonts": reports}
    (out / "font-candidates.json").write_text(json.dumps(report, indent=2)+"\n")
    for r in reports:
        print(f'{r["source"]}: {r["source_bytes"]} -> {r["candidate_bytes"]} bytes; '
              f'{r["candidate_codepoints"]}/{r["source_codepoints"]} codepoints; '
              'glyph metrics and variable axes verified')
    print("Use explicit unicode-range with original Inter fallback before any production change.")

if __name__ == "__main__":
    main()
