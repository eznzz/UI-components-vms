#!/usr/bin/env python3
"""Stage a disposable Inter A/B experiment; never edit the checked-out runtime."""
import argparse
import hashlib
import json
import re
import shutil
import unicodedata
from pathlib import Path

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def ranges(values):
    runs = []
    for cp in sorted(values):
        if runs and cp == runs[-1][1] + 1:
            runs[-1][1] = cp
        else:
            runs.append([cp, cp])
    return ",".join(f"U+{a:X}" if a == b else f"U+{a:X}-{b:X}" for a,b in runs)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--original", required=True, type=Path)
    parser.add_argument("--variant", required=True, type=Path)
    parser.add_argument("--fonts", required=True, type=Path)
    parser.add_argument("--revision", required=True)
    parser.add_argument("--manifest", required=True, type=Path)
    args = parser.parse_args()
    original, variant, generated = (x.resolve() for x in (args.original,args.variant,args.fonts))
    checkout = Path(__file__).resolve().parents[1]
    if original == variant or checkout in (original,variant) or checkout in original.parents or checkout in variant.parents:
        raise ValueError("Both trees must be separate temporary directories outside the checkout")
    if not re.fullmatch(r"[a-f0-9]{40}",args.revision):
        raise ValueError("Expected exact source SHA")
    report = json.loads((generated/"font-candidates.json").read_text())
    font = next(x for x in report["fonts"] if x["source"]=="assets/fonts/InterVariable.woff2")
    full = variant/"assets/fonts/InterVariable.woff2"
    subset = generated/font["candidate"]
    if sha(full)!=font["source_sha256"] or sha(original/"assets/fonts/InterVariable.woff2")!=font["source_sha256"] or sha(subset)!=font["candidate_sha256"]:
        raise ValueError("Font report does not match actual binaries")
    included = {int(x[2:],16) for x in font["coverage"]}
    excluded = {int(x[2:],16) for x in font["excluded_codepoints"]}
    if not included or not excluded or included & excluded or len(included|excluded)!=font["source_codepoints"]:
        raise ValueError("Invalid or overlapping Unicode coverage")
    name = "UMDS-Text-Candidate.woff2"
    activated = (full.parent/name).is_file()
    if activated:
        if sha(full.parent/name)!=font["candidate_sha256"]:
            raise ValueError("Committed Inter subset differs from generated candidate")
    else:
        shutil.copyfile(subset,full.parent/name)
    tokens = variant/"tokens/tokens.css"
    original_tokens = tokens.read_text()
    pattern = r"@font-face\s*\{\s*font-family:Inter;[^}]*InterVariable\.woff2[^}]*\}"
    matches = re.findall(pattern,original_tokens)
    if len(matches)!=1:
        raise ValueError("Canonical Inter face not found exactly once")
    face = matches[0]
    if activated:
        marker = "  unicode-range:" + ranges(excluded) + ";\n"
        if face.count(marker)!=1:
            raise ValueError("Committed Inter fallback range differs from generated coverage")
        face = face.replace(marker,"",1)
    # Keep the canonical CSS family alias and descriptors. Unicode ranges are
    # complementary; the original font is requested only for excluded glyphs.
    replacement = face[:-1] + "  unicode-range:" + ranges(excluded) + ";\n}\n"
    replacement += face.replace("InterVariable.woff2",name)[:-1] + "  unicode-range:" + ranges(included) + ";\n}"
    if activated:
        if original_tokens.count(replacement)!=1:
            raise ValueError("Committed Inter faces differ from generated complementary ranges")
        (original/"tokens/tokens.css").write_text(original_tokens.replace(replacement,face,1))
        (original/"assets/fonts"/name).unlink()
    else:
        tokens.write_text(original_tokens.replace(face,replacement,1))
    changed = ["tokens/tokens.css","assets/fonts/"+name]
    for path in ("index.html","compact.html","components/index.html"):
        entry = (original if activated else variant)/path
        source = entry.read_text()
        # Change only the preload, never preload the full fallback.
        pattern = r'(<link rel="preload" href="(?:\.\./)?assets/fonts/)InterVariable\.woff2(" as="font")'
        if activated:
            pattern = r'(<link rel="preload" href="(?:\.\./)?assets/fonts/)' + re.escape(name) + r'(" as="font")'
            result,n = re.subn(pattern,lambda m:m[1]+"InterVariable.woff2"+m[2],source)
        else:
            result,n = re.subn(pattern,lambda m:m[1]+name+m[2],source)
        if n!=1:
            raise ValueError("Expected exactly one Inter preload in "+path)
        entry.write_text(result)
        changed.append(path)
    if (variant/"index.html").read_bytes()!=(variant/"compact.html").read_bytes():
        raise ValueError("Dashboard/Compact mismatch")
    # Pick representative genuinely excluded visible glyphs; avoid controls,
    # combining-only characters and private-use code points.
    visible = [cp for cp in sorted(excluded) if unicodedata.category(chr(cp))[0] in "LNPS" and chr(cp).isprintable()]
    probes = []
    for cp in visible:
        if not probes or cp//256 != probes[-1]//256:
            probes.append(cp)
        if len(probes)==8:
            break
    if not probes:
        raise ValueError("No visible fallback probes")
    fixture = '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="tokens/tokens.css"><title>Inter parity fixture</title><div id="fixture"></div>'
    for root in (original,variant):
        (root/"font-probe.html").write_text(fixture)
        (root/".umds-revision").write_text(args.revision+"\n")
    manifest = {
        "scope":"same-revision Inter A/B; activated candidate unchanged except diagnostic files" if activated else "derived temporary asset variants from the same exact source revision; not a published revision",
        "activated_candidate":activated,
        "source_sha":args.revision,
        "original_font_sha256":font["source_sha256"],
        "subset_font_sha256":font["candidate_sha256"],
        "original_bytes":font["source_bytes"],"subset_bytes":font["candidate_bytes"],
        "included":len(included),"excluded":len(excluded),
        "fallback_probe_codepoints":[f"U+{cp:04X}" for cp in probes],
        "fallback_probe_text":"".join(map(chr,probes)),
        "original_tokens_sha256":sha(original/"tokens/tokens.css"),
        "variant_files":{path:sha(variant/path) for path in changed},
        "font_candidates_report_sha256":sha(generated/"font-candidates.json"),
    }
    args.manifest.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(manifest,ensure_ascii=False))

if __name__=="__main__":
    main()
