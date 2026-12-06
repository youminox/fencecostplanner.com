#!/usr/bin/env python3
"""Syncs all 813 authored articles into Supabase public.fencecostplanner_articles via fencecostplanner-chat."""
from __future__ import annotations
import json
import pathlib
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
ART_DIR = ROOT / "src/content/articles"
CATS = {c["slug"]: c["name"] for c in json.loads((ROOT / "src/data/categories.json").read_text())}
KM = json.loads((ROOT / "src/data/keyword_map.json").read_text())

ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/fencecostplanner-chat"
SYNC_KEY = "fcp-sync-2026"

rows = []
for e in KM:
    fp = ART_DIR / f"{e['slug']}.json"
    if not fp.exists():
        continue
    a = json.loads(fp.read_text())
    slug = a["slug"]
    cat = a["pillar"]
    rows.append({
        "slug": slug,
        "title": a["title"],
        "category": cat,
        "category_name": CATS.get(cat, cat),
        "path": a["path"],
        "excerpt": a.get("excerpt", ""),
        "quick_answer": a.get("quickAnswer", ""),
        "featured_image": f"https://fencecostplanner.com/img/articles/{slug}-640.webp",
        "read_time": f"{a.get('readingMinutes', 7)} min",
        "is_transactional": bool(a.get("isTransactional")),
        "search_text": f"{a.get('primaryKeyword', '')} {a.get('metaDescription', '')} {a.get('quickAnswer', '')}"[:900],
        "active": True,
    })

BATCH = 80
synced = 0
for i in range(0, len(rows), BATCH):
    chunk = rows[i : i + BATCH]
    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps({"action": "sync_articles", "articles": chunk}).encode(),
        headers={"Content-Type": "application/json", "x-sync-key": SYNC_KEY},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=45) as resp:
        res = json.loads(resp.read().decode())
    synced += int(res.get("synced", len(chunk)))
    print(f"Synced {synced}/{len(rows)}")

print(f"SYNC COMPLETE: {synced} articles in fencecostplanner_articles.")
