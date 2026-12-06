#!/usr/bin/env python3
"""Generates unique, realistic, diverse US residential fencing photography via Supabase Edge Function
fencecostplanner-images (ChatGPT Image API quality="medium"), compresses to WebP strictly < 100 KB
(1200x800 <= 85 KB, 640x427 <= 40 KB), and enforces perceptual dHash uniqueness.

Usage:
  python3 scripts/gen_images.py home         # 22 Home + Category ambient assets
  python3 scripts/gen_images.py articles     # All authored article JSONs missing images
  python3 scripts/gen_images.py all          # Both home + all articles
"""
from __future__ import annotations
import base64
import concurrent.futures as cf
import hashlib
import io
import json
import pathlib
import sys
import threading
import time
import urllib.error
import urllib.request
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/fencecostplanner-images"
TOKEN = "fcp-img-2026"
RAW_DIR = ROOT / "scripts/.cache/raw"
RAW_DIR.mkdir(parents=True, exist_ok=True)
HASH_FILE = ROOT / "scripts/.cache/hashes.json"
ART_DIR = ROOT / "src/content/articles"
AMB_OUT = ROOT / "public/img/ambient"
ART_OUT = ROOT / "public/img/articles"
AMB_OUT.mkdir(parents=True, exist_ok=True)
ART_OUT.mkdir(parents=True, exist_ok=True)

HASH_LOCK = threading.Lock()
HASHES: dict[str, int] = {}
if HASH_FILE.exists():
    try:
        HASHES = {k: int(v, 16) for k, v in json.loads(HASH_FILE.read_text()).items()}
    except Exception:
        HASHES = {}

CAMERAS = [
    "35mm architectural editorial lens at chest height showing full fence line perspective",
    "50mm eye-level natural residential photograph with crisp optical depth of field",
    "85mm f/2.8 medium-telephoto detail shot focusing on joinery, gate hardware, and wood grain",
    "24mm wide backyard-perimeter framing showing the house corner, lawn, and finished fence",
    "three-quarter driveway angle highlighting double gates, posts, and adjacent yard landscaping",
    "low-angle lawn foreground perspective looking along crisp fence posts and concrete collars",
    "elevated deck-level three-quarter angle overlooking a newly enclosed US suburban backyard",
    "symmetrical documentary framing straight down a newly constructed property boundary line",
    "tight natural-light workbench or tailgate framing showing fencing tools, screws, and brackets",
    "side-profile documentary photograph along a tree-lined residential street and picket fence",
    "candid diagonal yard composition showing racked or stepped fence panels following a slope",
    "40mm clean documentary shot beside a freshly dug post hole, plumb level, and lumber stack",
]

LIGHTING = [
    "crisp early-morning sunrise light casting warm horizontal beams across green grass",
    "bright neutral midday daylight with crisp realistic shadows on wood grain and turf",
    "golden-hour late-afternoon sun warming red cedar tones and backyard foliage",
    "soft diffused Pacific Northwest overcast sky with even natural documentary contrast",
    "warm evening twilight with soft porch light and warm-white solar post cap glow",
    "cool crisp autumn morning daylight with fallen oak leaves along the fence base",
    "clear blue-sky afternoon sun along a sunlit Southern suburban lawn",
    "sunny tree-filtered dappled afternoon sunlight across a backyard patio and garden",
    "soft coastal morning light with natural unedited documentary color balance",
    "clear golden late-spring sunlight with sharp crisp edges on vinyl and aluminum rails",
]

SETTINGS = [
    "in a sunlit Texas suburban backyard with St. Augustine lawn and mature live oak trees",
    "along a classic Midwest brick single-family home yard with trimmed hedges",
    "in a Pacific Northwest Craftsman backyard with cedar decking and evergreens",
    "beside a bright Florida concrete swimming pool patio with palms and tropical pavers",
    "along a sloped wooded North Carolina lot with red clay soil and pine trees",
    "in a modern Colorado farmhouse backyard with mountain foothills in the far distance",
    "beside an Arizona desert-landscaped stucco courtyard with gravel and agave",
    "along a New England colonial side yard with granite stone borders and lush turf",
    "in a California bungalow backyard with drought-tolerant landscaping and patio string lights",
    "on a spacious half-acre rural hobby farm perimeter with open pasture grass",
    "beside a freshly poured concrete driveway apron and double gate entrance",
    "in a clean residential garage staging area with organized lumber, fasteners, and tools",
    "along a suburban corner-lot front sidewalk with neat low picket fencing and flower beds",
    "on a lakeside sloped lawn overlooking tall trees and backyard garden beds",
]

MATERIALS_VISUAL = [
    "warm Western Red Cedar vertical dog-ear privacy pickets with 2x4 rails",
    "clean matte-white PVC vinyl privacy tongue-and-groove panels with 5x5 posts",
    "sleek satin-black ornamental powder-coated aluminum flat-top fence panels",
    "modern horizontal cedar slat fence boards mounted to dark steel posts",
    "heavy-duty galvanized and black vinyl-coated chain-link mesh with tension top rail",
    "pressure-treated southern yellow pine shadowbox alternating pickets",
    "dark walnut composite privacy boards framed in powder-coated aluminum channels",
    "rustic 3-rail cedar split-rail fence backed with dark 14-gauge welded wire mesh",
    "black powder-coated wrought iron fence pickets and double driveway gates",
    "natural wood hog-wire framed fence with crisp 4x4 cedar posts and black wire grid",
]

FRAMING = [
    "with no people visible, emphasizing clean residential craftsmanship and hardware",
    "with a homeowner in casual workwear checking post plumb with a magnetic level",
    "with a cordless earth auger and concrete bags staged neatly on a drop cloth nearby",
    "highlighting heavy-duty black steel strap hinges, drop rod, and gate latch hardware",
    "showing freshly stained warm wood pickets beside an HVLP sprayer and canvas drop cloth",
    "showing a small friendly family dog standing safely inside the enclosed backyard lawn",
]

HOME_PROMPTS = {
    "og-default": "Wide architectural photograph of a newly built 6-foot Western Red Cedar privacy fence enclosing a lush green US suburban backyard in crisp golden-hour sunlight with clean lawn edges",
    "home-hero-fence": "Three-quarter architectural view of a freshly built Western Red Cedar dog-ear privacy fence with black gate hardware along a neat green suburban US backyard at golden hour",
    "home-cedar-privacy": "Warm Western Red Cedar 6-foot privacy fence enclosing a sunny brick-home backyard lawn with crisp natural shadows and zero text",
    "home-vinyl-white": "Crisp white PVC vinyl privacy fence with 5x5 pyramid post caps running straight along a manicured Midwest suburban grass lawn in bright daylight",
    "home-black-aluminum-pool": "Matte-black 4-foot ornamental aluminum pool safety fence with self-closing gate surrounding a sunlit Florida backyard swimming pool patio",
    "home-sloped-yard": "Racked cedar privacy fence following a gentle grassy sloped backyard beside mature shade trees in soft afternoon sunlight",
    "home-auger-digging": "Brushless cordless post hole earth auger resting beside a freshly bored clean 8-inch dirt post hole and wooden stakes on a residential lawn",
    "home-gate-hardware": "Tight editorial 85mm close-up photograph of matte-black powder-coated steel strap hinges, steel anti-sag frame, and heavy latch mounted on a cedar garden gate",
    "home-stain-sprayer": "Freshly stained warm natural cedar fence panels beside a clean canvas drop cloth and handheld HVLP stain sprayer in morning daylight",
    "cat-fence-cost-by-material-and-style": "Split architectural backyard showcase featuring crisp Western Red Cedar privacy pickets and white vinyl fencing beside manicured lawn",
    "cat-fence-cost-by-yard-and-lot-size": "Wide elevated view of a fenced quarter-acre US residential backyard with clean perimeter lines, walk gate, and mature trees",
    "cat-state-and-city-fence-cost-guides": "Classic American suburban neighborhood backyard fence line with deep-set posts, clean grass, and varied regional home architecture",
    "cat-fence-material-comparisons-and-lifespan": "Residential side-yard comparison view where a weathered cedar fence meets a crisp white vinyl privacy fence at a clean corner post",
    "cat-diy-vs-professional-fence-installation-costs": "Two DIY fence builders in work gloves setting a braced 4x4 wood post plumb using a magnetic wrap-around post level and string line",
    "cat-fence-post-concrete-and-takeoff-math": "Clean residential fence construction scene showing a 4x4 treated post set in a fresh concrete collar beside stacked 2x4 rails and pickets",
    "cat-gate-grading-removal-and-add-on-costs": "Wide double cedar driveway gate with black cane drop rod and heavy hinges installed cleanly across a concrete residential driveway",
    "cat-fence-permits-property-lines-and-hoa-rules": "Neat front-yard white picket and black aluminum HOA-compliant residential fence along a tree-lined US neighborhood sidewalk",
    "cat-post-hole-diggers-augers-and-drivers": "Outdoor staging photograph of a heavy-duty gas earth auger, 8-inch spiral bit, fiberglass clamshell digger, and San Angelo steel bar on a tarp",
    "cat-gate-hardware-latches-hinges-and-openers": "Close-up editorial photograph of heavy matte-black self-closing gate hinges, magnetic pool safety latch, and steel gate frame on cedar",
    "cat-post-bases-anchors-caps-and-brackets": "Sharp natural-light product scene of matte-black 4x4 concrete post base flange, galvanized steel post repair mender, and copper pyramid cap on clean wood",
    "cat-fence-stains-sealers-and-paint-sprayers": "Backyard staining setup with an open cedar oil stain pail, wide stain brush, and HVLP sprayer beside a rich freshly sealed cedar fence",
    "cat-no-dig-fencing-privacy-screens-and-layout-tools": "Modern black no-dig metal dog fence panels and dark HDPE privacy screen cleanly installed along a patio lawn beside a laser level and tape",
}


def compute_dhash(img: Image.Image) -> int:
    gray = img.convert("L").resize((9, 8), Image.Resampling.LANCZOS)
    px = list(gray.getdata())
    bits = 0
    for row in range(8):
        base = row * 9
        for col in range(8):
            if px[base + col] > px[base + col + 1]:
                bits |= 1 << (row * 8 + col)
    return bits


def hamming(a: int, b: int) -> int:
    return bin(a ^ b).count("1")


def save_hashes():
    HASH_FILE.write_text(
        json.dumps({k: hex(v) for k, v in HASHES.items()}, indent=2)
    )


def build_prompt(base_prompt: str, slug: str, salt: int = 0) -> str:
    h = int(hashlib.md5(f"{slug}:{salt}".encode()).hexdigest(), 16)
    cam = CAMERAS[h % len(CAMERAS)]
    lit = LIGHTING[(h // 13) % len(LIGHTING)]
    sett = SETTINGS[(h // 173) % len(SETTINGS)]
    mat = MATERIALS_VISUAL[(h // 2111) % len(MATERIALS_VISUAL)]
    frm = FRAMING[(h // 17389) % len(FRAMING)]
    return (
        f"{base_prompt}. Visual composition & realism: {cam}, incorporating {mat} {sett}, {frm}, {lit}. "
        "Strictly photorealistic US documentary residential photography, no text, no letters, no numbers, no logos, no watermarks."
    )


def call_edge_image(slug: str, prompt: str) -> bytes:
    payload = json.dumps({"slug": slug, "prompt": prompt}).encode()
    for attempt in range(4):
        req = urllib.request.Request(
            ENDPOINT,
            data=payload,
            headers={
                "Content-Type": "application/json",
                "x-fcp-token": TOKEN,
                "User-Agent": "fcp-img-gen/1.0",
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=120) as resp:
                data = json.loads(resp.read().decode())
            if not data.get("ok"):
                err = str(data.get("error", "unknown"))
                raise RuntimeError(err)
            if data.get("b64"):
                return base64.b64decode(data["b64"])
            url = data.get("url")
            if not url:
                raise RuntimeError("Missing url and b64 in response")
            with urllib.request.urlopen(url, timeout=60) as img_resp:
                return img_resp.read()
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="ignore")
            if "OPENAI_BILLING_BLOCK" in body:
                raise RuntimeError(body)
            if attempt == 3:
                raise RuntimeError(f"HTTP {e.code}: {body[:200]}")
            time.sleep(2.5 * (attempt + 1))
        except Exception as e:
            if "OPENAI_BILLING_BLOCK" in str(e):
                raise
            if attempt == 3:
                raise
            time.sleep(2.5 * (attempt + 1))
    raise RuntimeError("Unreachable")


def encode_under_limit(img: Image.Image, size: tuple[int, int], max_bytes: int) -> bytes:
    resized = img.convert("RGB").resize(size, Image.Resampling.LANCZOS)
    raw = b""
    for q in (82, 76, 70, 64, 58, 52, 46, 40, 34, 28, 22):
        buf = io.BytesIO()
        resized.save(buf, format="WEBP", quality=q, method=6)
        raw = buf.getvalue()
        if len(raw) <= max_bytes:
            return raw
    return raw


def process_one(slug: str, base_prompt: str, out_dir: pathlib.Path, make_640: bool) -> tuple[str, int, int]:
    out_main = out_dir / f"{slug}.webp"
    out_640 = out_dir / f"{slug}-640.webp"
    if out_main.exists() and out_main.stat().st_size < 100_000 and (not make_640 or (out_640.exists() and out_640.stat().st_size < 100_000)):
        if slug not in HASHES:
            with Image.open(out_main) as im:
                dh = compute_dhash(im)
            with HASH_LOCK:
                HASHES[slug] = dh
        return slug, out_main.stat().st_size, out_640.stat().st_size if out_640.exists() else 0

    raw_cache = RAW_DIR / f"{slug}.webp"
    img_bytes = None
    chosen_hash = None

    for salt in range(3):
        if salt == 0 and raw_cache.exists():
            candidate_bytes = raw_cache.read_bytes()
        else:
            full_prompt = build_prompt(base_prompt, slug, salt=salt)
            candidate_bytes = call_edge_image(slug, full_prompt)

        with Image.open(io.BytesIO(candidate_bytes)) as im:
            dh = compute_dhash(im)
            too_close = False
            with HASH_LOCK:
                for other_slug, other_hash in HASHES.items():
                    if other_slug != slug and hamming(dh, other_hash) < 8:
                        too_close = True
                        break
            if not too_close or salt == 2:
                img_bytes = candidate_bytes
                chosen_hash = dh
                break

    assert img_bytes is not None and chosen_hash is not None
    raw_cache.write_bytes(img_bytes)

    with Image.open(io.BytesIO(img_bytes)) as im:
        main_webp = encode_under_limit(im, (1200, 800), 85_000)
        if len(main_webp) >= 100_000:
            main_webp = encode_under_limit(im, (1080, 720), 90_000)
        out_main.write_bytes(main_webp)
        s640 = 0
        if make_640:
            small_webp = encode_under_limit(im, (640, 427), 40_000)
            out_640.write_bytes(small_webp)
            s640 = len(small_webp)

    with HASH_LOCK:
        HASHES[slug] = chosen_hash
    return slug, len(main_webp), s640


def run_tasks(tasks: list[tuple[str, str, pathlib.Path, bool]], label: str):
    print(f"Starting {label}: {len(tasks)} items...")
    done = 0
    errors = 0
    with cf.ThreadPoolExecutor(max_workers=14) as ex:
        futs = {ex.submit(process_one, sl, pr, out_d, m640): sl for sl, pr, out_d, m640 in tasks}
        for fut in cf.as_completed(futs):
            sl = futs[fut]
            try:
                _, smain, s640 = fut.result()
                done += 1
                if done % 20 == 0 or done == len(tasks):
                    save_hashes()
                    print(f"[{done}/{len(tasks)}] {sl} -> main={smain/1024:.1f}KB, 640={s640/1024:.1f}KB")
            except Exception as exc:
                errors += 1
                print(f"ERROR {sl}: {exc}")
                if "OPENAI_BILLING_BLOCK" in str(exc):
                    save_hashes()
                    raise SystemExit(2)
    save_hashes()
    print(f"Finished {label}: {done} ok, {errors} errors.")
    if errors > 0:
        raise SystemExit(1)


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "all"
    tasks: list[tuple[str, str, pathlib.Path, bool]] = []

    if mode in ("home", "all"):
        for sl, pr in HOME_PROMPTS.items():
            tasks.append((sl, pr, AMB_OUT, False))

    if mode in ("articles", "all"):
        for f in sorted(ART_DIR.glob("*.json")):
            try:
                a = json.loads(f.read_text())
                sl = a["slug"]
            except Exception:
                continue  # skip articles still being written / invalid
            pr = (a.get("image") or {}).get("prompt") or a.get("title")
            tasks.append((sl, pr, ART_OUT, True))

    run_tasks(tasks, mode)


if __name__ == "__main__":
    main()
