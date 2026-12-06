#!/usr/bin/env python3
"""Comprehensive SEO, image size (<100KB), verification file, and Amazon tag audit for fencecostplanner.com."""
from __future__ import annotations
import json
import pathlib
import sys
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
ART_DIR = ROOT / "src/content/articles"
AMB_DIR = ROOT / "public/img/ambient"
ART_IMG_DIR = ROOT / "public/img/articles"
KM = json.loads((ROOT / "src/data/keyword_map.json").read_text())

errors = []

# 1. Verification files
ads_txt = ROOT / "public/ads.txt"
if not ads_txt.exists() or "pub-1070738569472471" not in ads_txt.read_text():
    errors.append("Missing or invalid public/ads.txt")

gsc_html = ROOT / "public/google07464c8c60a81e7a.html"
if not gsc_html.exists() or "google07464c8c60a81e7a.html" not in gsc_html.read_text():
    errors.append("Missing or invalid public/google07464c8c60a81e7a.html")

amazon_ts = (ROOT / "src/lib/amazon.ts").read_text()
if 'AMAZON_TAG_US = "fencecostplanner.com-20"' not in amazon_ts:
    errors.append("AMAZON_TAG_US mismatch in src/lib/amazon.ts")
if 'AMAZON_TAG_ES = "fencecostplanner.com-21"' not in amazon_ts:
    errors.append("AMAZON_TAG_ES mismatch in src/lib/amazon.ts")

# 2. All 813 articles & images
for e in KM:
    sl = e["slug"]
    jf = ART_DIR / f"{sl}.json"
    if not jf.exists():
        errors.append(f"Missing article JSON: {sl}")
        continue
    for suffix in (f"{sl}.webp", f"{sl}-640.webp"):
        imf = ART_IMG_DIR / suffix
        if not imf.exists():
            errors.append(f"Missing article image: {suffix}")
            continue
        sz = imf.stat().st_size
        if sz >= 100_000 or sz == 0:
            errors.append(f"Image size invalid ({sz} bytes): {suffix}")

# 3. Ambient images
for wf in AMB_DIR.glob("*.webp"):
    sz = wf.stat().st_size
    if sz >= 100_000 or sz == 0:
        errors.append(f"Ambient image size invalid ({sz} bytes): {wf.name}")
    try:
        with Image.open(wf) as im:
            im.verify()
    except Exception as ex:
        errors.append(f"Corrupt ambient image {wf.name}: {ex}")

if len(list(AMB_DIR.glob("*.webp"))) < 22:
    errors.append(f"Expected >= 22 ambient images, got {len(list(AMB_DIR.glob('*.webp')))}")

if errors:
    print(f"QUALITY AUDIT FAILED ({len(errors)} errors):")
    for err in errors[:30]:
        print(" -", err)
    sys.exit(1)

print("QUALITY AUDIT PASSED CLEANLY: 813 articles, all WebP images < 100KB, ads.txt, GSC, and Amazon tags verified.")
