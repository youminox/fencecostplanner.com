#!/usr/bin/env python3
"""Builds public/search-index.json from all authored articles and calculators."""
from __future__ import annotations
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
ART_DIR = ROOT / "src/content/articles"
CATS = {c["slug"]: c["name"] for c in json.loads((ROOT / "src/data/categories.json").read_text())}
KM = json.loads((ROOT / "src/data/keyword_map.json").read_text())

items = [
    {"t": "Installed vs. DIY Fence Cost Calculator", "p": "/fence-cost-calculator/", "c": "Interactive Calculator", "tr": False},
    {"t": "Fence Post, Concrete Bag & Material Takeoff Calculator", "p": "/fence-material-and-post-calculator/", "c": "Interactive Calculator", "tr": False},
    {"t": "20-Year Wood vs. Vinyl Fence Lifespan & Break-Even Calculator", "p": "/wood-vs-vinyl-fence-lifespan-calculator/", "c": "Interactive Calculator", "tr": False},
]

for e in KM:
    fp = ART_DIR / f"{e['slug']}.json"
    if not fp.exists():
        continue
    a = json.loads(fp.read_text())
    items.append({
        "t": a.get("title", e["targetTitle"]),
        "p": a.get("path", e["path"]),
        "c": CATS.get(e["pillar"], e["pillar"]),
        "tr": bool(e.get("isTransactional")),
    })

out = ROOT / "public/search-index.json"
out.write_text(json.dumps(items, separators=(",", ":")) + "\n")
print(f"Wrote {len(items)} entries to {out} ({out.stat().st_size / 1024:.1f} KB)")
