#!/usr/bin/env python3
"""Builds src/data/keyword_map.json with exactly 813 entries:
- 13 Category Pillar Hubs
- 500 Informational SEO Articles (Silos 1-8)
- 300 Exclusive Transactional Amazon Pages (Silos 9-13)
Zero cannibalization, unique slugs/keywords/titles, and pre-mapped Amazon product IDs."""
from __future__ import annotations
import json
import pathlib
from collections import defaultdict

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "src/data"

CATEGORIES = json.loads((DATA / "categories.json").read_text())
MATERIALS = json.loads((DATA / "fence-materials.json").read_text())
REGIONS = json.loads((DATA / "regional-rates.json").read_text())
PRODUCTS = json.loads((DATA / "amazon-products.json").read_text())

PRODS_BY_CAT = defaultdict(list)
for p in PRODUCTS:
    PRODS_BY_CAT[p["category"]].append(p["id"])


def pick_prods(cat_slug: str, seed: int, count: int, preferred: list[str] | None = None) -> list[str]:
    out = []
    if preferred:
        for pid in preferred:
            if pid not in out:
                out.append(pid)
    pool = PRODS_BY_CAT.get(cat_slug) or [p["id"] for p in PRODUCTS]
    for i in range(len(pool)):
        cand = pool[(seed + i) % len(pool)]
        if cand not in out:
            out.append(cand)
        if len(out) >= count:
            break
    all_ids = [p["id"] for p in PRODUCTS]
    for i in range(len(all_ids)):
        if len(out) >= count:
            break
        cand = all_ids[(seed + i) % len(all_ids)]
        if cand not in out:
            out.append(cand)
    return out[:count]


ENTRIES = []
SEEN_SLUGS = set()
SEEN_TITLES = set()
SEEN_KWS = set()


def add_entry(
    *,
    slug: str,
    pillar: str,
    is_pillar: bool,
    is_transactional: bool,
    primary_keyword: str,
    target_title: str,
    intent: str,
    angle_brief: str,
    suggested_product_ids: list[str],
    material_slug: str | None = None,
    region_slug: str | None = None,
):
    assert slug not in SEEN_SLUGS, f"Duplicate slug: {slug}"
    assert primary_keyword.lower() not in SEEN_KWS, f"Duplicate kw: {primary_keyword}"
    assert target_title.lower() not in SEEN_TITLES, f"Duplicate title: {target_title}"
    SEEN_SLUGS.add(slug)
    SEEN_KWS.add(primary_keyword.lower())
    SEEN_TITLES.add(target_title.lower())
    path = f"/{pillar}/" if is_pillar else f"/{pillar}/{slug}/"
    ENTRIES.append({
        "slug": slug,
        "pillar": pillar,
        "path": path,
        "isPillar": is_pillar,
        "isTransactional": is_transactional,
        "primaryKeyword": primary_keyword,
        "targetTitle": target_title,
        "intent": intent,
        "angleBrief": angle_brief,
        "materialSlug": material_slug,
        "regionSlug": region_slug,
        "suggestedProductIds": suggested_product_ids,
        "relatedPaths": [],
    })


# 13 PILLAR HUBS
for idx, cat in enumerate(CATEGORIES):
    is_trans = cat["group"] == "transactional"
    add_entry(
        slug=cat["slug"],
        pillar=cat["slug"],
        is_pillar=True,
        is_transactional=is_trans,
        primary_keyword=f"{cat['name'].lower()} guide",
        target_title=f"{cat['name']}: Complete US Pricing, Math & Planning Hub",
        intent="transactional-hub" if is_trans else "informational-hub",
        angle_brief=cat["description"],
        suggested_product_ids=pick_prods(
            cat["slug"] if is_trans else "post-hole-diggers-augers-and-drivers",
            idx * 3,
            4 if is_trans else 3,
        ),
    )


# ==============================================================================
# SILO 1: fence-cost-by-material-and-style (70 articles)
# ==============================================================================
s1_specs = []
# 21 core material 6ft/standard installed vs DIY guides
for m in MATERIALS:
    s1_specs.append((
        f"{m['slug']}-fence-cost-per-linear-foot",
        f"{m['slug'].replace('-', ' ')} cost per linear foot",
        f"{m['name']} Fence Cost Per Linear Foot: Installed vs. DIY Breakdown",
        "material-lf-cost",
        f"Exact $/LF material, contractor labor, concrete, and gate pricing for {m['name']} at 4ft, 6ft, and 8ft heights.",
        m["slug"],
        m["bestAmazonCategory"],
    ))
# 21 height-specific 4ft / 6ft / 8ft guides across top materials
height_variants = [
    ("4ft-white-vinyl-picket-fence-cost", "4ft white vinyl picket fence cost", "4-Foot White Vinyl Picket Fence Cost: Front Yard Installed & DIY Pricing", "vinyl-picket"),
    ("8ft-western-red-cedar-privacy-fence-cost", "8ft cedar privacy fence cost", "8-Foot Western Red Cedar Privacy Fence Cost: Extra Post Depth & Wind Math", "western-red-cedar-privacy"),
    ("4ft-pressure-treated-pine-fence-cost", "4ft pressure treated pine fence cost", "4-Foot Pressure-Treated Pine Fence Cost: Dog & Backyard Boundary Pricing", "pressure-treated-pine-privacy"),
    ("8ft-board-on-board-cedar-fence-cost", "8ft board on board fence cost", "8-Foot Board-on-Board Cedar Fence Cost: Extra Pickets, 6x6 Posts & Labor", "board-on-board-wood"),
    ("5ft-black-aluminum-pool-fence-cost", "5ft black aluminum pool fence cost", "5-Foot Black Aluminum Fence Cost: Pool Code Compliance & Self-Closing Gates", "black-aluminum-ornamental"),
    ("4ft-black-aluminum-fence-cost", "4ft black aluminum fence cost", "4-Foot Black Aluminum Ornamental Fence Cost Per Foot & HOA Specs", "black-aluminum-ornamental"),
    ("6ft-black-aluminum-privacy-rack-cost", "6ft aluminum fence cost per foot", "6-Foot Ornamental Aluminum Fence Cost: Security Grade vs. Residential", "black-aluminum-ornamental"),
    ("4ft-galvanized-chain-link-fence-cost", "4ft chain link fence cost per foot", "4-Foot Galvanized Chain-Link Fence Cost: Budget Dog Yard Breakdown", "galvanized-chain-link"),
    ("6ft-galvanized-chain-link-fence-cost", "6ft chain link fence cost installed", "6-Foot Galvanized Chain-Link Fence Cost: Commercial vs. Residential Gauge", "galvanized-chain-link"),
    ("4ft-black-vinyl-chain-link-fence-cost", "4ft black chain link fence cost", "4-Foot Black Vinyl-Coated Chain-Link Fence Cost for HOA Subdivisions", "black-vinyl-coated-chain-link"),
    ("8ft-black-chain-link-tennis-dog-fence-cost", "8ft black chain link fence cost", "8-Foot Black Vinyl-Coated Chain-Link Fence Cost for Sports & Large Dogs", "black-vinyl-coated-chain-link"),
    ("8ft-white-vinyl-privacy-fence-cost", "8ft vinyl privacy fence cost", "8-Foot White Vinyl Privacy Fence Cost: Aluminum Rail Reinforcements & Labor", "white-vinyl-privacy"),
    ("6ft-cap-and-trim-cedar-fence-cost", "cap and trim cedar fence cost", "Cap-and-Trim Cedar Privacy Fence Cost: Top Cap, Fascia & Rot-Board Pricing", "western-red-cedar-privacy"),
    ("6ft-dog-ear-pine-stockade-fence-cost", "stockade pine fence panel cost", "6-Foot Dog-Ear Pine Stockade Fence Cost: Pre-Built Panels vs. Stick-Built", "pressure-treated-pine-privacy"),
    ("4ft-cedar-split-rail-2-rail-cost", "2 rail split rail fence cost", "2-Rail Cedar Split-Rail Fence Cost Per Foot With & Without Welded Wire", "split-rail-cedar-pine"),
    ("3-rail-cedar-split-rail-with-wire-cost", "3 rail split rail fence with wire cost", "3-Rail Split-Rail Fence With Black Welded Wire Cost for Dogs & Acreage", "split-rail-cedar-pine"),
    ("6ft-horizontal-cedar-steel-post-cost", "horizontal cedar fence with steel posts cost", "Horizontal Cedar Fence With Steel Posts Cost: Modern Frame & Slats Math", "horizontal-modern-slat"),
    ("6ft-treated-pine-shadowbox-fence-cost", "pressure treated shadowbox fence cost", "6-Foot Treated Pine Shadowbox Fence Cost: Semi-Private Wind Flow Pricing", "shadowbox-wood"),
    ("6ft-redwood-con-heart-privacy-fence-cost", "con heart redwood fence cost", "Con-Heart vs. Con-Common Redwood Fence Cost Per Linear Foot", "redwood-privacy"),
    ("4ft-wrought-iron-front-yard-fence-cost", "4ft wrought iron fence cost", "4-Foot Wrought Iron & Welded Steel Fence Cost for Front Yards & Courtyards", "wrought-iron-ornamental"),
    ("6ft-wrought-iron-security-fence-cost", "6ft wrought iron fence cost", "6-Foot Wrought Iron Security Fence Cost: Picket Thickness & Weld Labor", "wrought-iron-ornamental"),
]
for sl, kw, tt, mslug in height_variants:
    s1_specs.append((sl, kw, tt, "material-height-cost", f"Installed and DIY cost analysis for {kw}.", mslug, "post-bases-anchors-caps-and-brackets"))

# 28 specialty styles & materials to hit exact 70
specialty_s1 = [
    ("ipe-hardwood-privacy-fence-cost", "ipe hardwood fence cost", "Ipe Brazilian Hardwood Fence Cost Per Foot: 40-Year Lifespan & Drilling Labor", "horizontal-modern-slat"),
    ("bamboo-privacy-fence-cost-per-foot", "bamboo privacy fence cost", "Rolled & Solid-Pole Bamboo Privacy Fence Cost: Lifespan vs. Cedar", "western-red-cedar-privacy"),
    ("corrugated-metal-and-cedar-fence-cost", "corrugated metal fence cost", "Corrugated Steel & Cedar-Framed Modern Fence Cost Per Linear Foot", "horizontal-modern-slat"),
    ("corten-weathering-steel-fence-cost", "corten steel fence cost", "Corten Weathering Steel Privacy Fence Cost: Fabrication & Footing Specs", "wrought-iron-ornamental"),
    ("concrete-block-cmu-wall-fence-cost", "cinder block fence wall cost", "CMU Concrete Block Fence Wall Cost Per Foot vs. Molded Composite", "molded-polyethylene-stone-simtek"),
    ("precast-concrete-privacy-fence-cost", "precast concrete fence cost", "Precast Concrete Privacy Fence Cost: Crane Delivery & Panel Pricing", "molded-polyethylene-stone-simtek"),
    ("stucco-over-masonry-privacy-wall-cost", "stucco privacy fence wall cost", "Stucco Privacy Fence Wall Cost Per Linear Foot in Southwest US Markets", "molded-polyethylene-stone-simtek"),
    ("decorative-laser-cut-metal-fence-cost", "laser cut metal privacy fence cost", "Laser-Cut Architectural Metal Privacy Screen Fence Cost Per Panel & Foot", "wrought-iron-ornamental"),
    ("louvered-metal-privacy-fence-cost", "louvered aluminum privacy fence cost", "Louvered Aluminum Slat Privacy Fence Cost: Wind-Vented Modern Pricing", "black-aluminum-ornamental"),
    ("frosted-glass-pool-fence-cost-per-foot", "frameless glass pool fence cost", "Frameless & Spigot Glass Pool Fence Cost Per Foot: Tempered Safety Specs", "removable-mesh-pool-safety"),
    ("cable-railing-yard-fence-cost", "stainless steel cable fence cost", "Stainless Cable & Wood-Post Yard Fence Cost for Scenic View Lots", "hog-wire-wood-frame"),
    ("living-privet-hedge-vs-fence-cost", "privacy hedge vs wood fence cost", "Living Arborvitae & Privet Hedge Installation Cost vs. Privacy Fencing", "western-red-cedar-privacy"),
    ("electric-dog-fence-invisible-wire-cost", "underground invisible dog fence cost", "Underground Electric Dog Fence Cost vs. Physical 4-Ft Backyard Fencing", "woven-wire-farm-deer-fence"),
    ("barbed-wire-4-strand-ranch-fence-cost", "barbed wire fence cost per foot", "4-Strand & 5-Strand Barbed Wire Ranch Fence Cost Per Foot & Mile", "woven-wire-farm-deer-fence"),
    ("high-tensile-smooth-wire-horse-fence-cost", "high tensile horse fence cost", "High-Tensile Smooth Wire & Electric Horse Fence Cost Per Linear Foot", "woven-wire-farm-deer-fence"),
    ("3-rail-wood-horse-board-fence-cost", "3 board horse fence cost", "3-Board & 4-Board Painted Oak/Pine Horse Fence Cost Per Foot", "split-rail-cedar-pine"),
    ("flex-rail-coated-wire-horse-fence-cost", "centaur flex fence cost", "Polymer Flex-Rail Horse Fence Cost: Safety & Post Spacing Breakdown", "vinyl-three-rail-ranch"),
    ("8ft-poly-deer-exclusion-fence-cost", "8ft deer fence cost installed", "8-Foot Poly & Steel Mesh Deer Exclusion Fence Cost for Gardens & Orchards", "woven-wire-farm-deer-fence"),
    ("acoustic-soundproof-fence-barrier-cost", "soundproof acoustic fence cost", "Acoustic Noise-Reducing Yard Fence Cost: Mass-Loaded Vinyl & SimTek Math", "molded-polyethylene-stone-simtek"),
    ("louvered-cedar-lattice-top-fence-cost", "cedar fence with lattice topper cost", "Cedar Privacy Fence With Lattice Topper Cost: Decorative Height & Trim", "western-red-cedar-privacy"),
    ("scalloped-and-arched-picket-fence-cost", "scalloped wood picket fence cost", "Scalloped & Arched Cedar Picket Fence Cost: Custom Milling vs. Standard", "western-red-cedar-privacy"),
    ("vinyl-lattice-privacy-fence-cost", "vinyl privacy fence with lattice top cost", "Vinyl Privacy Fence With Lattice Top Cost: Wind Rating & Reinforcement", "white-vinyl-privacy"),
    ("black-vinyl-privacy-fence-cost", "black vinyl privacy fence cost", "Black & Charcoal Vinyl Privacy Fence Cost: UV Heat Expansion Specs", "tan-woodgrain-vinyl"),
    ("steel-post-cedar-hybrid-fence-cost", "cedar fence with steel posts cost", "Cedar Fence With Galvanized Steel Posts Cost: Lifetime Value Analysis", "western-red-cedar-privacy"),
    ("chain-link-barbed-top-commercial-cost", "commercial chain link security fence cost", "Commercial 6-Gauge Chain-Link Fence With 3-Strand Barbed Top Cost", "galvanized-chain-link"),
    ("gabion-stone-basket-fence-wall-cost", "gabion rock wall fence cost", "Gabion Stone Cage Fence Wall Cost Per Linear Foot: Rock Fill & Wire Specs", "molded-polyethylene-stone-simtek"),
    ("temporary-construction-panel-fence-cost", "temporary chain link fence cost", "Temporary Freestanding Panel Fence Rental vs. Purchase Cost Breakdown", "galvanized-chain-link"),
    ("no-dig-permanent-vinyl-fence-cost", "no dig vinyl fence cost per foot", "Pipe-Driven No-Dig Vinyl Fence Cost: Pipe Anchors vs. Concrete Footings", "white-vinyl-privacy"),
]
for sl, kw, tt, mslug in specialty_s1:
    s1_specs.append((sl, kw, tt, "specialty-style-cost", f"Real-world material and labor cost analysis for {kw}.", mslug, "no-dig-fencing-privacy-screens-and-layout-tools"))

assert len(s1_specs) == 70, len(s1_specs)
for i, (sl, kw, tt, intent, brief, mslug, amz_cat) in enumerate(s1_specs):
    add_entry(
        slug=sl,
        pillar="fence-cost-by-material-and-style",
        is_pillar=False,
        is_transactional=False,
        primary_keyword=kw,
        target_title=tt,
        intent=intent,
        angle_brief=brief,
        material_slug=mslug,
        suggested_product_ids=pick_prods(amz_cat, i * 2, 3),
    )

# ==============================================================================
# SILO 2: fence-cost-by-yard-and-lot-size (65 articles)
# ==============================================================================
s2_specs = []
# 16 core linear-foot budgets
lf_sizes = [50, 75, 100, 120, 140, 150, 160, 175, 180, 200, 225, 250, 300, 400, 500, 1000]
for lf in lf_sizes:
    s2_specs.append((
        f"{lf}-linear-foot-fence-cost",
        f"{lf} foot fence cost",
        f"{lf}-Foot Fence Cost: Pine, Cedar, Vinyl, Aluminum & Chain-Link Totals",
        "lf-budget",
        f"Complete installed vs. DIY cost matrix for {lf} linear feet across major fence materials and gate setups.",
        None,
    ))

# 24 material x linear foot crosses
lf_mat_crosses = [
    (100, "wood-privacy", "100-foot wood privacy fence cost", "100-Foot Wood Privacy Fence Cost: Cedar vs. Pine Material & Labor", "western-red-cedar-privacy"),
    (150, "wood-privacy", "150-foot wood privacy fence cost", "150-Foot Wood Privacy Fence Cost: Posts, Concrete Bags & Gate Math", "western-red-cedar-privacy"),
    (200, "wood-privacy", "200-foot wood privacy fence cost", "200-Foot Wood Privacy Fence Cost: Full Installed & DIY Breakdown", "western-red-cedar-privacy"),
    (250, "wood-privacy", "250-foot wood privacy fence cost", "250-Foot Wood Privacy Fence Cost: Bulk Lumber & Labor Estimate", "pressure-treated-pine-privacy"),
    (300, "wood-privacy", "300-foot wood privacy fence cost", "300-Foot Wood Privacy Fence Cost: Suburb Lot Budget & Staining Total", "western-red-cedar-privacy"),
    (100, "vinyl-privacy", "100-foot vinyl fence cost", "100-Foot White Vinyl Fence Cost: Panels, Posts & Concrete Breakdown", "white-vinyl-privacy"),
    (150, "vinyl-privacy", "150-foot vinyl fence cost", "150-Foot Vinyl Privacy Fence Cost: Installed Quote vs. DIY Kit", "white-vinyl-privacy"),
    (200, "vinyl-privacy", "200-foot vinyl fence cost", "200-Foot Vinyl Privacy Fence Cost: Material Takeoff & Gate Upgrades", "white-vinyl-privacy"),
    (250, "vinyl-privacy", "250-foot vinyl fence cost", "250-Foot Vinyl Privacy Fence Cost: Contractor vs. Self-Install Savings", "white-vinyl-privacy"),
    (300, "vinyl-privacy", "300-foot vinyl fence cost", "300-Foot Vinyl Privacy Fence Cost: 1/3-Acre Yard Estimate", "white-vinyl-privacy"),
    (100, "chain-link", "100-foot chain link fence cost", "100-Foot Chain-Link Fence Cost: 4ft vs. 6ft Galvanized & Black Vinyl", "galvanized-chain-link"),
    (150, "chain-link", "150-foot chain link fence cost", "150-Foot Chain-Link Fence Cost: Dog Run & Backyard Installed Totals", "galvanized-chain-link"),
    (200, "chain-link", "200-foot chain link fence cost", "200-Foot Chain-Link Fence Cost: Posts, Tension Wire & Gate Budget", "black-vinyl-coated-chain-link"),
    (300, "chain-link", "300-foot chain link fence cost", "300-Foot Chain-Link Fence Cost: Budget Perimeter & Privacy Screen Math", "galvanized-chain-link"),
    (500, "chain-link", "500-foot chain link fence cost", "500-Foot Chain-Link Fence Cost: Half-Acre & Commercial Estimate", "galvanized-chain-link"),
    (100, "aluminum", "100-foot aluminum fence cost", "100-Foot Black Aluminum Fence Cost: 4ft Pool & Yard Pricing", "black-aluminum-ornamental"),
    (150, "aluminum", "150-foot aluminum fence cost", "150-Foot Black Aluminum Fence Cost: Ornamental Racking & Gate Math", "black-aluminum-ornamental"),
    (200, "aluminum", "200-foot aluminum fence cost", "200-Foot Aluminum Ornamental Fence Cost: Installed vs. DIY Panels", "black-aluminum-ornamental"),
    (300, "aluminum", "300-foot aluminum fence cost", "300-Foot Black Aluminum Fence Cost for Larger HOA Backyards", "black-aluminum-ornamental"),
    (200, "board-on-board", "200-foot board on board cedar fence cost", "200-Foot Board-on-Board Cedar Fence Cost: Overlap Lumber Takeoff", "board-on-board-wood"),
    (200, "horizontal-cedar", "200-foot horizontal cedar fence cost", "200-Foot Horizontal Cedar Fence Cost: 6-Ft Post Spacing & Steel Frame", "horizontal-modern-slat"),
    (150, "composite", "150-foot composite fence cost", "150-Foot Composite Privacy Fence Cost: Upfront Budget & 30-Yr Value", "composite-privacy-trex-style"),
    (500, "split-rail", "500-foot split rail fence cost", "500-Foot Wood Split-Rail Fence Cost With Welded Wire for Pets", "split-rail-cedar-pine"),
    (1000, "farm-wire", "1000-foot farm wire fence cost", "1,000-Foot Woven-Wire & T-Post Fence Cost: Acreage Material Breakdown", "woven-wire-farm-deer-fence"),
]
for lf, mat_tag, kw, tt, mslug in lf_mat_crosses:
    s2_specs.append((f"{lf}-foot-{mat_tag}-fence-cost", kw, tt, "lf-material-budget", f"Linear-foot budget and takeoff for {kw}.", mslug))

# 25 lot size & yard configuration guides -> total 16 + 24 + 25 = 65
lot_specs = [
    ("cost-to-fence-one-eighth-acre-lot", "cost to fence 1/8 acre lot", "Cost to Fence a 1/8-Acre Suburban Lot (140–180 Linear Feet)", None),
    ("cost-to-fence-quarter-acre-lot", "cost to fence 1/4 acre lot", "Cost to Fence a 1/4-Acre Yard: Backyard-Only vs. Full Perimeter LF", None),
    ("cost-to-fence-third-acre-lot", "cost to fence 1/3 acre lot", "Cost to Fence a 1/3-Acre Lot: Typical Linear Footage & Material Tiers", None),
    ("cost-to-fence-half-acre-lot", "cost to fence 1/2 acre lot", "Cost to Fence a 1/2-Acre Property (350–500 LF): Privacy vs. Open Rail", None),
    ("cost-to-fence-three-quarter-acre-lot", "cost to fence 3/4 acre lot", "Cost to Fence a 3/4-Acre Lot: Hybrid Privacy Front & Wire Rear Strategy", None),
    ("cost-to-fence-one-acre-property", "cost to fence 1 acre", "Cost to Fence 1 Acre: Privacy, Split-Rail, Chain-Link & Farm Wire Totals", None),
    ("cost-to-fence-two-acre-property", "cost to fence 2 acres", "Cost to Fence 2 Acres: Perimeter Linear Footage & Gate Planning", None),
    ("cost-to-fence-five-acre-property", "cost to fence 5 acres", "Cost to Fence 5 Acres: Woven Wire, Board Fence & Solar Gate Budgets", None),
    ("cost-to-fence-ten-acre-property", "cost to fence 10 acres", "Cost to Fence 10 Acres: Miles of Wire, Corner Bracing & Labor Math", None),
    ("quarter-acre-vinyl-fence-cost", "cost to vinyl fence 1/4 acre", "Cost to Vinyl Fence a 1/4-Acre Yard: Backyard Return Math", "white-vinyl-privacy"),
    ("quarter-acre-wood-privacy-fence-cost", "cost to wood fence 1/4 acre", "Cost to Wood Privacy Fence a 1/4-Acre Yard (Cedar vs. Pine)", "western-red-cedar-privacy"),
    ("half-acre-chain-link-fence-cost", "cost to chain link fence 1/2 acre", "Cost to Chain-Link Fence a 1/2-Acre Yard With Double Gates", "galvanized-chain-link"),
    ("half-acre-vinyl-privacy-fence-cost", "cost to vinyl fence 1/2 acre", "Cost to Vinyl Privacy Fence 1/2 Acre: Full vs. Backyard Only", "white-vinyl-privacy"),
    ("one-acre-dog-fence-cost-guide", "cost to fence 1 acre for dogs", "Cost to Fence 1 Acre for Dogs: Black Chain-Link vs. Split-Rail & Wire", "black-vinyl-coated-chain-link"),
    ("one-acre-wood-privacy-fence-cost", "cost to wood fence 1 acre", "Cost to Wood Fence 1 Acre: Why Most Owners Split Privacy & Open Wire", "pressure-treated-pine-privacy"),
    ("townhouse-patio-fence-replacement-cost", "townhouse patio fence replacement cost", "Townhouse Patio Fence Cost (30–60 LF): Shared Walls & Tight Access", None),
    ("corner-lot-fence-cost-and-setbacks", "corner lot fence cost", "Corner Lot Fence Cost: Extra Street-Side Returns, Visibility Triangles & Codes", None),
    ("backyard-only-vs-full-perimeter-fence-cost", "backyard only fence cost", "Backyard-Only vs. Full-Perimeter Fence Cost: How House Returns Save 35%", None),
    ("front-yard-picket-fence-cost-guide", "front yard picket fence cost", "Front Yard Picket Fence Cost (60–120 LF): Wood vs. Vinyl 3ft–4ft Budgets", "vinyl-picket"),
    ("small-dog-run-enclosure-fence-cost", "dog run fence cost", "Side-Yard Dog Run Fence Cost (40–80 LF): Concrete Pad & No-Dig Options", None),
    ("pool-perimeter-safety-fence-cost", "swimming pool fence cost", "Swimming Pool Safety Fence Cost (100–200 LF): Aluminum vs. Removable Mesh", "removable-mesh-pool-safety"),
    ("pie-shaped-cul-de-sac-lot-fence-cost", "cul de sac lot fence cost", "Pie-Shaped Cul-de-Sac Lot Fence Cost: Calculating Wide Rear Perimeters", None),
    ("one-side-shared-neighbor-fence-cost", "cost to replace one side of fence", "Cost to Replace One Side of a Backyard Fence (50–100 LF) With Neighbor", None),
    ("three-sided-yard-fence-tie-in-cost", "cost to fence 3 sides of yard", "Three-Sided Yard Fence Cost: Tying Safely Into Existing Neighbor Fences", None),
    ("square-vs-rectangular-lot-fence-linear-feet", "how many linear feet to fence a yard", "How Lot Shape Changes Fence Linear Footage: Square vs. Deep Lots", None),
]
for sl, kw, tt, mslug in lot_specs:
    s2_specs.append((sl, kw, tt, "lot-size-budget", f"Lot-specific linear footage and budget modeling for {kw}.", mslug))

assert len(s2_specs) == 65, len(s2_specs)
for i, (sl, kw, tt, intent, brief, mslug) in enumerate(s2_specs):
    add_entry(
        slug=sl,
        pillar="fence-cost-by-yard-and-lot-size",
        is_pillar=False,
        is_transactional=False,
        primary_keyword=kw,
        target_title=tt,
        intent=intent,
        angle_brief=brief,
        material_slug=mslug,
        suggested_product_ids=pick_prods("no-dig-fencing-privacy-screens-and-layout-tools" if i % 2 == 0 else "post-hole-diggers-augers-and-drivers", i * 3, 3),
    )

# ==============================================================================
# SILO 3: state-and-city-fence-cost-guides (65 articles — 1 per region)
# ==============================================================================
assert len(REGIONS) == 65
for i, reg in enumerate(REGIONS):
    rname = reg["name"]
    rslug = reg["slug"]
    add_entry(
        slug=f"fence-installation-cost-in-{rslug}",
        pillar="state-and-city-fence-cost-guides",
        is_pillar=False,
        is_transactional=False,
        primary_keyword=f"fence cost in {rname.lower()}",
        target_title=f"Fence Installation Cost in {rname}: Labor, Frost Line & Permit Guide",
        intent="regional-cost",
        angle_brief=f"Local {rname} labor multiplier ({reg['laborMultiplier']}x), {reg['requiredPostHoleDepthInches']}-inch footing depth, soil profile ({reg['soilProfile']}), and local wind/HOA rules.",
        region_slug=rslug,
        suggested_product_ids=pick_prods(
            "post-hole-diggers-augers-and-drivers" if reg["frostLineDepthInches"] >= 30 else "fence-stains-sealers-and-paint-sprayers",
            i * 2,
            3,
        ),
    )

# ==============================================================================
# SILO 4: fence-material-comparisons-and-lifespan (65 articles)
# ==============================================================================
# Alphabetically canonicalize A vs B comparisons to guarantee zero duplicates
comp_pairs = [
    ("cedar", "pressure-treated-pine", "Cedar vs. Pressure-Treated Pine Fence: 20-Year Cost, Warp & Rot Math", "western-red-cedar-privacy"),
    ("cedar", "redwood", "Cedar vs. Redwood Fence Cost: West Coast Lumber Price & Tannin Resistance", "redwood-privacy"),
    ("cedar", "white-vinyl", "Cedar vs. White Vinyl Privacy Fence: 20-Year Break-Even & Maintenance", "white-vinyl-privacy"),
    ("pressure-treated-pine", "vinyl", "Pressure-Treated Pine vs. Vinyl Fence: Upfront Savings vs. 15-Yr Staining", "white-vinyl-privacy"),
    ("aluminum", "wrought-iron", "Aluminum vs. Wrought Iron Fence Cost: Rust, Strength & Gate Weight Math", "black-aluminum-ornamental"),
    ("aluminum", "black-chain-link", "Black Aluminum vs. Black Vinyl Chain-Link Fence: Curb Appeal & HOA Math", "black-aluminum-ornamental"),
    ("aluminum", "wood-privacy", "Black Aluminum vs. Wood Privacy Fence: Resale Value & Lifespan Comparison", "black-aluminum-ornamental"),
    ("composite", "vinyl", "Composite (Trex Style) vs. Vinyl Privacy Fence: 30-Year Wind & Heat TCO", "composite-privacy-trex-style"),
    ("composite", "western-red-cedar", "Composite vs. Western Red Cedar Fence: Break-Even Year & Fade Reality", "composite-privacy-trex-style"),
    ("board-on-board", "stockade-dog-ear", "Board-on-Board vs. Standard Dog-Ear Fence: Privacy Gaps & Extra Cost", "board-on-board-wood"),
    ("board-on-board", "shadowbox", "Board-on-Board vs. Shadowbox Fence: Wind Flow, Privacy & Lumber Count", "shadowbox-wood"),
    ("horizontal-cedar", "vertical-cedar", "Horizontal vs. Vertical Cedar Fence: Post Spacing, Sag Risk & Price", "horizontal-modern-slat"),
    ("galvanized-chain-link", "vinyl-coated-chain-link", "Galvanized vs. Black Vinyl-Coated Chain-Link Cost & Lifespan", "black-vinyl-coated-chain-link"),
    ("chain-link", "wood-privacy", "Chain-Link vs. Wood Privacy Fence: 15-Year Cost Per Foot Comparison", "galvanized-chain-link"),
    ("chain-link-slats", "privacy-windscreen", "Chain-Link Privacy Slats vs. HDPE Windscreen Mesh: Cost & Wind Load", "chain-link-with-privacy-slats"),
    ("hog-wire", "split-rail", "Hog-Wire Framed Fence vs. Split-Rail With Wire: Cost & Dog Safety", "hog-wire-wood-frame"),
    ("aluminum-pool-fence", "removable-mesh-pool-fence", "Permanent Aluminum vs. Removable Mesh Pool Fence Cost & IRC Safety", "removable-mesh-pool-safety"),
    ("simtek-molded-stone", "vinyl-privacy", "SimTek Molded Stone Fence vs. Standard Vinyl: Noise Block & Price", "molded-polyethylene-stone-simtek"),
    ("cmu-block-wall", "simtek-composite", "CMU Concrete Block Wall vs. SimTek Molded Fence: Footing & Cost Math", "molded-polyethylene-stone-simtek"),
    ("steel-posts", "wood-4x4-posts", "Galvanized Steel Posts vs. 4x4 Wood Posts for Cedar Fences: 25-Yr Math", "western-red-cedar-privacy"),
    ("4x4-posts", "6x6-posts", "4x4 vs. 6x6 Wood Fence Posts: Cost Difference, Concrete & Gate Strength", "board-on-board-wood"),
    ("concrete-footing", "expanding-post-foam", "Concrete Bags vs. Expanding Post Foam: Cost Per Hole & Uplift Strength", None),
    ("dry-pour-concrete", "wet-mix-concrete", "Dry-Pour vs. Wet-Mix Concrete for Fence Posts: Strength & Failure Risk", None),
    ("6ft-post-spacing", "8ft-post-spacing", "6-Foot vs. 8-Foot Fence Post Spacing: Extra Posts vs. Sag Prevention", None),
    ("pre-built-panels", "stick-built-pickets", "Pre-Built Home Center Panels vs. Stick-Built Fence: Cost & Durability", None),
    ("nails", "coated-fence-screws", "Ring-Shank Nails vs. Coated Exterior Screws: Cost & Picket Pull-Out", None),
    ("stainless-fasteners", "galvanized-fasteners", "304 Stainless vs. Hot-Dipped Galvanized Fasteners for Cedar Tannins", None),
    ("semi-transparent-stain", "solid-color-stain", "Semi-Transparent Oil vs. Solid Acrylic Fence Stain: 10-Yr Recoat Cost", None),
    ("oil-based-stain", "water-based-stain", "Oil-Based vs. Water-Based Wood Fence Stain: Penetration & Peel Risk", None),
    ("2-rail-vinyl", "3-rail-wood-ranch", "2-Rail vs. 3-Rail Split/Ranch Fence: Cost Per Foot & Pet Mesh Add-On", "vinyl-three-rail-ranch"),
    ("northern-white-cedar", "western-red-cedar", "Northern White Cedar vs. Western Red Cedar Fence Cost & Grain Specs", "western-red-cedar-privacy"),
    ("cedar-pickets", "cypress-pickets", "Western Red Cedar vs. Cypress Fence Pickets: Regional Cost & Rot Life", "western-red-cedar-privacy"),
    ("douglas-fir-rails", "treated-pine-rails", "Douglas Fir vs. Pressure-Treated Pine Rails: Span Sag & Cost Math", "pressure-treated-pine-privacy"),
    ("9-gauge-chain-link", "11-gauge-chain-link", "9-Gauge vs. 11.5-Gauge Chain-Link Mesh: Dog Bite & Commercial Cost", "galvanized-chain-link"),
    ("hollow-vinyl", "aluminum-reinforced-vinyl", "Hollow Vinyl Rails vs. Aluminum-Reinforced Vinyl Fence: Sag & Wind Cost", "white-vinyl-privacy"),
    ("picket-thickness-5-8", "picket-thickness-7-8", "5/8-Inch vs. 7/8-Inch Thick Cedar Pickets: Warping Rate & Price Delta", "western-red-cedar-privacy"),
    ("no-dig-pipe-anchors", "concrete-dug-posts", "Driven Steel Pipe Anchors vs. Concrete Post Holes: Frost & Cost Math", None),
    ("racked-panels", "stepped-panels", "Racked vs. Stepped Fence Installation on Slopes: Gaps & Labor Cost", None),
    ("swing-driveway-gate", "sliding-cantilever-gate", "Double Swing vs. Cantilever Sliding Driveway Gate: Hardware & Slope Cost", None),
    ("electric-swing-opener", "solar-swing-opener", "120V AC vs. Solar Automatic Gate Opener: Trenching Savings & Battery Life", None),
]
s4_specs = []
for a, b, tt, mslug in comp_pairs:
    s4_specs.append((f"{a}-vs-{b}-fence", f"{a.replace('-', ' ')} vs {b.replace('-', ' ')} fence", tt, "head-to-head-comparison", f"Side-by-side financial, lifespan, and engineering comparison of {a} vs {b}.", mslug))

lifespan_topics_s4 = [
    ("how-long-does-pressure-treated-pine-fence-last", "how long does a pressure treated pine fence last", "How Long Does a Pressure-Treated Pine Fence Last? Ground-Contact & Stain Math", "pressure-treated-pine-privacy"),
    ("how-long-does-western-red-cedar-fence-last", "how long does a cedar fence last", "How Long Does a Western Red Cedar Fence Last With & Without Sealing?", "western-red-cedar-privacy"),
    ("how-long-does-white-vinyl-fence-last", "how long does a vinyl fence last", "How Long Does a White Vinyl Privacy Fence Last in Extreme Cold vs. UV?", "white-vinyl-privacy"),
    ("how-long-does-aluminum-fence-last", "how long does an aluminum fence last", "How Long Does a Powder-Coated Aluminum Fence Last Near Saltwater?", "black-aluminum-ornamental"),
    ("how-long-does-chain-link-fence-last", "how long does a chain link fence last", "How Long Does a Galvanized vs. Vinyl-Coated Chain-Link Fence Last?", "galvanized-chain-link"),
    ("how-long-does-composite-fence-last", "how long does a composite fence last", "How Long Does a Composite Fence Last? Fade, Thermal Expansion & Warranty", "composite-privacy-trex-style"),
    ("20-year-cost-of-wood-vs-vinyl-fence", "wood vs vinyl fence 20 year cost", "20-Year Total Cost of Wood vs. Vinyl Fencing: Exact Break-Even Analysis", "white-vinyl-privacy"),
    ("when-does-vinyl-fence-pay-for-itself", "vinyl fence break even year vs wood", "When Does a Vinyl Fence Pay for Itself Over Cedar or Treated Pine?", "white-vinyl-privacy"),
    ("why-wood-fence-posts-rot-at-ground-line", "why do wood fence posts rot at ground level", "Why Wood Fence Posts Rot at Grade and How Concrete Crowns Prevent It", "pressure-treated-pine-privacy"),
    ("uc4a-vs-uc4b-ground-contact-treated-posts", "uc4a vs uc4b pressure treated posts", "UC4A vs. UC4B Ground-Contact Treated Fence Posts: Why Lumber Stamps Matter", "pressure-treated-pine-privacy"),
    ("best-fence-materials-for-high-wind-zones", "wind resistant fence materials mph", "High-Wind Fence Engineering: Wind Load Ratings From 70 MPH to 130 MPH", "shadowbox-wood"),
    ("best-fence-materials-for-coastal-salt-air", "coastal salt air fence lifespan", "Coastal Salt-Air Fence Lifespan: Aluminum, Vinyl, Stainless & Redwood Math", "black-aluminum-ornamental"),
    ("desert-uv-and-heat-impact-on-vinyl-fences", "does desert sun crack vinyl fences", "How Desert UV & 115°F Heat Affect Vinyl, Composite, and Iron Fences", "wrought-iron-ornamental"),
    ("freeze-thaw-frost-heave-fence-damage", "frost heave fence post damage", "How Freeze-Thaw Cycles Heave Shallow Fence Posts—And Footing Fixes", None),
    ("how-to-tell-if-fence-needs-repair-or-replacement", "repair vs replace old fence cost", "Repair vs. Full Replacement: The 35% Structural Rule for Aging Fences", None),
    ("cost-to-replace-one-rotted-fence-post", "cost to replace a broken fence post", "Cost to Replace One Rotted Fence Post: DIY Steel Mender vs. Full Dig-Out", None),
    ("how-often-to-stain-cedar-fence-cost-impact", "how often to stain a wood fence", "How Often to Stain a Wood Fence: 3-Year Cycle Cost & Lifespan Extension", "western-red-cedar-privacy"),
    ("wait-time-before-staining-pressure-treated-pine", "when to stain new pressure treated fence", "How Long to Wait Before Staining Pressure-Treated Pine (Moisture Test Math)", "pressure-treated-pine-privacy"),
    ("vinyl-fence-yellowing-chalking-and-brittleness", "does white vinyl fence turn yellow", "Does White Vinyl Fence Yellow? TiO2 UV Inhibitors & Virgin vs. Recycled PVC", "white-vinyl-privacy"),
    ("kiln-dried-after-treatment-kdat-lumber-fence", "kdat lumber fence cost worth it", "KDAT (Kiln-Dried After Treatment) Fence Lumber: Extra Cost vs. Zero Shrink", "pressure-treated-pine-privacy"),
    ("western-red-cedar-grades-select-tight-knot", "cedar fence picket grades explained", "Cedar Picket Grades Explained: Clear Vertical Grain vs. Select Tight Knot", "western-red-cedar-privacy"),
    ("termite-resistance-cedar-pine-vinyl-metal", "termite proof fence materials", "Termite & Carpenter Ant Risk by Fence Material: Chemical & Physical Math", "western-red-cedar-privacy"),
    ("fire-resistant-fence-materials-wui-zones", "fire resistant fence materials wildfire", "Wildfire-Resistant Fence Materials (WUI Zones): Steel, Masonry & Concrete", "wrought-iron-ornamental"),
    ("dogs-chewing-and-scratching-fence-durability", "most durable fence for large dogs", "Scratch, Jump & Dig Durability: Fence Material Stress Test for Large Dogs", "black-vinyl-coated-chain-link"),
    ("privacy-fence-resale-roi-home-appraisal", "does a fence increase home value roi", "Does a New Fence Add Home Value? Cost-vs-Value ROI by Neighborhood Tier", None),
]
for sl, kw, tt, mslug in lifespan_topics_s4:
    s4_specs.append((sl, kw, tt, "lifespan-economics", f"Long-term durability, climate stress, and 20-year financial modeling for {kw}.", mslug))

assert len(s4_specs) == 65, len(s4_specs)
for i, (sl, kw, tt, intent, brief, mslug) in enumerate(s4_specs):
    add_entry(
        slug=sl,
        pillar="fence-material-comparisons-and-lifespan",
        is_pillar=False,
        is_transactional=False,
        primary_keyword=kw,
        target_title=tt,
        intent=intent,
        angle_brief=brief,
        material_slug=mslug,
        suggested_product_ids=pick_prods("post-bases-anchors-caps-and-brackets" if i % 2 == 0 else "fence-stains-sealers-and-paint-sprayers", i * 2, 3),
    )

# ==============================================================================
# SILO 5: diy-vs-professional-fence-installation-costs (60 articles)
# ==============================================================================
s5_topics = [
    ("diy-vs-pro-fence-installation-savings-math", "diy vs professional fence cost", "DIY vs. Professional Fence Installation: True Savings After Tools & Concrete"),
    ("how-much-do-fence-contractors-charge-per-foot", "fence labor cost per linear foot", "How Much Do Fence Contractors Charge for Labor Per Linear Foot?"),
    ("how-much-do-fence-installers-charge-per-post", "fence post installation labor cost", "Fence Post Installation Labor Cost Per Hole: Digging, Setting & Concrete"),
    ("minimum-job-charge-for-small-fence-projects", "fence contractor minimum charge", "Fence Contractor Minimum Job Charges: Why Short 30-LF Runs Cost More Per Foot"),
    ("rent-vs-buy-post-hole-auger-for-diy-fence", "rent vs buy post hole digger cost", "Renting a Two-Man Auger vs. Buying a Cordless or Gas Digger: Break-Even"),
    ("weekend-timeline-to-diy-200-foot-fence", "how long does it take to diy a 200 ft fence", "Weekend Timeline to DIY a 200-Foot Fence: Hole Digging, Curing & Pickets"),
    ("hidden-costs-of-diy-fence-installation", "hidden costs of diy fence building", "7 Hidden Costs of DIY Fence Building (Utility Relocates, Bits, Dump Fees)"),
    ("easiest-fence-types-for-first-time-diyers", "easiest fence to install yourself", "Easiest Fence Types to Install Solo: Vinyl Kits, Hog-Wire & Pre-Built Panels"),
    ("hardest-fence-types-to-diy-without-crew", "hardest fence types to diy", "Hardest Fences to DIY: Tensioned Chain-Link, Welded Iron & Steep Racking"),
    ("how-to-compare-three-fence-contractor-quotes", "how to read fence contractor quote", "How to Compare 3 Fence Contractor Quotes Line by Line Without Overpaying"),
    ("red-flags-in-cheap-fence-contractor-bids", "cheap fence contractor red flags", "8 Red Flags in Lowball Fence Quotes (Shallow Posts, Green Lumber, Thin Gauge)"),
    ("best-month-of-year-to-install-a-fence", "cheapest time of year to install a fence", "Cheapest Month to Install a Fence: Winter Discounts vs. Spring Surge Pricing"),
    ("how-lumber-futures-and-tariffs-move-fence-prices", "cedar lumber fence price trends", "Why Cedar, Pine & Steel Fence Material Quotes Fluctuate Every Quarter"),
    ("big-box-store-fence-install-vs-local-pro", "home depot lowes fence install vs local contractor", "Big-Box Store Fence Installation vs. Independent Local Contractors: Price & Quality"),
    ("buying-lumber-from-fence-supply-house-vs-retail", "fence supply house vs big box lumber", "Wholesale Fence Supply Yard vs. Home Center Lumber: Price & Grade Gap"),
    ("diy-fence-tool-checklist-and-budget", "tools needed to build a wood fence", "Complete DIY Wood Fence Tool Checklist: What Costs $400 vs. $2,400 Labor"),
    ("one-person-vs-two-person-diy-fence-crew", "can one person build a privacy fence", "Can One Person Build a 6-Ft Privacy Fence? Solo Jigs & Foam Tricks"),
    ("contractor-payment-schedule-deposit-rules", "standard fence contractor deposit percentage", "Standard Fence Contractor Deposit & Draw Schedule: Protecting Your Budget"),
    ("fence-workmanship-warranty-what-is-covered", "fence installation warranty coverage", "Fence Workmanship Warranties: What Pros Cover vs. Natural Wood Warping"),
    ("should-contractor-include-811-and-permits", "do fence contractors pull permits", "Who Pulls Permits & Calls 811? Homeowner vs. Contractor Responsibility"),
    ("diy-cedar-fence-material-bundle-cost", "diy cedar fence cost per foot", "DIY Western Red Cedar Privacy Fence Cost: Exact Material Invoice Breakdown"),
    ("diy-pressure-treated-pine-fence-cost", "diy pressure treated pine fence cost", "DIY Pressure-Treated Pine Fence Cost: Cheapest Way to Enclose 150–300 LF"),
    ("diy-white-vinyl-privacy-fence-cost", "diy vinyl privacy fence cost", "DIY White Vinyl Privacy Fence Cost: Panel Kit Pricing & Hidden Gate Extras"),
    ("diy-black-aluminum-fence-cost", "diy aluminum fence installation cost", "DIY Ornamental Aluminum Fence Cost: Pre-Assembled Rackable Panels"),
    ("diy-chain-link-fence-cost-and-stretching", "diy chain link fence cost", "DIY Chain-Link Fence Cost: Come-Along Tensioning & Terminal Fittings"),
    ("diy-horizontal-slat-fence-cost-guide", "diy horizontal cedar fence cost", "DIY Horizontal Slat Fence Cost: Ripping Trim & Maintaining 1/4-Inch Gaps"),
    ("diy-hog-wire-fence-cost-guide", "diy hog wire fence cost", "DIY Hog-Wire Cedar Frame Fence Cost: 4x8 Panels & Dado vs. Sandwich Framing"),
    ("diy-split-rail-fence-weekend-cost", "diy split rail fence cost", "DIY Split-Rail Fence Cost: Fast Zero-Concrete Line Post Installation"),
    ("subcontracting-post-hole-digging-only-cost", "cost to hire someone just to dig post holes", "Hiring a Crew Just to Dig & Set Fence Posts: The Hybrid DIY Sweet Spot"),
    ("cost-to-stain-fence-diy-vs-painter", "cost to hire someone to stain a fence", "DIY Fence Staining vs. Hiring a Pro Painter: 200 LF Time & Supply Math"),
    ("financing-a-new-fence-loan-vs-cash-cost", "average monthly payment fence financing", "Fence Financing Cost Math: 0% Promo vs. HELOC vs. Cash Break-Even"),
    ("homeowners-insurance-fence-storm-claim-payout", "does homeowners insurance cover fence replacement", "Storm-Damaged Fence Claims: Actual Cash Value (ACV) vs. Replacement Payouts"),
    ("cost-of-fence-repair-handyman-vs-fence-company", "handyman vs fence company repair cost", "Handyman vs. Fence Specialist for Repairs: Hourly Rates & Trip Minimums"),
    ("diy-post-replacement-without-removing-fence", "how to replace a fence post without removing panels", "Replacing a Broken Fence Post Without Removing Panels: Labor & Anchor Math"),
    ("how-long-contractor-takes-to-install-fence", "how long does professional fence install take", "How Long Do Contractors Take to Build 200 LF? Day 1 Dig vs. Day 2 Hang"),
    ("winter-frozen-ground-fence-installation-cost", "can you install a fence in winter", "Installing a Fence in Frozen Winter Ground: Surcharges & Frost Risks"),
    ("wet-concrete-cure-time-before-hanging-rails", "how long to wait before hanging fence pickets", "Concrete Cure Time Before Framing Fence Rails: 24 Hours vs. Fast-Set 4 Hours"),
    ("pressure-treated-wet-lumber-shrinkage-gaps", "pressure treated fence picket shrinkage gap", "Why Tightly Butted Wet Pine Pickets Shrink 1/4 Inch in Month Two"),
    ("stick-built-on-site-vs-factory-fence-panels", "stick built vs panel wood fence cost", "On-Site Stick-Built Wood Fence vs. Factory Panels: Slope & Nail Quality"),
    ("nail-gun-vs-impact-driver-fence-build-speed", "nails vs screws fence installation speed", "Framing Speed & Cost: Cordless Fence Nailer vs. T-25 Star-Drive Screws"),
    ("diy-no-dig-fence-cost-for-renters", "renter friendly diy fence cost", "Renter-Friendly Temporary & No-Dig Yard Fence Costs You Can Take With You"),
    ("buying-used-chain-link-or-fence-panels-savings", "used fence panels cost savings", "Salvaged & Used Fence Materials: When Buying Secondhand Saves vs. Fails"),
    ("fence-delivery-pallet-freight-shipping-fees", "fence material delivery fee cost", "Lumberyard Flatbed Delivery vs. Online Vinyl Freight Fees: Budget Impact"),
    ("how-many-helpers-needed-for-diy-fence", "diy fence crew size tips", "2-Person vs. 3-Person DIY Fence Workflow: Cutting Install Hours in Half"),
    ("marking-fence-line-with-string-and-batter-boards", "how to lay out a straight fence line", "Laying Out Dead-Straight Fence Lines With Batter Boards & 3-4-5 Triangles"),
    ("laser-level-vs-water-level-for-fence-grading", "laser level vs string line fence slope", "Setting Fence Post Heights on a Slope: Laser Receiver vs. String & Line Level"),
    ("cleaning-up-concrete-spoil-dirt-disposal-cost", "fence dirt removal cost", "What to Do With 40+ Wheelbarrows of Post-Hole Dirt: Hauling vs. Grading"),
    ("fence-gate-alignment-errors-that-waste-money", "common diy fence gate mistakes cost", "5 Expensive DIY Gate Mistakes (Undersized Hinge Posts, Wrong Swing, No Truss)"),
    ("hoa-fine-risk-for-unapproved-diy-fence", "building fence without hoa approval fine", "Cost of Building Without HOA Approval: Tear-Down Orders & Modification Fees"),
    ("licensed-insured-fence-contractor-verification", "fence contractor license and insurance checklist", "Verifying Fence Contractor General Liability & Workers' Comp Before Signing"),
    ("diy-vinyl-fence-cutting-and-notching-costs", "tools to cut vinyl fence panels", "Cutting & Notching Hollow Vinyl Fence Rails: Blade Choice & Crimper Math"),
    ("diy-aluminum-fence-racking-on-hills", "how to install aluminum fence on slope", "DIY Aluminum Fence Racking on Sloped Yards: Angle Limits & Screw Prep"),
    ("diy-chain-link-gate-assembly-kit-cost", "diy chain link gate cost", "Building vs. Buying Pre-Welded Chain-Link Walk & Driveway Gates"),
    ("diy-cedar-pergola-tie-in-privacy-screen", "diy backyard privacy screen wall cost", "Small Backyard Privacy Screen Wall (16–32 LF): Patio Anchor & Budget Guide"),
    ("should-you-stain-pickets-before-installation", "stain fence pickets before or after install", "Pre-Staining Pickets on Sawhorses vs. Spraying After Assembly: Supply Math"),
    ("preventing-fence-blowdown-during-construction", "bracing fence posts in concrete", "Bracing Freshly Poured Fence Posts Plumb Overnight Against Wind Shift"),
    ("evaluating-fence-roi-when-selling-a-house", "fence roi before selling house", "Installing a Fence Before Listing Your Home: Which Materials Pay Back Most?"),
    ("pet-adoption-yard-fence-cost-rush-options", "cheapest fast fence for dogs", "Fastest Budget Fence Options When Adopting a Rescue Dog This Weekend"),
    ("hoa-shared-fence-cost-negotiation-guide", "how to ask neighbor to split fence cost", "Negotiating a 50/50 Neighbor Fence Split: Quote Templates & Cost Caps"),
    ("diy-composite-fence-installation-tips", "diy composite fence installation cost", "DIY Composite Privacy Fence Installation: Aluminum Channel Expansion Gaps"),
]
assert len(s5_topics) == 60, len(s5_topics)
for i, (sl, kw, tt) in enumerate(s5_topics):
    add_entry(
        slug=sl,
        pillar="diy-vs-professional-fence-installation-costs",
        is_pillar=False,
        is_transactional=False,
        primary_keyword=kw,
        target_title=tt,
        intent="diy-vs-pro",
        angle_brief=f"Detailed DIY vs. contractor labor and tooling analysis for {kw}.",
        suggested_product_ids=pick_prods("post-hole-diggers-augers-and-drivers" if i % 2 == 0 else "no-dig-fencing-privacy-screens-and-layout-tools", i * 3, 3),
    )

# ==============================================================================
# SILO 6: fence-post-concrete-and-takeoff-math (60 articles)
# ==============================================================================
s6_topics = [
    ("how-many-fence-posts-do-i-need-calculator-math", "how many fence posts do i need", "How Many Fence Posts Do I Need? Line, Corner, End & Gate Post Math"),
    ("how-deep-should-fence-posts-be-buried", "how deep to bury fence posts", "How Deep Should Fence Posts Be Buried? The 1/3 Rule & Frost-Line Table"),
    ("how-deep-for-4ft-fence-posts", "how deep for 4 ft fence post", "Post Hole Depth for a 4-Foot Fence: 24-Inch Standard vs. Northern Frost Zones"),
    ("how-deep-for-6ft-fence-posts", "how deep for 6 ft fence post", "Post Hole Depth for a 6-Foot Privacy Fence: Why 8-Ft vs. 9-Ft Posts Matter"),
    ("how-deep-for-8ft-fence-posts", "how deep for 8 ft fence post", "Post Hole Depth for an 8-Foot Fence: 36–48 Inch Holes & 12-Ft Timber Math"),
    ("fence-post-hole-diameter-3x-rule", "fence post hole width diameter", "Fence Post Hole Diameter Math: Why 3x Post Width (10\"–12\") Prevents Leaning"),
    ("how-many-bags-of-concrete-per-fence-post", "how many bags of concrete per fence post", "How Many Bags of Concrete Per Fence Post? 50-lb, 60-lb & 80-lb Bag Chart"),
    ("concrete-bags-for-4x4-post-at-24-30-36-inches", "concrete bags for 4x4 fence post", "Exact Concrete Bags for a 4x4 Post at 24\", 30\", 36\", and 42\" Hole Depths"),
    ("concrete-bags-for-6x6-gate-and-corner-posts", "concrete bags for 6x6 gate post", "How Much Concrete for a 6x6 Driveway Gate Post? Cylinder Volume Math"),
    ("80lb-vs-60lb-vs-50lb-fast-setting-concrete-cost", "80 lb vs 50 lb fast setting concrete fence", "80-lb Standard Concrete vs. 50-lb Fast-Setting Bags: Cost Per Post Hole"),
    ("how-many-expanding-foam-pouches-per-fence-post", "how many bags of sika postfix per post", "Expanding Fence Post Foam Math: Pouches Needed Per 4x4, 5x5 & Pipe Post"),
    ("gravel-drainage-base-in-fence-post-holes", "gravel at bottom of fence post hole", "6 Inches of Crushed Gravel Under Wood Fence Posts: Drainage & Cost Math"),
    ("sloped-concrete-collar-crown-above-grade", "should fence concrete go above ground", "Sloping Concrete Collars Above Grade vs. Below Turf: Rot Prevention Math"),
    ("how-many-pickets-for-100-to-300-linear-feet", "how many fence pickets do i need", "How Many Fence Pickets Do I Need? 5.5\" Dog-Ear Counts for 100–300 LF"),
    ("board-on-board-picket-overlap-takeoff-math", "how many pickets for board on board fence", "Board-on-Board Picket Calculator Math: 1\", 1.5\" & 2\" Overlap Quantities"),
    ("shadowbox-fence-picket-spacing-takeoff", "shadowbox fence picket calculation", "Shadowbox Fence Picket Takeoff: Alternating Front & Back Spacing Math"),
    ("horizontal-fence-board-takeoff-1x6-vs-1x4", "how many boards for horizontal fence", "Horizontal Fence Board Takeoff: 1x6 vs. 1x4 Cedar With 1/4\" Shadow Gaps"),
    ("how-many-2x4-rails-for-4ft-6ft-8ft-fence", "how many rails per fence section", "2-Rail vs. 3-Rail vs. 4-Rail Fence Framing: Preventing Picket Bowing"),
    ("actual-vs-nominal-4x4-post-and-2x4-dimensions", "actual size of 4x4 fence post", "Nominal vs. Actual Lumber Sizes: 4x4 (3.5\"), 6x6 (5.5\") & 5.5\" Pickets"),
    ("post-length-needed-for-sloped-yards", "fence post length on a hill", "Ordering Extra-Long 9-Ft & 10-Ft Posts for Sloped & Stepped Fence Bays"),
    ("6ft-vs-7ft-vs-8ft-post-spacing-wind-math", "fence post spacing 6ft vs 8ft", "Why 6-Foot Post Spacing Beats 8-Foot Bays in Clay, Wind & Horizontal Styles"),
    ("concrete-volume-formula-for-round-post-holes", "cylinder volume concrete fence post hole", "Exact Cylinder Volume Formula for Post Holes (Minus Displaced 4x4 Wood)"),
    ("how-many-screws-or-nails-per-fence-picket", "how many screws per fence picket", "Fence Fastener Takeoff: Calculating Nails or Screws for 100–300 LF Builds"),
    ("how-many-gallons-of-stain-for-wood-fence", "how many gallons of stain for fence", "Fence Stain Gallon Calculator: Rough Cedar vs. Smooth Pine Square Footage"),
    ("stain-coverage-for-shadowbox-and-board-on-board", "stain needed for shadowbox fence", "Extra Stain Coverage Math for Shadowbox & Board-on-Board Fences (+35%)"),
    ("chain-link-fabric-roll-and-top-rail-takeoff", "chain link fence material list calculator", "Chain-Link Takeoff List: Terminal Posts, Line Posts, Top Rail & Tension Bars"),
    ("chain-link-tension-bands-and-tie-wires-count", "how many tension bands per chain link post", "Chain-Link Fittings Math: Tension Bands, Brace Bands & Tie Wires Per Post"),
    ("bottom-tension-wire-vs-bottom-rail-chain-link", "chain link bottom tension wire vs rail", "Bottom Tension Wire vs. Bottom Rail on Chain-Link: Cost & Dog Escape Math"),
    ("how-to-calculate-vinyl-fence-panels-and-posts", "vinyl fence material list takeoff", "Vinyl Privacy Fence Takeoff: Line, Corner, End & Reinforced Gate Posts"),
    ("aluminum-ornamental-fence-panel-and-bracket-math", "aluminum fence parts takeoff", "Aluminum Fence Takeoff: 6-Ft Panels, Wall Mounts, Swivel Brackets & Caps"),
    ("fence-gate-width-framing-and-clearance-math", "fence gate framing rough opening math", "Gate Rough Opening Math: Subtracting Hinge Gaps & Latch Clearances"),
    ("double-driveway-gate-post-footing-depth", "double gate post size and footing depth", "Why Double Driveway Gates Need 6x6 Posts Set 36\"–48\" Deep in Concrete"),
    ("diagonal-brace-compression-vs-tension-angle", "correct direction for wood fence gate brace", "Gate Compression Brace Geometry: Bottom Hinge to Top Latch Angle Math"),
    ("how-to-measure-property-perimeter-in-linear-feet", "how to measure yard for fence linear feet", "Measuring Yard Perimeter Accurately: Property Pins, House Returns & Gates"),
    ("calculating-fence-slope-angle-degrees-and-rise", "how to measure yard slope for fence", "Measuring Yard Slope Rise-Over-Run to Choose Racked vs. Stepped Bays"),
    ("split-rail-line-corner-and-end-post-types", "split rail fence post holes mortise", "Split-Rail Takeoff: Counting 1-Way End, 2-Way Line & 90° Corner Posts"),
    ("hog-wire-panel-size-4x8-framing-math", "hog wire fence panel framing takeoff", "Hog-Wire Takeoff: 4x8 Cattle Panels vs. 50-Ft Welded Wire Rolls"),
    ("woven-wire-corner-h-brace-assembly-math", "how to build fence corner h brace", "Acreage Wire H-Brace Geometry: Why High-Tensile Corner Assemblies Hold"),
    ("t-post-spacing-for-deer-and-livestock-wire", "t post spacing for wire fence", "T-Post Spacing Math: 8-Ft vs. 10-Ft vs. 12-Ft Intervals for Dogs & Deer"),
    ("hardware-cloth-dig-guard-trench-takeoff", "how to measure hardware cloth under fence", "Anti-Dig Trench Takeoff: Calculating 24\" & 36\" Hardware Cloth Rolls"),
    ("privacy-screen-windscreen-custom-length-math", "how to measure chain link for privacy screen", "Chain-Link Windscreen Takeoff: Measuring 50-Ft Rolls & Corner Breaks"),
    ("rot-board-kickboard-2x6-ground-contact-math", "rot board fence kickboard takeoff", "Adding a 2x6 Pressure-Treated Rot Board Under Cedar Pickets: Cost & Height"),
    ("cap-and-trim-1x4-and-2x4-top-cap-takeoff", "fence cap rail and trim board takeoff", "Cap-and-Trim Lumber Takeoff: 2x4 Top Caps & 1x4 Fascia Strips Per Bay"),
    ("concrete-curb-retaining-toe-wall-under-fence", "concrete curb under fence cost", "Pouring a 6-Inch Concrete Mow Strip Under a Fence: Cubic Yards & Cost"),
    ("pallet-and-weight-math-for-diy-lumber-haul", "how much does 200 ft of fence weigh", "Pickup Truck & Trailer Weight Math: Hauling 200 LF of Posts, Pickets & Cement"),
    ("converting-square-feet-lot-to-fence-linear-feet", "convert lot square feet to linear feet", "Estimating Fence Linear Feet From Parcel Square Footage & House Width"),
    ("calculating-fence-post-wind-load-overturning", "fence wind load calculation psf", "Wind-Load Engineering: Why Solid 8-Ft Fences Triple Post Bending Torque"),
    ("frost-depth-map-for-us-fence-footings", "us frost line depth chart for fence posts", "US Frost-Line Depth Chart by Region: 6 Inches in TX/FL to 48\" in MN/ME"),
    ("bell-shaped-footing-bottom-vs-straight-hole", "bell shaped fence post hole frost heave", "Bell-Shaped Post Footings: How Flared Bottoms Defeat Northern Frost Heave"),
    ("post-cap-sizing-true-3-5-vs-4x4-nominal", "fence post cap sizing 3.5 vs 4 inch", "Ordering Fence Post Caps: True 3-5/8\" Wood vs. 4\" & 5\" Vinyl Sleeves"),
    ("solar-post-cap-spacing-for-backyard-lighting", "how many solar fence post lights needed", "Spacing Solar LED Post Caps: Every Post vs. Corners & Gate Entries"),
    ("galvanized-vs-stainless-ring-nail-count-per-coil", "how many fence nails per 100 ft", "Coil Nail Box Math: How Many Pickets One 1,200-Count Coil Covers"),
    ("vinyl-privacy-panel-rackability-degree-limits", "how much slope can vinyl fence rack", "Vinyl Panel Racking Limits: Max Inches of Drop Per 8-Ft Section"),
    ("aluminum-fence-racking-limit-vs-step-down", "how steep can aluminum fence rack", "Standard vs. Double-Punched Aluminum Racking: Slope Degree Math"),
    ("chain-link-mesh-stretch-tension-bar-math", "how tight to stretch chain link fence", "Proper Chain-Link Fabric Tension: Pull Distance & Knuckle/Twist Edges"),
    ("gate-wheel-support-capacity-by-gate-weight", "how heavy is a 6ft cedar gate", "Calculating Wood & Steel Gate Weight to Size Hinges and Caster Wheels"),
    ("two-part-post-foam-temperature-yield-math", "expanding fence foam cold weather cure", "Expanding Post Foam Temperature Rules: Why Cold Ground Reduces Expansion"),
    ("mixing-concrete-water-ratio-for-fence-posts", "how much water per 80lb bag of concrete", "Concrete Water-to-Bag Ratio Math: Avoiding Weak Chalky Fence Footings"),
    ("wood-moisture-content-meter-check-before-stain", "wood moisture percentage before staining fence", "Pin Moisture Meter Target (12%–15%): When Lumber Accepts Oil Stain"),
    ("corner-post-concrete-footing-size-math", "corner fence post hole depth and width", "Why Corner & End Posts Need 20% Deeper Holes Than Line Posts"),
]
assert len(s6_topics) == 60, len(s6_topics)
for i, (sl, kw, tt) in enumerate(s6_topics):
    add_entry(
        slug=sl,
        pillar="fence-post-concrete-and-takeoff-math",
        is_pillar=False,
        is_transactional=False,
        primary_keyword=kw,
        target_title=tt,
        intent="takeoff-math",
        angle_brief=f"Step-by-step engineering and material takeoff calculations for {kw}.",
        suggested_product_ids=pick_prods("post-bases-anchors-caps-and-brackets" if i % 2 == 0 else "post-hole-diggers-augers-and-drivers", i * 2, 3),
    )

# ==============================================================================
# SILO 7: gate-grading-removal-and-add-on-costs (60 articles)
# ==============================================================================
s7_topics = [
    ("single-walk-gate-installation-cost", "single fence walk gate cost", "Single Walk Gate Cost (36\"–48\" Wide): Cedar, Vinyl, Aluminum & Chain-Link"),
    ("double-driveway-fence-gate-cost", "double driveway fence gate cost", "Double Driveway Gate Cost (10–16 Ft): Framing, Drop Rods & 6x6 Posts"),
    ("manual-vs-automatic-driveway-gate-cost", "automatic driveway gate installation cost", "Automatic Driveway Gate Cost: Swing Actuators vs. Slide Track Systems"),
    ("solar-driveway-gate-opener-installed-cost", "solar driveway gate opener cost", "Solar Driveway Gate Opener Installed Cost vs. 120V Trenching Expense"),
    ("cantilever-sliding-gate-installation-cost", "cantilever sliding gate cost", "Cantilever Sliding Gate Cost: Why Tight or Uphill Driveways Use Trackless Beams"),
    ("custom-steel-frame-wood-gate-cost", "steel frame wood fence gate cost", "Steel-Framed Wood Gate Cost: Why Adjust-A-Gate Eliminates Future Rebuilds"),
    ("pool-code-self-closing-gate-upgrade-cost", "pool code self closing gate cost", "Pool-Code Gate Upgrade Cost: MagnaLatch + TruClose Hinges + Outward Swing"),
    ("old-fence-removal-and-disposal-cost", "old fence removal cost per foot", "Old Fence Tear-Out & Disposal Cost Per Linear Foot (Wood, Concrete & Chain-Link)"),
    ("pulling-old-concrete-fence-post-footings-cost", "cost to remove concrete fence post footings", "Removing Old Concrete Post Slugs vs. Shifting New Post Spacing by 1 Foot"),
    ("cost-to-fence-a-sloped-or-hilly-yard", "cost to install fence on a slope", "Cost to Install a Fence on a Slope: Racking vs. Stepping Labor Premiums"),
    ("stepped-fence-gap-fill-and-kickboard-cost", "fixing gaps under stepped fence on slope", "Closing Triangle Gaps Under Stepped Fences: Cut Pickets & Retaining Boards"),
    ("rocky-soil-and-limestone-drilling-surcharge", "rock drilling fee for fence posts", "Rocky Soil & Limestone Drilling Fees: Per-Hole Jackhammer & Core Costs"),
    ("clearing-trees-stumps-and-brush-for-fence-line", "brush clearing cost for fence line", "Fence-Line Brush, Vine & Stump Clearing Cost Per Linear Foot Before Digging"),
    ("building-fence-over-tree-roots-without-killing-tree", "installing fence over tree roots", "Navigating Mature Tree Roots Along a Fence Line: Bridging & Custom Bays"),
    ("building-a-fence-on-a-retaining-wall-cost", "cost to mount fence on retaining wall", "Mounting a Fence on a Concrete Retaining Wall: Core Drilling vs. Base Flanges"),
    ("bolting-fence-posts-to-concrete-patio-cost", "cost to attach fence posts to concrete slab", "Bolting Fence Posts Onto Existing Concrete Slabs: Anchors & Wind Limits"),
    ("adding-a-rot-board-kickplate-cost", "rot board cost per linear foot", "Adding a 2x6 Pressure-Treated Rot Board: Weed-Eater Shield & Grade Gap Fix"),
    ("dog-dig-guard-trench-cost-under-fence", "cost to dog proof under fence", "Dog-Proofing the Bottom of a Fence: Buried Wire, Concrete Curbs & Trenching"),
    ("coyote-roller-fence-top-extension-cost", "coyote roller fence cost", "Coyote Roller & Pet Escape Fence-Topper Cost Per Linear Foot"),
    ("privacy-fence-height-extension-topper-cost", "fence height extension topper cost", "Raising an Existing 4-Ft or 5-Ft Fence to 6 Ft: Lattice & Extender Costs"),
    ("installing-fence-over-underground-sprinkler-lines", "fence installation with irrigation sprinklers", "Building a Fence Over Underground Sprinkler Lines: Re-Routing & Hand Digging"),
    ("attaching-fence-to-brick-or-siding-house-wall", "cost to attach fence post to house brick", "Attaching a Fence End Post to Brick, Stucco, or Siding vs. Free-Standing"),
    ("custom-curved-and-angled-bay-fence-cost", "angled fence corner installation cost", "Angled & Curved Property Line Fence Costs: Hinge Brackets & Custom Cuts"),
    ("adding-a-second-backyard-gate-cost", "cost to add a gate to existing fence", "Cost to Cut a New Walk Gate Into an Existing Wood, Vinyl, or Chain-Link Fence"),
    ("widening-a-single-gate-to-double-driveway-gate", "cost to widen fence gate for boat rv", "Widening a Walk Gate to a 10–12 Ft Boat/RV Driveway Gate: Post Reset Math"),
    ("fence-pressure-washing-and-restaining-cost", "cost to pressure wash and stain a fence", "Cost to Pressure Wash, Brighten & Restain a Weathered Wood Fence"),
    ("cost-to-paint-wrought-iron-or-wood-fence", "cost to paint a fence per foot", "Cost to Spray Paint a Wood or Wrought Iron Fence: Primer & Coat Math"),
    ("adding-solar-post-cap-lights-cost-breakdown", "cost to add solar lights to fence posts", "Adding Solar Post Cap Lights vs. Low-Voltage Landscape Wiring Along a Fence"),
    ("chain-link-privacy-screen-or-slat-upgrade-cost", "cost to add privacy to chain link fence", "Upgrading Existing Chain-Link for Privacy: HDPE Mesh vs. Locking Slats"),
    ("installing-transom-or-arched-gate-topper-cost", "arched wooden fence gate cost", "Custom Arched Top & Arbor Entry Fence Gate Costs: Carpentry Add-Ons"),
    ("hurricane-wind-brace-and-steel-channel-upgrades", "hurricane rated vinyl fence upgrade cost", "Hurricane-Zone Wind Upgrades: Aluminum U-Channels & Deeper Concrete"),
    ("sound-barrier-mass-loaded-vinyl-fence-add-on", "mass loaded vinyl fence soundproofing cost", "Adding Mass-Loaded Vinyl (MLV) to a Cedar Fence: Decibel Drop vs. Cost"),
    ("replacing-warped-and-split-pickets-repair-cost", "cost to replace fence pickets", "Replacing Warped or Blown-Off Fence Pickets: Labor Minimum vs. DIY Cost"),
    ("fixing-a-sagging-wooden-gate-cost-and-hardware", "cost to fix a sagging fence gate", "Fixing a Dragging Wood Gate: $45 Truss Kit vs. $350 Full Gate Rebuild"),
    ("replacing-rusted-gate-hinges-and-latches-cost", "cost to replace fence gate latch and hinges", "Upgrading Rusted Latches to Keyed Two-Sided & Magnetic Safety Hardware"),
    ("fence-post-straightening-and-brace-repair-cost", "cost to straighten leaning fence", "Straightening a Leaning Fence Line: Steel Stake Menders vs. Concrete Re-Pour"),
    ("rv-and-boat-pad-access-gate-pricing", "rv gate installation cost", "12-Ft & 14-Ft RV Access Gate Cost: Wide Swing Clearance & Caster Wheels"),
    ("trash-can-and-ac-unit-enclosure-fence-cost", "ac unit and trash can privacy fence cost", "Building an AC Condenser or Trash Bin Privacy Enclosure (12–20 LF Cost)"),
    ("mailbox-post-replacement-matching-fence-cost", "matching cedar or vinyl mailbox post cost", "Replacing a Mailbox Post to Match Your New Cedar or Vinyl Fence"),
    ("split-rail-to-dog-fence-welded-wire-add-on-cost", "cost to add wire mesh to split rail fence", "Adding 14-Gauge Black Welded Wire to Existing Split-Rail Fencing: Cost/LF"),
    ("temporary-construction-or-pet-gate-barrier-cost", "temporary backyard dog gate cost", "Temporary Construction & Puppy-Safe Panel Barrier Costs During Yard Work"),
    ("heavy-duty-anti-climb-fence-spikeless-toppers", "pet cat proof fence topper cost", "Cat-Proof & Anti-Jump Angled Fence Toppers: Roller & Mesh Bracket Cost"),
    ("grading-soil-and-swale-drainage-under-fence", "fence drainage gap over yard swale", "Crossing a Backyard Drainage Swale: Flood-Gap Protection Without Washouts"),
    ("double-sided-good-neighbor-trim-upgrade-cost", "good neighbor cap rail trim cost", "Upgrading a Basic One-Sided Fence to Double-Sided Trim & Top Cap"),
    ("custom-stained-glass-or-laser-insert-gate-cost", "decorative gate insert cost", "Decorative Metal Gate Inserts & Address Plaques: Custom Fabrication Cost"),
    ("concrete-curb-vs-metal-edging-under-fence", "mower strip under fence cost", "Adding a Concrete or Steel Mower Strip Under Your Fence to Eliminate Trimming"),
    ("automatic-vehicle-exit-wand-sensor-cost", "driveway gate exit wand cost", "Adding a Hands-Free Buried Exit Sensor Wand to an Automatic Gate"),
    ("smart-wifi-gate-opener-keypad-upgrade-cost", "smart wifi gate opener cost", "Smart Wi-Fi Gate Keypad & Smartphone Control Add-On Costs"),
    ("dumpster-rental-vs-bagster-for-old-fence-haul", "dumpster cost for old fence removal", "Dumpster Rental vs. Bagster vs. Trailer Dump Fees for 200 LF of Old Fence"),
    ("seasonal-storm-brace-damage-emergency-repair", "emergency fence storm repair cost", "Emergency Wind-Blown Fence Stabilization & Panel Re-Hang Costs"),
    ("upgrading-hollow-vinyl-gate-posts-to-steel", "vinyl gate post steel insert cost", "Retrofitting Steel Stiffener Inserts Inside Sagging Vinyl Gate Posts"),
    ("adding-kickboard-to-prevent-mower-damage", "string trimmer damage fence guard cost", "Protecting Wood Fence Bottoms From Weed-Eater & Mower Blade Gouging"),
    ("pool-fence-removable-deck-sleeve-drilling-cost", "core drilling concrete pool deck for fence", "Core-Drilling Concrete Pool Decks for Removable Mesh Fence Sleeves: Cost"),
    ("custom-tiered-stepped-fence-on-brick-wall", "stepping fence down brick slope cost", "Stepping Aluminum or Vinyl Panels Along Retaining Walls: Bracket Math"),
    ("anti-rattle-gate-bumper-and-stop-hardware", "quiet rattling fence gate latch fix", "Eliminating Wind-Driven Gate Latch Rattling: Rubber Stops & Drop Bolts"),
    ("re-tensioning-loose-chain-link-top-rail-and-mesh", "cost to tighten sagging chain link fence", "Re-Stretching Loose Chain-Link Fabric & Replacing Bent Top Rails"),
    ("heavy-snow-drift-load-fence-reinforcement", "snow load fence damage prevention", "Protecting Vinyl & Wood Fences From Plowed Driveway Snow Drift Pressure"),
    ("custom-wider-48-inch-wheelchair-and-mower-gate", "48 inch wide mower fence gate cost", "Building a 48-Inch vs. 36-Inch Walk Gate for Zero-Turn Lawn Mowers"),
    ("deer-jump-extension-angled-arm-cost", "angled deer fence extension arm cost", "Adding 45-Degree Deer Extension Arms to an Existing 5-Ft or 6-Ft Fence"),
    ("removing-ivy-and-vines-off-wood-and-chain-link", "cost to remove vines from fence", "Removing Destructive English Ivy & Vines From Chain-Link and Cedar Fences"),
]
assert len(s7_topics) == 60, len(s7_topics)
for i, (sl, kw, tt) in enumerate(s7_topics):
    add_entry(
        slug=sl,
        pillar="gate-grading-removal-and-add-on-costs",
        is_pillar=False,
        is_transactional=False,
        primary_keyword=kw,
        target_title=tt,
        intent="addon-and-grading-cost",
        angle_brief=f"Detailed line-item cost breakdown for {kw}.",
        suggested_product_ids=pick_prods("gate-hardware-latches-hinges-and-openers" if i % 2 == 0 else "post-bases-anchors-caps-and-brackets", i * 2, 3),
    )

# ==============================================================================
# SILO 8: fence-permits-property-lines-and-hoa-rules (55 articles)
# ==============================================================================
s8_topics = [
    ("fence-permit-cost-by-us-city-and-height", "fence permit cost", "How Much Does a Fence Permit Cost? US Municipal Fees & 6-Ft Thresholds"),
    ("land-survey-cost-before-installing-fence", "property line survey cost for fence", "Land Survey Cost Before Building a Fence: Boundary Stakes vs. Mortgage Plat"),
    ("how-to-find-property-line-pins-diy-metal-detector", "how to find property line without survey", "Finding Corner Rebar Property Pins Yourself vs. Hiring a Licensed Surveyor"),
    ("811-call-before-you-dig-fence-rules", "811 call before you dig fence", "811 Call Before You Dig for Fences: Wait Times, Paint Colors & Hand-Dig Zones"),
    ("good-neighbor-fence-laws-splitting-cost-50-50", "good neighbor fence law states", "Good Neighbor Fence Laws: States Where Neighbors Split Shared Fence Costs"),
    ("california-good-neighbor-fence-act-30-day-notice", "california good neighbor fence act cost split", "California Good Neighbor Fence Act (Civil Code 841): 30-Day Notice Rules"),
    ("which-side-of-fence-faces-neighbor-etiquette", "good side of fence faces out law", "Which Side of the Fence Faces the Neighbor? HOA & Municipal Rules Explained"),
    ("typical-fence-property-line-setback-rules", "fence setback from property line", "Fence Property Line Setbacks: Zero-Inch Lot Lines vs. 6-Inch Maintenance Buffers"),
    ("utility-easement-rules-for-backyard-fences", "can you build a fence on a utility easement", "Building a Fence Across a Utility or Drainage Easement: Removal & Gate Rules"),
    ("corner-lot-sight-triangle-front-yard-height-limit", "corner lot fence height sight triangle", "Corner Lot Visibility Triangles: Why Front-Yard Fences Cap at 36–42 Inches"),
    ("front-yard-fence-height-limits-across-us-cities", "front yard fence height limit", "Front Yard Fence Height Limits in US Cities: 3-Ft & 4-Ft Open Picket Codes"),
    ("backyard-privacy-fence-height-limits-6ft-vs-8ft", "max backyard fence height 6ft vs 8ft", "6-Foot vs. 8-Foot Backyard Fence Zoning: When Variances Are Required"),
    ("irc-swimming-pool-fence-code-requirements", "irc pool fence code requirements", "IRC Swimming Pool Fence Code: 48\" Height, 4\" Gaps & Self-Latching Gates"),
    ("hoa-fence-approval-checklist-and-fees", "hoa fence approval guidelines", "HOA Fence Approval Checklist: Survey Plat, Color Swatches & Material Rules"),
    ("can-hoa-ban-privacy-fences-or-require-wrought-iron", "can hoa restrict fence type", "HOA Fence Restrictions: Open Aluminum vs. Board-on-Board Cedar Covenants"),
    ("building-a-spite-fence-laws-and-height-penalties", "spite fence laws us", "Spite Fence Laws in the US: Legal Height Limits & Neighbor Nuisance Rulings"),
    ("tying-your-new-fence-into-a-neighbors-existing-fence", "can i connect my fence to my neighbors fence", "Can You Tie Into Your Neighbor's Fence? Permission Rules vs. Independent End Posts"),
    ("neighbor-refuses-to-pay-for-shared-fence", "neighbor refuses to split fence cost", "What to Do When a Neighbor Refuses to Split a Shared Boundary Fence"),
    ("can-you-paint-or-stain-your-side-of-neighbors-fence", "can i stain my side of neighbors fence", "Can You Stain or Attach Hooks to Your Side of a Neighbor's Fence?"),
    ("hoa-fence-stain-color-palette-rules", "hoa approved fence stain colors", "HOA-Approved Fence Stain Colors: Natural Cedar, Clear Sealer & Earth Tones"),
    ("historic-district-fence-material-restrictions", "historic district fence guidelines", "Historic District Fence Permits: Cast Iron, Wood Picket & Vinyl Bans"),
    ("septic-tank-and-drainfield-fence-setbacks", "building fence over septic drain field", "Building a Fence Near a Septic Tank or Leach Field: Driving Stakes Safely"),
    ("gas-line-and-water-main-hand-dig-clearance", "how close can you dig fence post to gas line", "Digging Fence Posts Near Buried Gas, Fiber & Water Lines: Tolerance Zones"),
    ("overhead-power-line-auger-and-tall-post-clearance", "fence post clearance overhead power lines", "Digging & Setting 10-Ft Posts Under Overhead Electric Drops Safely"),
    ("fence-permit-inspection-open-hole-footing-check", "fence post hole depth inspection", "Municipal Open-Hole Footing Inspections: What Inspectors Measure Before Concrete"),
    ("hoa-architectural-review-turnaround-timelines", "how long does hoa fence approval take", "How Long Does HOA Architectural Review Take? Avoiding Idle Crew Delays"),
    ("wetlands-coastal-and-floodplain-fence-permits", "building fence in flood zone rules", "Floodplain & Coastal Wetland Fence Permits: Breakaway & Flow-Through Rules"),
    ("lakefront-and-golf-course-view-fence-rules", "golf course lot fence restrictions", "Lakefront & Golf Course Lot Fence Rules: 4-Ft Open Black Aluminum Mandates"),
    ("rural-agricultural-fence-out-vs-fence-in-laws", "open range fence out laws states", "Fence-In vs. Fence-Out Livestock Laws: Rural Property Owner Liability"),
    ("adverse-possession-risk-from-misplaced-fence", "fence over property line adverse possession", "Why Putting a Fence 2 Feet Inside Your Line Rarely Changes Legal Ownership"),
    ("removing-a-shared-fence-without-neighbor-consent", "can neighbor tear down shared fence", "Can a Neighbor Remove a Shared Boundary Fence Without Consent?"),
    ("fence-gates-opening-outward-over-sidewalk-code", "can fence gate swing over public sidewalk", "Public Sidewalk Gate Swing Codes: Why Walk Gates Must Swing Inward"),
    ("pool-fence-alarm-vs-perimeter-barrier-rules", "pool door alarm vs perimeter fence code", "Door Alarms vs. 4-Sided Pool Isolation Fences: Local Building Code Rules"),
    ("chain-link-ban-in-modern-subdivision-hoas", "do hoas allow black chain link fence", "Do HOAs Allow Black Vinyl-Coated Chain-Link? Hidden Screening Alternatives"),
    ("privacy-fence-wind-engineering-permit-drawings", "fence engineered stamped drawings permit", "When Cities Demand Stamped Engineering Drawings for 6-Ft or 8-Ft Fences"),
    ("shared-driveway-easement-gate-access-rules", "shared driveway gate easement law", "Installing a Gate on a Shared Access Easement: Keypads & Notice Rules"),
    ("dog-kennel-and-run-height-ordinances", "backyard dog kennel fence permit", "Backyard Dog Run & Kennel Fence Height Ordinances in US Suburbs"),
    ("barbed-wire-and-electric-fence-residential-bans", "is electric fence legal in residential neighborhood", "Residential Bans on Barbed Wire & Hot Electric Fences Inside City Limits"),
    ("fence-permit-retroactive-fine-if-built-without", "penalty for building fence without permit", "Retroactive Fence Permit Penalties: Double Fees & Concrete Core Checks"),
    ("property-tax-assessment-impact-of-new-fence", "does a new fence raise property taxes", "Does Adding a Backyard Fence Trigger a Property Tax Reassessment?"),
    ("solar-access-and-neighbor-shade-fence-rules", "fence height blocking neighbor sunlight", "Fence Height & Neighbor Garden Sunlight: Local Shade & Hedge Ordinances"),
    ("drainage-obstruction-liability-from-solid-fences", "fence blocking yard drainage water liability", "Preventing Stormwater Backup Liability Under Solid Privacy Fences"),
    ("tree-preservation-ordinance-fence-post-permits", "protected tree root zone fence permit", "Municipal Protected Tree Ordinances: Hand-Digging Within Critical Root Zones"),
    ("hoa-vinyl-fence-color-and-profile-matching", "hoa matching vinyl fence style", "Matching HOA-Specified Vinyl Fence Profiles When Extending Existing Lines"),
    ("subdivision-perimeter-brick-wall-tie-in-rules", "attaching backyard fence to hoa brick wall", "Connecting a Side-Yard Fence to an HOA Perimeter Masonry Wall Without Drilling"),
    ("rental-property-tenant-fence-repair-responsibility", "landlord vs tenant fence repair", "Rental Property Fence Repairs: Landlord Liability for Pet & Pool Codes"),
    ("contractor-lien-waiver-on-fence-completion", "fence contractor mechanics lien waiver", "Getting an Unconditional Lien Waiver After Paying Your Fence Contractor"),
    ("checking-alleyway-right-of-way-before-fencing", "alley fence setback rules", "Alleyway Right-of-Way Setbacks: Trash Truck Clearance & Gate Widths"),
    ("snowmobile-and-snow-plow-road-setback-fences", "road right of way fence setback", "Rural Road Right-of-Way Setbacks: Keeping Fences Clear of Utility & Plow Zones"),
    ("diy-fence-permit-site-plan-sketch-guide", "how to draw fence site plan for permit", "How to Draw a Clean Fence Permit Site Plan From Your Closing Survey"),
    ("underground-dog-fence-vs-physical-fence-hoa", "invisible dog fence hoa approval", "Invisible Wire Dog Fences Under Strict HOA Covenants: Pros & Pitfalls"),
    ("fire-hydrant-clearance-radius-for-front-fences", "fence clearance around fire hydrant", "Mandatory 3-Foot Fire Hydrant Clearance Radius on Front & Corner Fences"),
    ("electric-meter-and-ac-shutoff-gate-access-codes", "utility meter access behind locked fence", "Utility Meter Access Behind Locked Backyard Gates: Smart Padlocks & Codes"),
    ("replacing-existing-fence-same-footprint-permit", "do you need permit to replace existing fence", "Like-for-Like Fence Replacement: When Cities Waive Permits vs. Require New Ones"),
    ("hoa-no-dig-temporary-pet-panel-loopholes", "no dig fence hoa rules", "Using Freestanding No-Dig Panels in Rent-Restricted or Strict HOA Yards"),
]
assert len(s8_topics) == 55, len(s8_topics)
for i, (sl, kw, tt) in enumerate(s8_topics):
    add_entry(
        slug=sl,
        pillar="fence-permits-property-lines-and-hoa-rules",
        is_pillar=False,
        is_transactional=False,
        primary_keyword=kw,
        target_title=tt,
        intent="permits-and-codes",
        angle_brief=f"US municipal code, HOA, 811, and boundary law guide for {kw}.",
        suggested_product_ids=pick_prods("gate-hardware-latches-hinges-and-openers" if "pool" in sl or "gate" in sl else "no-dig-fencing-privacy-screens-and-layout-tools", i * 2, 3),
    )


# ==============================================================================
# TRANSACTIONAL SILOS 9-13 (300 EXCLUSIVE AMAZON PRODUCT PAGES)
# ==============================================================================
def add_transactional_silo(pillar: str, specs: list[tuple[str, str, str, list[str]]]):
    for i, (sl, kw, tt, pids) in enumerate(specs):
        add_entry(
            slug=sl,
            pillar=pillar,
            is_pillar=False,
            is_transactional=True,
            primary_keyword=kw,
            target_title=tt,
            intent="amazon-commercial-guide",
            angle_brief=f"100% Amazon US product evaluation, compatibility specs, and buyer guide for {kw}.",
            suggested_product_ids=pick_prods(pillar, i, 4, preferred=pids),
        )


# SILO 9: post-hole-diggers-augers-and-drivers (65 pages)
s9_specs = [
    ("best-cordless-post-hole-diggers-and-augers", "best cordless post hole digger", "Best Cordless Brushless Post Hole Augers for DIY Backyard Fences", ["ego-40v-60v-cordless-earth-auger-8in", "fiskars-fiberglass-clamshell-post-hole-digger"]),
    ("best-gas-earth-augers-for-heavy-clay", "best gas post hole digger for clay", "Best Gas Earth Augers for Hard Clay & 200+ LF Fence Builds", ["gas-52cc-earth-auger-post-hole-digger", "two-man-gas-post-hole-auger-98cc"]),
    ("ego-vs-greenworks-cordless-earth-auger-review", "cordless brushless earth auger comparison", "Cordless 56V–80V Brushless Earth Augers Compared: Torque, Bits & Kickback", ["ego-40v-60v-cordless-earth-auger-8in", "fishtail-8in-clay-earth-auger-bit"]),
    ("best-two-person-gas-post-hole-diggers", "best 2 man post hole digger", "Best Two-Person Gas Post Hole Diggers for 10\"–12\" Gate Footings", ["two-man-gas-post-hole-auger-98cc", "auger-extension-rod-18in-24in"]),
    ("best-8-inch-earth-auger-bits-for-4x4-posts", "best 8 inch earth auger bit", "Best 8-Inch & 10-Inch Fishtail Earth Auger Bits for 4x4 Fence Posts", ["fishtail-8in-clay-earth-auger-bit", "gas-52cc-earth-auger-post-hole-digger"]),
    ("best-manual-clamshell-post-hole-diggers", "best manual post hole digger", "Best Fiberglass Manual Clamshell Post Hole Diggers for Tight Utility Zones", ["fiskars-fiberglass-clamshell-post-hole-digger", "san-angelo-69in-digging-tamping-bar"]),
    ("best-san-angelo-digging-bars-for-rock", "best san angelo digging bar", "Best 69-Inch Forged Steel San Angelo Digging & Tamping Bars for Rock", ["san-angelo-69in-digging-tamping-bar", "cordless-sds-max-rotary-hammer-clay-spade"]),
    ("best-t-post-drivers-manual-vs-gas", "best t post driver", "Best Weighted Steel & Gas-Powered T-Post Drivers for Acreage Fencing", ["heavy-duty-steel-t-post-driver-22lb", "gas-powered-t-post-pile-driver"]),
    ("best-fence-post-pullers-for-old-concrete", "best fence post puller jack", "Best Lever-Action Fence Post & Concrete Slug Puller Jacks", ["lever-action-fence-post-puller-jack", "san-angelo-69in-digging-tamping-bar"]),
    ("best-auger-extension-rods-for-frost-line", "best earth auger extension rod", "Best 18-Inch & 24-Inch Auger Extensions for 42\"–48\" Northern Frost Footings", ["auger-extension-rod-18in-24in", "two-man-gas-post-hole-auger-98cc"]),
    ("best-sds-max-clay-spade-bits-for-caliche", "best sds max clay spade bit", "Best SDS-Max Clay Spade Chisels for Digging Through Caliche & Roots", ["cordless-sds-max-rotary-hammer-clay-spade", "san-angelo-69in-digging-tamping-bar"]),
    ("best-concrete-mixing-tubs-and-mortar-hoes", "best concrete mixing tub for fence posts", "Best Heavy-Duty Concrete Mixing Tubs & Perforated Hoes for Fence Posts", ["heavy-duty-concrete-mixing-tub-hoe", "cordless-mud-concrete-paddle-mixer"]),
    ("best-concrete-paddle-mixers-for-post-holes", "best concrete paddle mixer", "Best Concrete & Mortar Paddle Mixers for Fast Gate Post Footings", ["cordless-mud-concrete-paddle-mixer", "heavy-duty-concrete-mixing-tub-hoe"]),
    ("best-root-cutting-shovels-for-fence-lines", "best root cutting shovel", "Best Serrated Root-Cutting Shovels for Wooded Backyard Fence Builds", ["root-slayer-serrated-fence-shovel", "fiskars-fiberglass-clamshell-post-hole-digger"]),
]
# Expand Silo 9 systematically with 51 more distinct product-buyer intents to reach 65
s9_modifiers = [
    ("best-post-hole-digger-for-texas-black-clay", "best post hole digger for clay soil", "Best Post Hole Diggers & Fishtail Auger Bits for Sticky Texas Clay", ["gas-52cc-earth-auger-post-hole-digger", "fishtail-8in-clay-earth-auger-bit"]),
    ("best-post-hole-digger-for-rocky-soil-and-shale", "best post hole digger for rocky soil", "Best Digging Tools for Rocky New England & Appalachian Shale Soil", ["san-angelo-69in-digging-tamping-bar", "cordless-sds-max-rotary-hammer-clay-spade"]),
    ("best-post-hole-digger-for-sandy-florida-soil", "best post hole digger for sandy soil", "Best Auger Bits & Clamshell Diggers for Collapsing Coastal Sand Holes", ["ego-40v-60v-cordless-earth-auger-8in", "fiskars-fiberglass-clamshell-post-hole-digger"]),
    ("best-post-hole-digger-for-tree-roots", "best post hole digger for tree roots", "Best Tools to Cut Tree Roots When Digging Fence Post Holes", ["root-slayer-serrated-fence-shovel", "cordless-sds-max-rotary-hammer-clay-spade"]),
    ("best-post-hole-digger-for-desert-caliche", "best post hole digger for caliche", "Best Caliche-Breaking Bars & SDS-Max Clay Spades for Phoenix & Vegas", ["cordless-sds-max-rotary-hammer-clay-spade", "san-angelo-69in-digging-tamping-bar"]),
    ("best-6-inch-auger-bits-for-chain-link-posts", "best 6 inch earth auger bit", "Best 6-Inch Spiral Earth Auger Bits for 2-Inch Chain-Link & T-Posts", ["fishtail-8in-clay-earth-auger-bit", "ego-40v-60v-cordless-earth-auger-8in"]),
    ("best-10-inch-auger-bits-for-6x6-gate-posts", "best 10 inch auger bit for fence posts", "Best 10-Inch Heavy-Duty Auger Bits for 6x6 Driveway Gate Footings", ["two-man-gas-post-hole-auger-98cc", "fishtail-8in-clay-earth-auger-bit"]),
    ("best-12-inch-auger-bits-for-frost-footings", "best 12 inch earth auger bit", "Best 12-Inch Commercial Earth Auger Bits for Deep Frost-Line Footings", ["two-man-gas-post-hole-auger-98cc", "auger-extension-rod-18in-24in"]),
    ("best-one-person-auger-with-anti-kickback", "best one man post hole auger anti kickback", "Best One-Person Earth Augers With Electronic Kickback Shutoff", ["ego-40v-60v-cordless-earth-auger-8in", "gas-52cc-earth-auger-post-hole-digger"]),
    ("best-4-stroke-gas-post-hole-augers", "best 4 stroke gas post hole digger", "Best 4-Stroke Gas Earth Augers: Quiet Torque Without Oil-Gas Mixing", ["two-man-gas-post-hole-auger-98cc", "gas-52cc-earth-auger-post-hole-digger"]),
    ("best-electric-corded-post-hole-diggers", "best electric corded post hole digger", "Best 1500W Corded Electric Post Hole Diggers for Compact Backyard Lots", ["ego-40v-60v-cordless-earth-auger-8in", "fishtail-8in-clay-earth-auger-bit"]),
    ("best-gas-post-driver-for-chain-link-pipes", "best gas driver for chain link posts", "Best Gas Pile Drivers With Pipe Sleeves for 1-5/8\"–2-3/8\" Chain-Link", ["gas-powered-t-post-pile-driver", "heavy-duty-steel-t-post-driver-22lb"]),
    ("best-ergonomic-t-post-driver-for-women-and-solo", "best lightweight t post driver", "Best Balanced 16–18 lb Steel T-Post Drivers for Solo Fence Builders", ["heavy-duty-steel-t-post-driver-22lb", "lever-action-fence-post-puller-jack"]),
    ("best-t-post-puller-attachments-for-farm-jacks", "best t post puller tool", "Best Chain-Grab & Lever Post Pullers for Removing Rusted Steel T-Posts", ["lever-action-fence-post-puller-jack", "heavy-duty-steel-t-post-driver-22lb"]),
    ("best-concrete-slug-puller-chain-jacks", "best tool to pull concrete fence post out", "Best Heavy-Duty Post Jacks to Pull 150-lb Concrete Footing Slugs", ["lever-action-fence-post-puller-jack", "san-angelo-69in-digging-tamping-bar"]),
    ("best-long-handle-48in-post-hole-spoons", "best post hole spoon shovel", "Best Long-Handle Post Hole Spoons for Cleaning 42\" Deep Frost Holes", ["fiskars-fiberglass-clamshell-post-hole-digger", "root-slayer-serrated-fence-shovel"]),
    ("best-fiberglass-vs-wood-clamshell-diggers", "best heavy duty clamshell post hole digger", "Best Heavy-Duty 14-Gauge Steel Clamshell Diggers: Fiberglass vs. Ash", ["fiskars-fiberglass-clamshell-post-hole-digger", "san-angelo-69in-digging-tamping-bar"]),
    ("best-trenching-shovels-for-dig-guard-wire", "best narrow trenching shovel for fence", "Best 4-Inch Trenching Shovels for Burying Anti-Dig Hardware Cloth", ["root-slayer-serrated-fence-shovel", "fiskars-fiberglass-clamshell-post-hole-digger"]),
    ("best-auger-replacement-blades-and-fishtails", "best replacement earth auger blades", "Best Carbide & Hardened Replacement Blades for 8-Inch Earth Augers", ["fishtail-8in-clay-earth-auger-bit", "gas-52cc-earth-auger-post-hole-digger"]),
    ("best-portable-cement-mixers-for-large-fences", "best portable concrete mixer for fence posts", "Best Wheelbarrow & Drum Concrete Mixers for 40+ Post Backyard Builds", ["heavy-duty-concrete-mixing-tub-hoe", "cordless-mud-concrete-paddle-mixer"]),
    ("best-5-gallon-bucket-concrete-mixers", "best bucket concrete mixer drill", "Best Drill-Powered Paddle Mixers for Setting Single Gate Posts Cleanly", ["cordless-mud-concrete-paddle-mixer", "heavy-duty-concrete-mixing-tub-hoe"]),
    ("best-augers-for-10-hole-small-fence-repairs", "best small post hole auger for repairs", "Best Compact Battery & Drill Augers for Replacing 2–10 Fence Posts", ["ego-40v-60v-cordless-earth-auger-8in", "fiskars-fiberglass-clamshell-post-hole-digger"]),
    ("best-augers-for-50-hole-acreage-builds", "best auger for 50 fence post holes", "Best High-Capacity Earth Augers for 400–1,000 LF Acreage Projects", ["gas-52cc-earth-auger-post-hole-digger", "two-man-gas-post-hole-auger-98cc"]),
    ("best-tamping-bars-for-gravel-and-soil-backfill", "best post hole tamping bar", "Best Heavy-Duty Steel Tamping Bars for Compacting Split-Rail Backfill", ["san-angelo-69in-digging-tamping-bar", "fiskars-fiberglass-clamshell-post-hole-digger"]),
    ("best-post-hole-digger-for-vinyl-5x5-posts", "best auger size for 5x5 vinyl posts", "Best 10-Inch & 12-Inch Earth Augers for 5x5 Vinyl Privacy Fence Posts", ["two-man-gas-post-hole-auger-98cc", "fishtail-8in-clay-earth-auger-bit"]),
    ("best-post-hole-digger-for-6x6-timber-posts", "best auger for 6x6 posts", "Best Heavy Augers & 12-Inch Bits for 6x6 Corner & Gate Posts", ["two-man-gas-post-hole-auger-98cc", "auger-extension-rod-18in-24in"]),
    ("best-post-hole-diggers-for-narrow-side-yards", "best narrow post hole digger tight space", "Best Compact Diggers for 3-Foot Townhouse Side Yards & Fence Lines", ["fiskars-fiberglass-clamshell-post-hole-digger", "ego-40v-60v-cordless-earth-auger-8in"]),
    ("best-rock-auger-bits-with-carbide-teeth", "best carbide rock auger bit", "Best Carbide-Tooth Rock Auger Bits for Fractured Limestone & Gravel", ["fishtail-8in-clay-earth-auger-bit", "cordless-sds-max-rotary-hammer-clay-spade"]),
    ("best-post-hole-safety-gloves-and-ear-protection", "best auger digging ppe gloves ear protection", "Essential PPE Kits for Gas Auger & T-Post Driver Fence Days", ["gas-52cc-earth-auger-post-hole-digger", "heavy-duty-steel-t-post-driver-22lb"]),
    ("best-wheelbarrows-for-hauling-concrete-and-dirt", "best flat free wheelbarrow for concrete", "Best Flat-Free Dual-Wheel Contractors Wheelbarrows for Post Concrete", ["heavy-duty-concrete-mixing-tub-hoe", "lever-action-fence-post-puller-jack"]),
    ("best-manual-t-post-driver-with-spring-handles", "best spring handle t post driver", "Best Shock-Absorbing Spring-Handle T-Post Drivers for Farm Wire", ["heavy-duty-steel-t-post-driver-22lb", "gas-powered-t-post-pile-driver"]),
    ("best-chain-link-pipe-post-pounders", "best manual pipe post driver", "Best 2-1/2\" Sleeve Manual Post Drivers for Chain-Link & No-Dig Pipe", ["heavy-duty-steel-t-post-driver-22lb", "gas-powered-t-post-pile-driver"]),
    ("best-soil-tamper-8x8-for-gate-aprons", "best steel soil tamper 8x8", "Best 8x8 Forged Steel Hand Tampers for Leveling Gate Pads & Pavers", ["san-angelo-69in-digging-tamping-bar", "heavy-duty-concrete-mixing-tub-hoe"]),
    ("best-40v-battery-auger-kits-with-charger", "best 40v post hole digger kit", "Best 40V–56V Cordless Auger Kits With High-Amp Battery & Rapid Charger", ["ego-40v-60v-cordless-earth-auger-8in", "auger-extension-rod-18in-24in"]),
    ("best-80v-cordless-augers-for-contractors", "best 80v cordless earth auger", "Best 80V Commercial Cordless Earth Augers for Daily Fence Crews", ["ego-40v-60v-cordless-earth-auger-8in", "fishtail-8in-clay-earth-auger-bit"]),
    ("best-post-hole-diggers-under-100", "best budget manual post hole digger", "Best High-Value Manual Post Hole Diggers & Digging Bars Under Budget", ["fiskars-fiberglass-clamshell-post-hole-digger", "san-angelo-69in-digging-tamping-bar"]),
    ("best-augers-for-sloped-backyard-digging", "best post hole auger for slopes", "Best Lightweight Balanced Augers for Digging on Sloped Backyards", ["ego-40v-60v-cordless-earth-auger-8in", "fiskars-fiberglass-clamshell-post-hole-digger"]),
    ("best-hand-augers-for-quiet-hoa-digging", "best manual spiral hand auger", "Best T-Handle Manual Spiral Earth Augers for Quiet Sunday Projects", ["fiskars-fiberglass-clamshell-post-hole-digger", "root-slayer-serrated-fence-shovel"]),
    ("best-post-hole-covers-and-safety-cones", "best temporary post hole covers", "Best Temporary Post-Hole Covers & Marking Flags During Cure Days", ["heavy-duty-concrete-mixing-tub-hoe", "fiskars-fiberglass-clamshell-post-hole-digger"]),
    ("best-4x4-post-puller-straps-and-shackles", "best chain and strap for pulling fence posts", "Best Heavy Recovery Straps & Grab Hooks for Fence Post Removal", ["lever-action-fence-post-puller-jack", "san-angelo-69in-digging-tamping-bar"]),
    ("best-digging-tools-for-utility-locate-potholing", "best hand tools near gas line fence", "Best Insulated Non-Conductive Digging Tools Near 811 Utility Marks", ["fiskars-fiberglass-clamshell-post-hole-digger", "root-slayer-serrated-fence-shovel"]),
    ("best-heavy-duty-auger-pin-and-shear-bolt-kits", "best earth auger shear pins", "Best Hardened Shear Pins & Clevis Clips to Keep in Your Auger Toolbox", ["auger-extension-rod-18in-24in", "fishtail-8in-clay-earth-auger-bit"]),
    ("best-reciprocating-saw-pruning-blades-for-roots", "best sawzall blades for tree roots in post holes", "Best Carbide Pruning Reciprocating Blades for Buried Fence-Line Roots", ["root-slayer-serrated-fence-shovel", "cordless-sds-max-rotary-hammer-clay-spade"]),
    ("best-4-inch-auger-bits-for-no-dig-pilots", "best 4 inch earth auger bit", "Best 4-Inch Pilot Auger Bits for Ground Spikes & Removable Pool Sleeves", ["fishtail-8in-clay-earth-auger-bit", "ego-40v-60v-cordless-earth-auger-8in"]),
    ("best-concrete-finishing-trowels-for-post-crowns", "best trowel for fence post concrete crown", "Best Margin & Pointing Trowels for Sloping Rain-Shedding Post Crowns", ["heavy-duty-concrete-mixing-tub-hoe", "cordless-mud-concrete-paddle-mixer"]),
    ("best-cordless-rotary-hammers-for-fence-posts", "best cordless sds max rotary hammer for digging", "Best Cordless SDS-Max Rotary Hammers for Breaking Limestone & Old Footings", ["cordless-sds-max-rotary-hammer-clay-spade", "san-angelo-69in-digging-tamping-bar"]),
    ("best-deep-frost-line-48in-digging-kits", "best tools for 48 inch deep fence holes", "Best Complete Digging Kits for 48-Inch Minnesota, Maine & Montana Holes", ["two-man-gas-post-hole-auger-98cc", "auger-extension-rod-18in-24in"]),
    ("best-fence-tear-out-kit-crowbars-and-jacks", "best tools to tear down an old wood fence", "Complete Old Fence Tear-Out Tool Kit: Post Jack, Pry Bar & Saw Blades", ["lever-action-fence-post-puller-jack", "san-angelo-69in-digging-tamping-bar"]),
    ("best-5-gallon-water-tanks-for-remote-concrete", "best water tote for remote fence concrete", "Best Portable Water Containers for Mixing Post Concrete Far From Hose Bibs", ["heavy-duty-concrete-mixing-tub-hoe", "cordless-mud-concrete-paddle-mixer"]),
    ("best-split-rail-hole-diggers-oval-profile", "best digger for split rail oval holes", "Best Diggers & Bars for Wide Oval Split-Rail & H-Brace Post Holes", ["fiskars-fiberglass-clamshell-post-hole-digger", "san-angelo-69in-digging-tamping-bar"]),
    ("best-gas-auger-carburetor-and-maintenance-kits", "best 2 stroke earth auger maintenance kit", "Best Fuel Mix, Spark Plug & Air Filter Kits for Gas Post Hole Augers", ["gas-52cc-earth-auger-post-hole-digger", "two-man-gas-post-hole-auger-98cc"]),
]
s9_all = s9_specs + s9_modifiers
assert len(s9_all) == 65, len(s9_all)
add_transactional_silo("post-hole-diggers-augers-and-drivers", s9_all)

# SILO 10: gate-hardware-latches-hinges-and-openers (65 pages)
s10_specs = [
    ("best-no-sag-steel-gate-frame-kits", "best anti sag gate frame kit", "Best Steel No-Sag Fence Gate Building Kits (36\" to 96\" Openings)", ["adjust-a-gate-steel-no-sag-kit-60", "adjust-a-gate-wide-double-kit-96"]),
    ("adjust-a-gate-original-vs-wide-body-review", "adjust a gate 36-60 vs 60-96 review", "Adjust-A-Gate 36\"–60\" vs. 60\"–96\" Steel Gate Kits: Which Frame Fits?", ["adjust-a-gate-steel-no-sag-kit-60", "adjust-a-gate-wide-double-kit-96"]),
    ("best-magnetic-pool-safety-gate-latches", "best magnetic pool gate latch", "Best IRC Pool-Code Magnetic Top-Pull Safety Gate Latches", ["magnalatch-pool-code-safety-gate-latch", "heavy-duty-self-closing-gate-hinges-pair"]),
    ("magnalatch-series-3-vertical-vs-alert-review", "magnalatch series 3 review", "MagnaLatch Series 3 Top-Pull Safety Gate Latch: Code Specs & Install", ["magnalatch-pool-code-safety-gate-latch", "heavy-duty-self-closing-gate-hinges-pair"]),
    ("best-self-closing-fence-gate-hinges", "best self closing fence gate hinges", "Best Adjustable-Tension Self-Closing Gate Hinges for Wood, Vinyl & Pool", ["heavy-duty-self-closing-gate-hinges-pair", "magnalatch-pool-code-safety-gate-latch"]),
    ("best-two-sided-key-lockable-gate-latches", "best two sided lockable gate latch", "Best Two-Sided Key-Lockable Fence Gate Latches for Side-Yard Security", ["two-sided-key-lockable-gravity-gate-latch", "heavy-duty-self-closing-gate-hinges-pair"]),
    ("best-anti-sag-gate-cable-turnbuckle-kits", "best anti sag gate cable kit", "Best Corner-to-Corner Anti-Sag Gate Turnbuckle & Cable Kits", ["anti-sag-turnbuckle-gate-brace-cable-kit", "adjust-a-gate-steel-no-sag-kit-60"]),
    ("best-heavy-duty-drop-rods-for-double-gates", "best fence gate drop rod cane bolt", "Best 18-Inch & 24-Inch Steel Gate Drop Rods (Cane Bolts) for Double Gates", ["heavy-duty-18in-24in-drop-rod-cane-bolt", "adjust-a-gate-wide-double-kit-96"]),
    ("best-spring-loaded-gate-caster-wheels", "best spring loaded gate wheel", "Best Spring-Loaded Swivel Gate Caster Wheels for Gravel & Slopes", ["spring-loaded-swivel-gate-caster-wheel-400lb", "heavy-duty-18in-24in-drop-rod-cane-bolt"]),
    ("best-solar-automatic-swing-gate-openers", "best solar automatic swing gate opener", "Best Solar-Powered Automatic Swing Gate Opener Kits for Driveways", ["solar-automatic-swing-gate-opener-kit", "wireless-weatherproof-gate-keypad-exit-wand"]),
    ("mighty-mule-vs-ghost-controls-gate-opener", "mighty mule vs ghost controls gate opener", "Mighty Mule vs. Ghost Controls Solar Gate Openers: Speed, Range & Brackets", ["solar-automatic-swing-gate-opener-kit", "wireless-weatherproof-gate-keypad-exit-wand"]),
    ("best-sliding-driveway-gate-opener-kits", "best automatic sliding gate opener", "Best Chain & Rack Automatic Sliding Driveway Gate Opener Kits", ["heavy-duty-chain-link-sliding-gate-kit", "solar-automatic-swing-gate-opener-kit"]),
    ("best-heavy-duty-black-strap-hinges-wood", "best heavy duty wood gate strap hinges", "Best 12-Inch Powder-Coated Steel Strap Hinges for Heavy Cedar Gates", ["heavy-duty-strap-hinges-12in-black-pair", "adjust-a-gate-steel-no-sag-kit-60"]),
    ("best-gravity-self-latching-gate-latches", "best gravity fence gate latch", "Best Self-Latching Gravity Gate Latches With Exterior Pull Cables", ["gravity-self-latching-fence-gate-latch", "heavy-duty-strap-hinges-12in-black-pair"]),
    ("best-vinyl-fence-gate-hardware-kits", "best vinyl fence gate hardware kit", "Best Stainless-Steel Wrap-Around Hinge & Latch Kits for Vinyl Gates", ["vinyl-fence-gate-hardware-kit-stainless", "two-sided-key-lockable-gravity-gate-latch"]),
    ("best-wireless-gate-opener-keypads-wands", "best wireless gate keypad and exit wand", "Best Weatherproof Wireless Gate Keypads & Buried Driveway Exit Wands", ["wireless-weatherproof-gate-keypad-exit-wand", "solar-automatic-swing-gate-opener-kit"]),
]
s10_more = [
    ("best-hinges-for-6ft-cedar-privacy-gates", "best hinges for 6ft cedar gate", "Best Heavy-Duty Hinges & Bolt Kits for 6-Foot Cedar Privacy Gates"),
    ("best-hinges-for-8ft-tall-heavy-wood-gates", "best hinges for 8ft heavy wood gate", "Best Triple-Hinge & Steel Frame Combos for Tall 8-Foot Privacy Gates"),
    ("best-latches-for-large-dogs-that-open-gates", "best dog proof fence gate latch", "Best Dog-Proof Lockable & Top-Pull Latches for Smart Escape-Artist Pets"),
    ("best-latches-for-chain-link-walk-gates", "best chain link gate fork latch", "Best Padlockable Fork & Butterfly Latches for Chain-Link Walk Gates"),
    ("best-double-driveway-chain-link-gate-latches", "best double chain link gate drop latch", "Best Strong-Arm & Drop-Fork Latches for Double Chain-Link Driveway Gates"),
    ("best-aluminum-pool-gate-hardware-kits", "best aluminum pool gate hinges and latch", "Best Non-Corroding Hardware Kits for 4-Ft & 5-Ft Aluminum Pool Gates"),
    ("best-stainless-316-coastal-gate-hardware", "best coastal marine grade gate hardware", "Best 316 Stainless & Polymer Coastal Gate Hardware That Never Rusts"),
    ("best-dual-swing-gate-openers-for-16ft-gates", "best dual swing automatic gate opener", "Best Dual-Arm Automatic Gate Openers for 12-Ft to 16-Ft Driveway Gates"),
    ("best-gate-wheels-for-grass-and-uneven-yards", "best pneumatic gate wheel for grass", "Best 6-Inch & 8-Inch Pneumatic Gate Wheels for Uneven Turf & Gravel"),
    ("best-gate-wheels-for-concrete-driveways", "best rubber gate wheel for concrete", "Best Non-Marking Polyurethane Gate Caster Wheels for Concrete Driveways"),
    ("best-uphill-rising-gate-hinges-for-slopes", "best uphill rising gate hinges", "Best Rising & Cam-Action Gate Hinges for Steep Sloped Driveways"),
    ("best-180-degree-swing-gate-hinges", "best 180 degree fence gate hinges", "Best 180-Degree Wrap-Around Hinges for Gates Opening Flat Against Fences"),
    ("best-hidden-gate-latches-for-horizontal-fences", "best modern latch for horizontal wood fence", "Best Minimalist Flush & Concealed Latches for Modern Horizontal Fences"),
    ("best-smart-keypad-deadbolts-for-outdoor-gates", "best waterproof smart lock for outdoor fence gate", "Best Weatherproof Mechanical & Smart Keypad Locks for Side-Yard Gates"),
    ("best-mechanical-keyless-gate-locks-no-battery", "best mechanical keyless gate lock", "Best Zero-Battery Mechanical Push-Button Locks for Wood & Metal Gates"),
    ("best-gate-closer-springs-and-hydraulic-dampers", "best hydraulic fence gate closer", "Best Hydraulic & Pneumatic Gate Closers That Prevent Slamming"),
    ("best-rubber-gate-stops-and-anti-rattle-bumpers", "best fence gate stop bumper", "Best Post-Mounted Gate Stops to Prevent Hinges From Over-Extending"),
    ("best-pull-cable-kits-for-wooden-fence-latches", "best outside fence gate latch pull cord", "Best Stainless Wire Latch-Pull Kits for Opening Privacy Gates From Outside"),
    ("best-wrought-iron-weld-on-barrel-hinges", "best weld on barrel hinges for iron gates", "Best Heavy Greaseable Weld-On Barrel Hinges for Wrought Iron Gates"),
    ("best-bolt-on-j-bolt-hinges-for-steel-gates", "best j bolt gate hinges adjustable", "Best Adjustable J-Bolt Thru-Post Hinges for Heavy Farm & Steel Gates"),
    ("best-12-ft-tube-farm-gate-hardware-kits", "best farm gate hinge and chain latch", "Best Screw-In Lag Hinges & Chain Latches for Galvanized Tube Farm Gates"),
    ("best-solar-panel-kits-for-gate-openers", "best 20w 30w solar panel for gate opener", "Best 20W & 30W Solar Charging Kits + Deep-Cycle Batteries for Gate Openers"),
    ("best-vehicle-exit-sensor-wands-for-gates", "best buried driveway gate exit wand", "Best Electromagnetic Driveway Exit Wands (50-Ft & 100-Ft Direct Burial)"),
    ("best-automatic-gate-safety-photo-eyes", "best gate opener infrared safety sensor", "Best Weatherproof Photo-Eye Safety Beams for Automatic Driveway Gates"),
    ("best-magnetic-gate-locks-1200lb-security", "best outdoor maglock for driveway gate", "Best 1,200-lb Waterproof Electromagnetic Gate Locks for Security Fences"),
    ("best-heavy-cane-bolts-for-asphalt-and-pavers", "best cane bolt receiver pipe for concrete", "Best Stainless Floor Sockets & Drop Rods for Double Gates on Pavers"),
    ("best-picket-gate-corner-brace-brackets", "best 90 degree gate corner brackets", "Best Powder-Coated 90-Degree Gate Corner Reinforcing Brackets (4-Pack)"),
    ("best-composite-fence-gate-hardware-kits", "best hardware for composite fence gates", "Best Aluminum Frame & Heavy-Load Hinge Kits for Composite Privacy Gates"),
    ("best-double-driveway-gate-wheel-and-rod-combos", "best double driveway gate hardware bundle", "Complete Double Driveway Gate Bundles: Frames, Drop Rods & Dual Casters"),
    ("best-wind-resistant-latches-for-high-gust-zones", "best fence gate latch for high wind", "Best Heavy Slide-Bolt & Locking Latches That Hold in 70+ MPH Gusts"),
    ("best-baby-and-toddler-proof-yard-gate-latches", "best childproof fence gate latch", "Best Top-Pull & Dual-Action Childproof Latches for Backyard Play Yards"),
    ("best-rv-gate-telescoping-steel-frames", "best frame kit for 6ft wide single gate", "Best Wide-Span Telescoping Steel Gate Frames for 5-Ft to 7-Ft Single Gates"),
    ("best-heavy-t-hinges-8in-10in-black-steel", "best black t hinges for shed and fence gate", "Best 8-Inch & 10-Inch Heavy Black T-Hinges for Garden & Shed Gates"),
    ("best-chain-link-rolling-gate-cantilever-rollers", "best cantilever gate rollers 2-3/8 post", "Best Nylon & Steel Cantilever Gate Rollers for 2-3/8\" & 4\" Pipe Posts"),
    ("best-v-track-driveway-sliding-gate-wheels", "best v groove sliding gate wheels", "Best Sealed-Bearing V-Groove Slide Gate Wheels & Galvanized Track"),
    ("best-decorative-spear-and-ring-gate-handles", "best black wrought iron gate handle pull", "Best Forged Steel Ring Latches & Pull Handles for Backyard Cedar Gates"),
    ("best-flush-bolt-latches-for-double-gates", "best flush slide bolt for wood double gate", "Best Heavy-Duty Black Steel Slide Bolts for Center-Meeting Double Gates"),
    ("best-gate-gap-filler-strips-for-dogs", "best gate gap blocker for small dogs", "Best Vinyl & Steel Hinge-Gap Blockers to Keep Small Puppies Safely In"),
    ("best-battery-backup-boxes-for-gate-openers", "best 12v battery for automatic gate opener", "Best 12V LiFePO4 & AGM Gate Opener Backup Batteries for Winter Cold"),
    ("best-wireless-intercom-call-boxes-for-gates", "best long range wireless gate intercom", "Best Long-Range Wireless Driveway Gate Intercoms & Keypad Combos"),
    ("best-lockable-pool-gate-drop-rods", "best lockable drop rod for pool double gate", "Best Key-Lockable Pool-Compliant Cane Bolts for Aluminum Double Gates"),
    ("best-hog-wire-gate-building-frame-kits", "best frame kit for hog wire gate", "Best Steel & Cedar Frame Kits for Building Matching Hog-Wire Gates"),
    ("best-corrugated-metal-gate-frame-kits", "best frame for corrugated metal fence gate", "Best Welded & Bolt-Together Steel Gate Kits for Corrugated Metal Panels"),
    ("best-split-rail-wooden-gate-hardware-kits", "best latch for split rail pasture gate", "Best Chain-Lock & Heavy Pintle Hinges for 3-Rail Pasture Gates"),
    ("best-vinyl-double-gate-drop-rod-kits", "best drop rod for vinyl double fence gate", "Best White & Black Stainless Drop Rods Built for Hollow Vinyl Double Gates"),
    ("best-gate-sag-leveling-turnbuckles-heavy-duty", "best heavy duty gate turnbuckle", "Best Forged Eye-and-Jaw Turnbuckles for Tensioning Oversized Wood Gates"),
    ("best-anti-theft-hinge-pins-for-outward-gates", "best non removable pin gate hinges", "Best Non-Removable Pin Security Hinges for Outward-Swinging Gates"),
    ("best-commercial-chain-link-panic-bar-gates", "best panic bar gate kit chain link", "Best Commercial Exit Push-Bar Gate Kits for Code-Compliant Yards"),
    ("best-budget-gate-hardware-packs-under-40", "best affordable fence gate hardware kit", "Best Budget-Friendly Complete Gate Hinge & Latch Packs for DIY Builds"),
]
for i, (sl, kw, tt) in enumerate(s10_more):
    s10_specs.append((sl, kw, tt, pick_prods("gate-hardware-latches-hinges-and-openers", i, 2)))
assert len(s10_specs) == 65, len(s10_specs)
add_transactional_silo("gate-hardware-latches-hinges-and-openers", s10_specs)

# SILO 11: post-bases-anchors-caps-and-brackets (60 pages)
s11_specs = [
    ("best-4x4-fence-post-repair-anchors-menders", "best 4x4 fence post repair anchor", "Best Steel 4x4 Fence Post Repair Mender Stakes (Fix Rotted Posts Fast)", ["simpson-ez-mender-post-repair-plate", "black-powder-coated-4x4-concrete-post-base"]),
    ("best-4x4-post-bases-for-concrete-patios", "best 4x4 post base for concrete", "Best Heavy-Duty Black 4x4 Surface-Mount Post Bases for Concrete Slabs", ["black-powder-coated-4x4-concrete-post-base", "stainless-steel-concrete-wedge-anchors-38"]),
    ("best-no-dig-ground-spike-post-anchors", "best no dig 4x4 post anchor spike", "Best 30-Inch Galvanized No-Dig Ground Spike Anchors for 4x4 Posts", ["no-dig-4x4-ground-spike-post-anchors", "sika-postfix-expanding-fence-post-foam"]),
    ("best-expanding-polyurethane-fence-post-foam", "best expanding fence post foam", "Best Expanding Polyurethane Fence Post Foam Mixes (Sika PostFix vs. Fast 2K)", ["sika-postfix-expanding-fence-post-foam", "no-dig-4x4-ground-spike-post-anchors"]),
    ("best-concealed-steel-fence-post-systems", "best steel posts for wood privacy fence", "Best Concealed Galvanized Steel Fence Post Systems for Windproof Cedar", ["postmaster-steel-fence-post-concealed-system", "simpson-pgt-steel-post-to-2x4-rail-ties-20pk"]),
    ("best-solar-led-4x4-fence-post-cap-lights", "best solar fence post cap lights", "Best Warm-White Solar LED 4x4 & 5x5 Fence Post Cap Lights (Value Packs)", ["solar-led-4x4-fence-post-cap-lights-8pk", "pyramid-black-aluminum-4x4-post-caps-12pk"]),
    ("best-black-aluminum-4x4-fence-post-caps", "best black aluminum 4x4 post caps", "Best Cast-Aluminum Pyramid 4x4 Fence Post Caps for Rot Protection", ["pyramid-black-aluminum-4x4-post-caps-12pk", "solid-copper-4x4-pyramid-post-caps"]),
    ("best-solid-copper-4x4-and-6x6-post-caps", "best copper fence post caps", "Best Solid Copper Pyramid 4x4 & 6x6 Fence Post Caps for Cedar & Redwood", ["solid-copper-4x4-pyramid-post-caps", "pyramid-black-aluminum-4x4-post-caps-12pk"]),
    ("best-steel-pipe-to-wood-2x4-rail-brackets", "best bracket steel post to wood rail", "Best Steel Pipe-to-2x4 Wood Rail Tie Brackets (PGT2E Style)", ["simpson-pgt-steel-post-to-2x4-rail-ties-20pk", "postmaster-steel-fence-post-concealed-system"]),
    ("best-2x4-fence-rail-saddle-brackets", "best 2x4 fence rail brackets", "Best Hidden & Matte-Black 2x4 Fence Rail Saddle Brackets for DIY Builds", ["fence-rail-saddle-brackets-2x4-24pk", "simpson-pgt-steel-post-to-2x4-rail-ties-20pk"]),
    ("best-chain-link-tension-and-brace-band-kits", "best chain link fence hardware kit", "Best Black & Galvanized Chain-Link Terminal Post Hardware Kits", ["chain-link-tension-brace-bands-hardware-kit", "simpson-pgt-steel-post-to-2x4-rail-ties-20pk"]),
    ("best-stainless-concrete-wedge-anchors-posts", "best concrete wedge anchors for fence posts", "Best 304 Stainless Concrete Wedge & Sleeve Anchors for Fence Flanges", ["stainless-steel-concrete-wedge-anchors-38", "black-powder-coated-4x4-concrete-post-base"]),
    ("best-6x6-heavy-duty-post-base-standoff-anchors", "best 6x6 post base for concrete", "Best Heavy-Duty 6x6 Standoff Post Base Anchors for Gate & Corner Posts", ["heavy-duty-6x6-post-base-standoff-anchor", "stainless-steel-concrete-wedge-anchors-38"]),
    ("best-vinyl-fence-gate-post-steel-inserts", "best steel stiffener for vinyl fence post", "Best Internal Galvanized Steel Stiffener Inserts for 5x5 Vinyl Gate Posts", ["vinyl-fence-post-internal-steel-insert-stiffener", "sika-postfix-expanding-fence-post-foam"]),
]
s11_more = [
    ("best-simpson-ez-mender-vs-bolt-on-post-stakes", "simpson ez mender vs post anchor stake", "Simpson E-Z Mender vs. Driven Post Repair Stakes: Concrete Retrofit Guide"),
    ("best-post-repair-kits-for-concrete-encased-posts", "best kit to fix rotted wood fence post in concrete", "Best Steel Sleeves & Anchors to Fix Wood Posts Rotted Inside Concrete"),
    ("best-4x4-post-skirts-and-decorative-trim-rings", "best 4x4 fence post base trim cover", "Best Black & White Snap-On Post Base Trim Skirts to Hide Concrete Flanges"),
    ("best-5x5-white-vinyl-fence-post-caps", "best 5x5 vinyl fence post caps", "Best New England, Federation & Gothic 5x5 Vinyl Post Caps (Bulk Packs)"),
    ("best-solar-caps-for-5x5-vinyl-fence-posts", "best solar post lights for 5x5 vinyl fence", "Best Warm-White Solar LED Post Caps Sized True for 5x5 PVC Vinyl Posts"),
    ("best-6x6-solar-post-cap-lights-for-gates", "best 6x6 solar fence post cap lights", "Best Heavy-Duty 6x6 Solar Post Cap Lights for Driveway Gate Columns"),
    ("best-low-voltage-12v-fence-post-cap-lights", "best wired low voltage fence post cap lights", "Best 12V Low-Voltage Hardwired Post Cap Lights for Shaded Tree-Covered Yards"),
    ("best-2-3-8-chain-link-post-flange-bases", "best floor flange for 2-3/8 chain link post", "Best Bolt-Down Concrete Floor Flanges for 1-5/8\" & 2-3/8\" Chain-Link Pipe"),
    ("best-4x4-wood-post-base-for-retaining-walls", "best fence post bracket for retaining wall", "Best Heavy Surface-Mount Brackets for Securing 4x4 Fences on Block Walls"),
    ("best-angled-swivel-brackets-for-sloped-rails", "best fence rail brackets for slopes", "Best Hinged & Swivel Fence Rail Brackets for Steep Racked Backyard Runs"),
    ("best-black-2x4-ornamental-fence-rail-brackets", "best black 2x4 rail hangers outdoor", "Best Satin-Black 2x4 Architectural Rail Connectors for Cedar & Hog-Wire"),
    ("best-steel-post-covers-cedar-wrap-kits", "best wood wrap for steel fence posts", "Best Steel Post Brackets & Cedar Face Covers to Hide Metal Fence Posts"),
    ("best-4x4-copper-post-caps-bulk-24-pack", "best bulk 4x4 copper post caps", "Best Bulk 12-Pack & 24-Pack Solid Copper Pyramid Post Caps for 200 LF"),
    ("best-galvanized-4x4-pyramid-post-caps", "best galvanized steel 4x4 post caps", "Best Budget Galvanized Steel Pyramid 4x4 Post Caps for Treated Pine"),
    ("best-cedar-wood-post-caps-4x4-finials", "best western red cedar 4x4 post caps", "Best Milled Western Red Cedar Ball-Finial & Pyramid 4x4 Post Caps"),
    ("best-post-protector-heat-shrink-rot-sleeves", "best fence post rot barrier sleeve", "Best Heat-Shrink Bitumen Fence Post Rot Barriers for Ground-Line Protection"),
    ("best-post-saver-sleeves-for-4x4-and-6x6", "best postsaver rot sleeve 4x4", "Best Ground-Line Post-Saver Sleeves to Double Treated Pine Post Lifespan"),
    ("best-t-post-clips-and-insulators-bulk-packs", "best t post wire clips pack", "Best Galvanized Wire Clips & Electric Polywire Insulators for Steel T-Posts"),
    ("best-wood-to-t-post-adapter-brackets", "best bracket to attach wood rails to t post", "Best Steel Saddle Brackets for Attaching Wood Pickets & Rails to T-Posts"),
    ("best-corner-brace-brackets-for-split-rail", "best fence corner brace hardware", "Best Galvanized Steel Corner & End-Post Braces for Wire & Split-Rail"),
    ("best-tapcon-concrete-screws-for-post-bases", "best concrete anchor bolts for fence post base", "Best 3/8\" & 1/2\" Structural Masonry Bolts vs. Tapcon Screws for Post Bases"),
    ("best-2x6-rot-board-support-brackets", "best bracket for fence rot board", "Best Stainless & Galvanized Clips for Installing 2x6 Bottom Rot Boards"),
    ("best-chain-link-top-rail-sleeves-and-couplings", "best chain link top rail sleeve 1-3/8", "Best Swedged Connectors, Rail Ends & Loop Caps for 1-3/8\" Chain-Link Rail"),
    ("best-aluminum-fence-wall-mount-and-swivel-brackets", "best aluminum fence post wall bracket", "Best Powder-Coated Wall-Mount & Angled Brackets for Ornamental Aluminum"),
    ("best-vinyl-fence-panel-mounting-brackets", "best vinyl fence rail mounting brackets", "Best White & Tan PVC Rail-to-Post Mounting Brackets for Custom Angles"),
    ("best-no-dig-anchor-spikes-for-4ft-picket", "best ground spikes for 4ft picket fence", "Best 24\" & 30\" Steel Post Anchor Spikes for Quick 4-Ft Picket Builds"),
    ("best-expanding-foam-for-mailbox-and-gate-posts", "best fast setting post foam 2 pack", "Best Single- & Twin-Pack Expanding Post Foam Kits for Mailbox & Repair Jobs"),
    ("best-bulk-post-foam-12-pack-for-200ft-fence", "best bulk fence post foam pack", "Best Contractor Bulk Packs of Polyurethane Post Foam for Full Backyard Builds"),
    ("best-black-2x4-simpson-fence-rail-ties", "best black simpson fence rail ties", "Best Black-Coated Simpson Strong-Tie Fence Framing Ties for Outdoor Use"),
    ("best-u-channel-steel-stiffeners-for-vinyl", "best aluminum u channel for vinyl fence", "Best Galvanized & Aluminum Bottom-Rail U-Channels to Stop Vinyl Sag"),
    ("best-4x4-side-mount-deck-and-fence-anchors", "best side mount 4x4 fence post bracket", "Best Fascia & Side-Mount Steel Post Brackets for Deck-Edge Privacy Walls"),
    ("best-privacy-fence-wind-brace-anchors", "best steel brace for leaning wood fence", "Best Ground-Stake Angle Braces to Stabilize Wind-Leaning Privacy Fences"),
    ("best-plastic-post-caps-black-economy-pack", "best budget black plastic 4x4 post caps", "Best UV-Stabilized Black Polypropylene 4x4 Pyramid Caps (24-Pack Value)"),
    ("best-2-3-8-black-chain-link-dome-caps", "best black 2-3/8 chain link post caps", "Best Pressed-Steel & Cast Aluminum Dome Caps for 2-3/8\" & 1-5/8\" Pipe"),
    ("best-acorn-and-ball-top-iron-post-finials", "best wrought iron post finials 2x2", "Best Forged Steel Ball, Spear & Acorn Post Finials for 2\" Iron Posts"),
    ("best-concrete-pier-brackets-for-4x4-posts", "best wet set concrete 4x4 post anchor", "Best Wet-Set Embedded Steel Post Anchors for Keeping 4x4 Wood Above Concrete"),
    ("best-epoxy-anchoring-adhesive-for-core-drilling", "best concrete epoxy for fence post core holes", "Best Two-Part Structural Anchoring Epoxy for Core-Drilled Wall Posts"),
    ("best-hog-wire-panel-retainer-clamps-black", "best clips to attach hog wire to wood posts", "Best Heavy Black Stainless Clamps & Screws for Mounting 4-Gauge Hog Wire"),
    ("best-6x6-copper-pyramid-post-caps-gates", "best 6x6 copper fence post cap", "Best Solid Copper & Cedar 6x6 Pyramid Post Caps for Driveway Columns"),
    ("best-solar-downlight-fence-cap-lights", "best downward glow solar fence post lights", "Best Architectural Downward-Glow Solar Post Lights (Dark-Sky & HOA Friendly)"),
    ("best-round-wood-post-dome-caps-3-4-5-inch", "best galvanized round wood post cap", "Best Galvanized Dome Caps for Round Pressure-Treated Farm & Split Posts"),
    ("best-vinyl-privacy-post-extension-sleeves", "best vinyl post extender sleeve 5x5", "Best Internal PVC Couplers & Extension Sleeves to Raise 5x5 Vinyl Posts"),
    ("best-fence-bracket-kits-for-patio-privacy-walls", "best concrete anchors for patio privacy screen", "Best Surface-Mount Patio Anchor & Post Kits for Freestanding Privacy Walls"),
    ("best-decorative-black-steel-corner-straps", "best black steel corner brackets for gates", "Best Black Powder-Coated Mending Plates & T-Straps for Custom Wood Fences"),
    ("best-post-collar-anchors-for-asphalt-driveways", "best fence post base for asphalt", "Best Heavy Steel Base Plates & Asphalt Spikes for Driveway Gate Posts"),
    ("best-4x4-flat-top-aluminum-post-caps", "best flat top black 4x4 post caps", "Best Sleek Flat-Top Matte Black Aluminum 4x4 Caps for Horizontal Fences"),
]
for i, (sl, kw, tt) in enumerate(s11_more):
    s11_specs.append((sl, kw, tt, pick_prods("post-bases-anchors-caps-and-brackets", i, 2)))
assert len(s11_specs) == 60, len(s11_specs)
add_transactional_silo("post-bases-anchors-caps-and-brackets", s11_specs)

# SILO 12: fence-stains-sealers-and-paint-sprayers (55 pages)
s12_specs = [
    ("best-wood-fence-stains-and-sealers", "best wood fence stain and sealer", "Best Exterior Penetrating Oil Wood Fence Stains & UV Sealers", ["ready-seal-5gal-wood-fence-stain-cedar", "olympic-maximum-waterproofing-fence-sealant-5gal"]),
    ("ready-seal-5-gallon-cedar-fence-stain-review", "ready seal 5 gallon stain review", "Ready Seal 5-Gallon Natural Cedar Oil Stain Review: Coverage & Pros/Cons", ["ready-seal-5gal-wood-fence-stain-cedar", "wagner-flexio-hvlp-fence-stain-sprayer"]),
    ("best-5-gallon-fence-stain-pails-for-200ft", "best 5 gallon wood fence stain", "Best 5-Gallon Wood Fence Stain Pails for 150–300 Linear Foot Yards", ["ready-seal-5gal-wood-fence-stain-cedar", "graco-magnum-x5-airless-fence-sprayer"]),
    ("best-stain-for-western-red-cedar-fences", "best stain for cedar fence", "Best Semi-Transparent & Clear Oil Stains for Western Red Cedar Fences", ["ready-seal-5gal-wood-fence-stain-cedar", "ready-seal-1gal-pecan-dark-walnut-stain"]),
    ("best-stain-for-pressure-treated-pine-fences", "best stain for pressure treated pine fence", "Best Waterproofing Stains & Sealers for Pressure-Treated Pine Fences", ["olympic-maximum-waterproofing-fence-sealant-5gal", "copper-green-end-cut-wood-preservative"]),
    ("best-solid-color-acrylic-fence-stains", "best solid color wood fence stain", "Best Solid-Color Acrylic Fence Stains for Covering Older Weathered Wood", ["solid-color-acrylic-wood-fence-stain-5gal", "graco-magnum-x5-airless-fence-sprayer"]),
    ("best-hvlp-fence-stain-and-paint-sprayers", "best hvlp fence stain sprayer", "Best Handheld HVLP Stain & Paint Sprayers for Backyard Wood Fences", ["wagner-flexio-hvlp-fence-stain-sprayer", "5in-stain-brush-extension-pole-pad-kit"]),
    ("best-airless-fence-paint-sprayers-5-gallon", "best airless fence paint sprayer", "Best Airless 5-Gallon Direct-Feed Sprayers for Fast Wood Fence Staining", ["graco-magnum-x5-airless-fence-sprayer", "canvas-drop-cloths-9x12-2pk-spraying"]),
    ("best-pump-sprayers-for-oil-based-fence-stain", "best pump sprayer for wood fence stain", "Best Viton-Seal 2-Gal & 3-Gal Pump Sprayers for Oil-Based Fence Stains", ["chapin-2gal-viton-fence-deck-pump-sprayer", "ready-seal-5gal-wood-fence-stain-cedar"]),
    ("best-wood-fence-cleaners-and-brighteners", "best wood fence cleaner and brightener", "Best Oxygenated Wood Fence Cleaners & Mill-Glaze Brighteners Before Staining", ["oxygenated-wood-fence-cleaner-brightener", "electric-pressure-washer-2100psi-fence-prep"]),
    ("best-electric-pressure-washers-for-fences", "best pressure washer for wood and vinyl fence", "Best 2000–2300 PSI Electric Pressure Washers for Safe Vinyl & Wood Prep", ["electric-pressure-washer-2100psi-fence-prep", "oxygenated-wood-fence-cleaner-brightener"]),
    ("best-fence-stain-brushes-and-pad-kits", "best brush and pad for staining wood fence", "Best 5-Inch Stain Brushes, Pad Applicators & Extension Poles for Fences", ["5in-stain-brush-extension-pole-pad-kit", "chapin-2gal-viton-fence-deck-pump-sprayer"]),
    ("best-end-cut-wood-preservative-sealers", "best end cut wood preservative fence post", "Best Copper-Green End-Cut Wood Preservatives for Trimmed Treated Posts", ["copper-green-end-cut-wood-preservative", "ready-seal-1gal-pecan-dark-walnut-stain"]),
    ("best-cold-galvanizing-and-rust-fence-paints", "best rust preventative paint for metal fence", "Best Cold Galvanizing Sprays & Matte-Black Enamels for Iron & Pipe Fences", ["galvanized-cold-spray-rust-inhibitor-paint", "3m-organic-vapor-respirator-goggles-kit"]),
]
s12_more = [
    ("best-clear-waterproofing-sealer-for-new-cedar", "best clear wood sealer for cedar fence", "Best Clear UV Waterproofing Sealers That Preserve Natural Red Cedar"),
    ("best-pecan-and-dark-walnut-wood-fence-stains", "best dark walnut cedar fence stain", "Best Pecan, Mission Brown & Dark Walnut Oil Stains for Privacy Fences"),
    ("best-black-exterior-wood-fence-stain", "best black wood fence stain", "Best Matte-Black Solid & Semi-Solid Stains for Modern Horizontal Fences"),
    ("best-gray-and-driftwood-fence-stains", "best driftwood gray wood fence stain", "Best Driftwood & Slate Gray Weathered-Look Wood Fence Stains"),
    ("best-transparent-uv-oil-for-redwood-fences", "best stain for california redwood fence", "Best Penetrating Redwood Oil Stains to Prevent Sun Blackening"),
    ("best-stain-for-shadowbox-and-lattice-fences", "best sprayer for shadowbox fence", "Best Sprayers & Angle Brushes for Staining Tight Shadowbox Fence Gaps"),
    ("wagner-flexio-3500-vs-5000-for-fence-staining", "wagner flexio 3500 vs 5000 fence stain", "Wagner Flexio 3500 vs. 5000 vs. Control Spray for 200 LF Fences"),
    ("graco-magnum-project-painter-plus-vs-x5", "graco project painter plus vs x5 fence", "Graco Project Painter Plus vs. Magnum X5: Which Airless Sprayer Wins?"),
    ("best-cordless-battery-fence-stain-sprayers", "best cordless battery paint sprayer for fence", "Best 18V/20V Cordless Paint & Stain Sprayers for Remote Yard Runs"),
    ("best-backpack-sprayers-for-fence-staining", "best backpack sprayer for fence stain", "Best 4-Gallon Backpack Pump & Battery Sprayers for Long Fence Lines"),
    ("best-rough-surface-stain-rollers-for-cedar", "best roller nap for rough sawn cedar fence", "Best 3/4-Inch & 1-1/4-Inch Thick-Nap Stain Rollers for Rough Cedar"),
    ("best-fence-stain-pad-refills-and-poles", "best deck and fence stain pad applicator", "Best Pivot-Head Fence Stain Pads & Telescoping Aluminum Poles"),
    ("best-vinyl-fence-algae-and-mildew-wash", "best vinyl fence cleaner concentrate", "Best No-Scrub Vinyl Fence Wash Concentrates for Green Algae & Sprinkler Rust"),
    ("best-mold-and-algae-preventative-fence-spray", "best algae preventative spray for wood fence", "Best Zinc & Wet-and-Forget Concentrates to Stop Green Fence Mildew"),
    ("best-rotary-surface-and-fan-nozzles-fence-wash", "best pressure washer nozzle for wood fence", "Best 25° & 40° Quick-Connect Pressure Washer Tips Safe for Cedar"),
    ("best-overspray-shields-and-canvas-drop-cloths", "best drop cloth for spraying fence stain", "Best Canvas Drop Cloths & Cardboard Shields to Protect Neighbor Cars"),
    ("best-respirators-and-goggles-for-oil-staining", "best respirator mask for spraying wood stain", "Best 3M Organic Vapor Respirators & Splash Goggles for Oil Staining"),
    ("best-wood-pin-moisture-meters-for-fences", "best wood moisture meter before staining", "Best Pin-Type Digital Wood Moisture Meters to Time New Pine Staining"),
    ("best-stain-sprayer-cleaning-and-pump-armor", "best airless sprayer pump armor fluid", "Best Pump Protector Fluids & Mineral Spirit Kits to Maintain Sprayers"),
    ("best-1-gallon-touch-up-stains-for-gates", "best 1 gallon wood stain for fence gate", "Best 1-Gallon Oil & Acrylic Stain Jugs for Gate Repairs & Planters"),
    ("best-mineral-spirits-and-stain-removers", "best fence stain stripper and remover", "Best Safe Wood Stain Strippers for Fixing Peeling Latex Fence Paint"),
    ("best-black-matte-paint-for-wrought-iron-fences", "best paint for wrought iron fence brush or spray", "Best Direct-to-Metal Rust-Stopping Paints for Wrought Iron Fences"),
    ("best-white-paint-for-wooden-picket-fences", "best exterior white paint for wood picket fence", "Best Breathable Self-Priming White Paints for Wood Picket Fences"),
    ("best-green-and-black-chain-link-touch-up-paint", "best spray paint for chain link fence", "Best Rust-Resistant Black & Galvanized Sprays for Refreshing Chain-Link"),
    ("best-wood-filler-and-epoxy-for-fence-posts", "best outdoor wood epoxy filler for fence", "Best Paintable Exterior Wood Epoxy Putties for Cracked Fence Rails"),
    ("best-split-rail-fungicide-and-oil-treatments", "best preservative oil for split rail fence", "Best Deep-Penetrating Oil Treatments for Weathered Split-Rail Fences"),
    ("best-sun-block-uv-oil-for-southern-cedar", "best uv stain for texas cedar fence", "Best High-Pigment UV Oil Stains for Intense Texas & Arizona Sun"),
    ("best-cold-weather-penetrating-wood-sealers", "best wood fence stain for cold weather", "Best Low-Temp Oil Stains You Can Apply Down to 40°F in Fall"),
    ("best-ecofriendly-low-voc-fence-stains", "best low voc pet safe fence stain", "Best Low-VOC, Pet-Safe & Plant-Safe Exterior Wood Fence Stains"),
    ("best-stain-stirring-paddles-for-5-gallon-pails", "best paint mixer drill bit 5 gallon", "Best Steel Spiral Mixing Paddles for 5-Gallon Heavy-Pigment Stain Pails"),
    ("best-pressure-washer-extension-wands-for-8ft", "best pressure washer wand for 8ft fence", "Best Angled Gutter & Extension Wands for Washing Tall 8-Ft Fences"),
    ("best-wire-brushes-for-prepping-rusty-iron", "best wire brush cup wheel for wrought iron", "Best Brass & Carbon Steel Wire Brushes for Prepping Rusty Iron Fences"),
    ("best-painter-suits-and-nitrile-gloves-staining", "best disposable coveralls for spraying fence", "Best Breathable Hooded Spray Suits & Chemical Gloves for Staining Days"),
    ("best-hose-end-foam-cannons-for-vinyl-fences", "best foam cannon for washing vinyl fence", "Best Garden-Hose & Pressure-Washer Foam Cannons for Fast Vinyl Washing"),
    ("best-deck-and-fence-scrub-brushes-long-handle", "best stiff deck brush for fence cleaning", "Best Long-Handle Stiff-Bristle Scrub Brushes for Applying Wood Brightener"),
    ("best-spray-tips-for-fine-finish-fence-stains", "best airless spray tip size for fence stain", "Best Reversible Airless Spray Tips (311, 413, 515) for Thin Oil Stains"),
    ("best-stain-bucket-liners-and-pour-spouts", "best 5 gallon pail pour spout lid", "Best Snap-On 5-Gallon Pail Pour Spouts & Strainer Bags for Sprayers"),
    ("best-tung-and-linseed-blend-fence-oils", "best natural oil finish for cedar fence", "Best Exterior UV-Inhibited Tung & Linseed Oil Blends for Cedar"),
    ("best-semi-solid-stains-for-two-tone-lumber", "best semi solid wood fence stain", "Best Semi-Solid Stains to Blend Mismatched Old & New Fence Pickets"),
    ("best-masonry-waterproof-sealers-for-cmu-walls", "best clear sealer for cinder block fence wall", "Best Breathable Siloxane Sealers for Protecting CMU & Brick Fence Walls"),
    ("best-composite-fence-cleaner-and-scuff-removers", "best cleaner for composite fence panels", "Best Gentle Composite Fence Cleaners That Lift Bird Marks & Hard Water"),
]
for i, (sl, kw, tt) in enumerate(s12_more):
    s12_specs.append((sl, kw, tt, pick_prods("fence-stains-sealers-and-paint-sprayers", i, 2)))
assert len(s12_specs) == 55, len(s12_specs)
add_transactional_silo("fence-stains-sealers-and-paint-sprayers", s12_specs)

# SILO 13: no-dig-fencing-privacy-screens-and-layout-tools (55 pages)
s13_specs = [
    ("best-no-dig-metal-dog-fence-panels", "best no dig dog fence panels", "Best No-Dig Rustproof Metal Dog Fence Panel Kits With Gates", ["no-dig-decorative-metal-dog-fence-panels", "galvanized-hardware-cloth-1-2in-dig-guard"]),
    ("best-no-dig-vinyl-privacy-screen-kits", "best no dig vinyl privacy fence screen", "Best No-Dig White Vinyl Privacy Screen Panels for AC Units & Patios", ["no-dig-vinyl-ac-trash-privacy-screen", "hdpe-6ft-50ft-fence-privacy-screen"]),
    ("best-hdpe-privacy-screens-for-chain-link", "best chain link fence privacy screen", "Best 6-Ft x 50-Ft Heavy-Duty 170-GSM HDPE Privacy Screens for Chain-Link", ["hdpe-6ft-50ft-fence-privacy-screen", "black-pvc-chain-link-privacy-slats"]),
    ("best-locking-pvc-privacy-slats-chain-link", "best chain link privacy slats", "Best Bottom-Locking PVC Chain-Link Privacy Slats for 4ft & 6ft Fences", ["black-pvc-chain-link-privacy-slats", "hdpe-6ft-50ft-fence-privacy-screen"]),
    ("best-black-vinyl-coated-welded-wire-rolls", "best black vinyl coated welded wire", "Best 14-Gauge Black Vinyl-Coated Welded Wire Rolls for Hog-Wire & Dogs", ["black-vinyl-coated-welded-wire-roll-4x50", "no-dig-decorative-metal-dog-fence-panels"]),
    ("best-galvanized-hardware-cloth-dig-guards", "best hardware cloth for dog dig barrier", "Best 19-Gauge 1/2-Inch Galvanized Hardware Cloth Rolls for Dog Dig-Guards", ["galvanized-hardware-cloth-1-2in-dig-guard", "no-dig-decorative-metal-dog-fence-panels"]),
    ("best-solar-electric-fence-energizer-chargers", "best solar electric fence charger", "Best Low-Impedance Solar Electric Fence Energizers for Gardens & Acreage", ["solar-electric-fence-energizer-charger", "black-vinyl-coated-welded-wire-roll-4x50"]),
    ("best-cordless-fence-picket-coil-nailers", "best cordless fence nailer", "Best 18V/20V Cordless 15° Coil Siding & Fence Picket Nailers", ["cordless-framing-fence-picket-nailer-21deg", "hot-dipped-galvanized-ring-shank-fence-nails"]),
    ("best-stainless-ring-shank-coil-fence-nails", "best stainless steel fence nails", "Best 304 Stainless & Galvanized Ring-Shank Coil Fence Nails (1-7/8\"–2-1/4\")", ["hot-dipped-galvanized-ring-shank-fence-nails", "cordless-framing-fence-picket-nailer-21deg"]),
    ("best-coated-star-drive-exterior-fence-screws", "best exterior fence screws", "Best Bulk 5-lb Tubs of T-25 Star-Drive Coated Exterior Fence Screws", ["exterior-star-drive-coated-fence-screws-5lb", "cordless-framing-fence-picket-nailer-21deg"]),
    ("best-outdoor-green-laser-levels-for-fences", "best outdoor laser level for fencing", "Best Self-Leveling Outdoor Green Laser Levels With Receivers for Slopes", ["outdoor-green-rotary-cross-line-laser-level", "fiberglass-330ft-tape-measure-layout-kit"]),
    ("best-330ft-survey-tapes-and-string-line-kits", "best 300 ft tape measure for fence layout", "Best 330-Foot Fiberglass Tape Measures & Mason String Layout Kits", ["fiberglass-330ft-tape-measure-layout-kit", "magnetic-fence-post-level-hands-free-4pk"]),
    ("best-magnetic-wrap-around-fence-post-levels", "best magnetic fence post level", "Best Hands-Free 2-Axis Magnetic Post & Pipe Levels for Straight Posts", ["magnetic-fence-post-level-hands-free-4pk", "outdoor-green-rotary-cross-line-laser-level"]),
    ("best-vinyl-fence-rail-notcher-crimper-tools", "best vinyl fence rail notcher tool", "Best Compound-Leverage Vinyl Fence Rail Notcher & Crimper Tools", ["vinyl-fence-panel-hole-saw-notcher-tool", "magnetic-fence-post-level-hands-free-4pk"]),
]
s13_more = [
    ("best-4ft-hdpe-chain-link-privacy-screens", "best 4ft x 50ft fence privacy screen", "Best 4-Ft x 50-Ft Black & Green HDPE Windscreens for Short Chain-Link"),
    ("best-8ft-commercial-privacy-windscreens", "best 8ft fence privacy screen", "Best 8-Ft Commercial HDPE Fence Windscreens for Courts & Construction"),
    ("best-faux-ivy-privacy-hedge-panels-for-fences", "best artificial ivy privacy screen for fence", "Best UV-Protected Faux Ivy Hedge Panels for Ugly Chain-Link & Patios"),
    ("best-48-inch-tall-no-dig-dog-fence-for-jumpers", "best 48 inch no dig dog fence", "Best 48-Inch Tall No-Dig Steel Fence Panels for Medium & Jumping Dogs"),
    ("best-no-dig-rabbit-and-garden-border-fences", "best no dig garden rabbit fence", "Best Tight-Spacing No-Dig Metal Garden Borders to Stop Rabbits & Puppies"),
    ("best-no-dig-decorative-trash-can-screens", "best outdoor trash can privacy screen", "Best 2-Panel & 3-Panel No-Dig Cedar & Vinyl Trash Can Privacy Screens"),
    ("best-pool-equipment-enclosure-privacy-kits", "best pool pump privacy fence kit", "Best Louvered Vinyl & Cedar Pool Pump Enclosure Screens (Zero Concrete)"),
    ("best-winged-top-lock-chain-link-slats", "best winged chain link privacy slats", "Best Winged Vertical Privacy Slats for 90% Chain-Link Blockage"),
    ("best-wood-look-tan-chain-link-privacy-slats", "best redwood tan chain link privacy slats", "Best Redwood & Desert Tan Chain-Link Slats to Match Wood Fences"),
    ("best-heavy-uv-zip-ties-for-fence-screens", "best uv resistant zip ties for fence screen", "Best 50-lb & 120-lb UV-Black Nylon Zip Ties & Galvanized Hog Rings"),
    ("best-welded-wire-100ft-rolls-for-deer-fences", "best 6ft x 100ft deer fence roll", "Best 6-Ft & 7.5-Ft x 100-Ft Poly & Coated Wire Deer Fence Rolls"),
    ("best-6ft-black-welded-wire-for-modern-fences", "best black welded wire 6ft roll", "Best 6-Ft Black Vinyl-Coated 14-Gauge Wire Rolls for Tall Dog Runs"),
    ("best-galvanized-fence-staples-and-staple-guns", "best fence staple gun cordless", "Best Cordless Fence Staplers & Barbed Staples for Wire-to-Wood Framing"),
    ("best-hog-ring-pliers-for-wire-fencing", "best hog ring pliers for fence wire", "Best Spring-Loaded Hog Ring Pliers & Galvanized Rings for Tension Wire"),
    ("best-chain-link-fence-stretcher-puller-bars", "best chain link fence stretcher bar", "Best 4-Ft & 6-Ft Steel Chain-Link Stretcher Bars & Come-Along Pullers"),
    ("best-wiggle-wire-and-cattle-panel-clips", "best clips for cattle panel fence", "Best Stainless Fence Clamps & Lag Screws for 4x16 Cattle & Hog Panels"),
    ("best-temporary-orange-safety-snow-fencing", "best orange safety snow fence roll", "Best 4-Ft x 100-Ft Heavy-Duty Barrier Mesh & T-Posts for Temporary Yards"),
    ("best-portable-rv-camping-dog-exercise-pens", "best portable metal dog fence for yard", "Best Heavy-Duty Folding 8-Panel & 16-Panel Metal Dog Pens for Camping & Patios"),
    ("best-retractable-patio-side-awning-privacy", "best retractable outdoor privacy fence screen", "Best Retractable Side-Awning Privacy Screens for Concrete Patio Edges"),
    ("best-solar-fence-charger-kits-with-polywire", "best electric garden fence kit", "Complete Electric Garden Fence Kits: Solar Charger, Polywire & Step-In Posts"),
    ("best-21-degree-framing-nailers-for-fence-rails", "best framing nailer for 2x4 fence rails", "Best 21-Degree Cordless Framing Nailers for Fast 2x4 Fence Stringer Work"),
    ("best-304-stainless-1-5-8-fence-picket-screws", "best stainless steel fence screws 1-5/8", "Best 304 Stainless T-25 #8 x 1-5/8\" Screws for Zero Cedar Bleed Streaks"),
    ("best-black-exterior-screws-for-horizontal-cedar", "best black screws for cedar fence", "Best Matte-Black Coated Exterior Screws for Invisible Horizontal Trim"),
    ("best-laser-distance-meters-for-fence-quotes", "best outdoor laser distance measurer", "Best Red & Green Outdoor Laser Distance Measurers (330-Ft Viewfinder)"),
    ("best-measuring-wheels-for-large-acreage-fences", "best measuring wheel for fence estimating", "Best 12-Inch Contractor Measuring Wheels for Accurate Acreage Takeoffs"),
    ("best-line-levels-and-mason-string-blocks", "best mason string line and level kit", "Best High-Visibility Twisted Mason Twine & Brass String Line Levels"),
    ("best-90-degree-framing-squares-for-gate-builds", "best carpenter square for building gates", "Best Anodized Aluminum Framing & Rafter Squares for Square Gate Corners"),
    ("best-picket-spacing-jigs-and-spacer-blocks", "best horizontal fence spacer jig", "Best 1/4\", 3/8\" & 1/2\" Horizontal Fence Slat Spacer Jigs & Gauges"),
    ("best-vinyl-fence-panel-disassembly-tools", "best vinyl fence rail removal tool", "Best Stainless Steel Vinyl Fence Rail Removal Tools for Panel Swaps"),
    ("best-chain-link-wire-twisting-drill-chucks", "best chain link tie wire drill chuck", "Best Drill-Chuck Wire Twisting Tools for Fast Chain-Link Tie Wires"),
    ("best-4x4-post-alignment-plumb-jigs", "best magnetic fence post level 3 pack", "Best Multi-Pack Magnetic Post Levels for Checking Whole Fence Bays"),
    ("best-marking-flags-and-landscape-spray-paint", "best boundary marking flags and spray", "Best 100-Pack Utility Marking Flags & Inverted Striping Paint for Layout"),
    ("best-portable-workbench-sawhorses-for-fence-cuts", "best folding sawhorses for cutting fence pickets", "Best Heavy-Duty Folding Sawhorses & Clamps for Cutting Fence Lumber"),
    ("best-cordless-circular-saws-for-fence-framing", "best cordless circular saw for 2x4 fence", "Best 7-1/4\" Brushless Circular Saws for Straight Gate & Picket Cuts"),
    ("best-cordless-jigsaws-for-dog-ear-and-scallops", "best jigsaw for cutting fence picket tops", "Best Brushless Jigsaws for Trimming Dog-Ear, French Gothic & Scalloped Tops"),
    ("best-barbed-wire-unroller-and-splicing-kits", "best wire fence crimper splicing tool", "Best Fence Wire Splicing Sleeves, Crimpers & Spinning Jenny Unrollers"),
    ("best-under-fence-dig-guard-spike-panels", "best under fence dog dig guard spikes", "Best 17\" & 24\" Hammer-In Metal Dig-Guard Spikes for Existing Fences"),
    ("best-split-rail-wire-mesh-fastener-kits", "best fence staples for attaching wire to wood", "Best Coated Screw-In Fence Staples vs. Galvanized U-Nails for Welded Wire"),
    ("best-deck-mounted-privacy-lattice-frame-kits", "best patio privacy screen frame kit", "Best Aluminum Frame Kits for 4x8 Composite & Vinyl Patio Privacy Panels"),
    ("best-cordless-impact-drivers-for-fence-screws", "best impact driver for fence building", "Best Compact Brushless 1/4\" Impact Drivers for 2,000+ Fence Screws"),
    ("best-fence-contractor-tool-belt-and-pouches", "best carpenter tool pouch for fence builders", "Best Framing Tool Belts & Magnetic Screw Pouches for All-Day Fence Builds"),
]
for i, (sl, kw, tt) in enumerate(s13_more):
    s13_specs.append((sl, kw, tt, pick_prods("no-dig-fencing-privacy-screens-and-layout-tools", i, 2)))
assert len(s13_specs) == 55, len(s13_specs)
add_transactional_silo("no-dig-fencing-privacy-screens-and-layout-tools", s13_specs)


# Assign rich cross-silo & intra-silo relatedPaths (4 valid paths per entry)
BY_PILLAR = defaultdict(list)
for e in ENTRIES:
    if not e["isPillar"]:
        BY_PILLAR[e["pillar"]].append(e["path"])

CALC_PATHS = [
    "/fence-cost-calculator/",
    "/fence-material-and-post-calculator/",
    "/wood-vs-vinyl-fence-lifespan-calculator/",
]

for idx, e in enumerate(ENTRIES):
    rel = []
    # 1. Link to own pillar hub (if not hub) or calculator
    hub_path = f"/{e['pillar']}/"
    if not e["isPillar"]:
        rel.append(hub_path)
    # 2. Appropriate calculator
    if e["pillar"] in ("fence-post-concrete-and-takeoff-math", "post-bases-anchors-caps-and-brackets"):
        rel.append("/fence-material-and-post-calculator/")
    elif e["pillar"] == "fence-material-comparisons-and-lifespan":
        rel.append("/wood-vs-vinyl-fence-lifespan-calculator/")
    else:
        rel.append("/fence-cost-calculator/")

    # 3. 2 sibling articles from same pillar
    siblings = BY_PILLAR[e["pillar"]]
    for off in (1, 3, 7, 11):
        cand = siblings[(idx + off) % len(siblings)]
        if cand != e["path"] and cand not in rel:
            rel.append(cand)
        if len(rel) >= 4:
            break

    # 4. 1 transactional or informational cross-link
    cross_pil = "gate-hardware-latches-hinges-and-openers" if not e["isTransactional"] else "fence-cost-by-material-and-style"
    cross_pool = BY_PILLAR[cross_pil]
    cand = cross_pool[idx % len(cross_pool)]
    if cand not in rel:
        rel.append(cand)

    e["relatedPaths"] = rel[:5]

(DATA / "keyword_map.json").write_text(json.dumps(ENTRIES, indent=2) + "\n")

pillars = sum(1 for e in ENTRIES if e["isPillar"])
info = sum(1 for e in ENTRIES if not e["isPillar"] and not e["isTransactional"])
trans = sum(1 for e in ENTRIES if not e["isPillar"] and e["isTransactional"])
print(f"Generated keyword_map.json: {len(ENTRIES)} total ({pillars} hubs + {info} SEO + {trans} transactional).")
