"""Offline-only Static Glass raster preparation. Requires Pillow (pip install Pillow).
Run from any directory. Original 1920x1080 WebP files remain untouched.
The browser never executes this script or any blur filter.
"""
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets" / "glass"
NAMES = ("midnight-depth-light", "midnight-depth-dark", "prism-glass-light", "prism-glass-dark")
for name in NAMES:
    source = ASSETS / f"{name}.webp"
    target = ASSETS / f"{name}-soft.webp"
    with Image.open(source) as image:
        if image.size != (1920, 1080):
            raise ValueError(f"{source}: expected 1920x1080, got {image.size}")
        soft = image.convert("RGB").filter(ImageFilter.GaussianBlur(16))
        soft = soft.resize((640, 360), Image.Resampling.LANCZOS)
        soft.save(target, "WEBP", quality=70, method=6)
    print(f"{target.name}: {target.stat().st_size} bytes")
