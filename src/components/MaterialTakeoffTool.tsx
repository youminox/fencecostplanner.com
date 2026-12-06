"use client";

import { useMemo, useState } from "react";
import { calculateMaterialTakeoff } from "@/lib/pricing";
import { getContextualAmazonProducts } from "@/lib/amazon";
import AmazonAffiliateBox from "./AmazonAffiliateBox";

export default function MaterialTakeoffTool() {
  const [linearFeet, setLinearFeet] = useState(200);
  const [heightFt, setHeightFt] = useState<4 | 6 | 8>(6);
  const [postSpacingFt, setPostSpacingFt] = useState<6 | 8>(8);
  const [style, setStyle] = useState<"standard" | "board-on-board" | "shadowbox">("standard");
  const [walkGates, setWalkGates] = useState(1);
  const [doubleGates, setDoubleGates] = useState(0);
  const [holeDepthInches, setHoleDepthInches] = useState(30);

  const t = useMemo(
    () =>
      calculateMaterialTakeoff({
        linearFeet,
        heightFt,
        postSpacingFt,
        style,
        walkGates,
        doubleGates,
        holeDepthInches,
      }),
    [linearFeet, heightFt, postSpacingFt, style, walkGates, doubleGates, holeDepthInches]
  );

  const products = useMemo(
    () =>
      getContextualAmazonProducts({
        productIds: [
          "ego-40v-60v-cordless-earth-auger-8in",
          "sika-postfix-expanding-fence-post-foam",
          "adjust-a-gate-steel-no-sag-kit-60",
          "ready-seal-5gal-wood-fence-stain-cedar",
          "exterior-star-drive-coated-fence-screws-5lb",
          "magnetic-fence-post-level-hands-free-4pk",
        ],
        count: 6,
      }),
    []
  );

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-[var(--line)] bg-white p-6 sm:p-8 shadow-lg">
        <p className="eyebrow">Exact Lumber & Footing Math</p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-fcpink">
          Fence Post, Concrete Bag & Material Takeoff Calculator
        </h2>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-extrabold uppercase text-fcpforest">
                <span>Linear Footage</span>
                <span className="font-black text-fcpink">{linearFeet} LF</span>
              </div>
              <input
                type="range"
                min={30}
                max={600}
                step={5}
                value={linearFeet}
                onChange={(e) => setLinearFeet(Number(e.target.value))}
                className="mt-2 w-full accent-[#14532d]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="text-xs font-extrabold uppercase text-fcpforest">Height</span>
                <select
                  value={heightFt}
                  onChange={(e) => setHeightFt(Number(e.target.value) as 4 | 6 | 8)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 text-xs font-bold"
                >
                  <option value={4}>4 Feet (2-Rail)</option>
                  <option value={6}>6 Feet (3-Rail)</option>
                  <option value={8}>8 Feet (4-Rail)</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-extrabold uppercase text-fcpforest">Post Spacing</span>
                <select
                  value={postSpacingFt}
                  onChange={(e) => setPostSpacingFt(Number(e.target.value) as 6 | 8)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 text-xs font-bold"
                >
                  <option value={8}>8 ft On-Center</option>
                  <option value={6}>6 ft High-Wind</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-extrabold uppercase text-fcpforest">Picket Style</span>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value as "standard" | "board-on-board" | "shadowbox")}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 text-xs font-bold"
                >
                  <option value="standard">Dog-Ear Edge-to-Edge</option>
                  <option value="board-on-board">Board-on-Board (1.5&quot; overlap)</option>
                  <option value="shadowbox">Shadowbox Alternating</option>
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="text-xs font-extrabold uppercase text-fcpforest">Footing Depth</span>
                <select
                  value={holeDepthInches}
                  onChange={(e) => setHoleDepthInches(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 text-xs font-bold"
                >
                  <option value={24}>24 in (Warm South)</option>
                  <option value={30}>30 in (Standard)</option>
                  <option value={36}>36 in (Midwest Frost)</option>
                  <option value={42}>42 in (Northern Frost)</option>
                  <option value={48}>48 in (Deep North)</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-extrabold uppercase text-fcpforest">Walk Gates</span>
                <select
                  value={walkGates}
                  onChange={(e) => setWalkGates(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 text-xs font-bold"
                >
                  {[0, 1, 2, 3].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-extrabold uppercase text-fcpforest">Double Gates</span>
                <select
                  value={doubleGates}
                  onChange={(e) => setDoubleGates(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 text-xs font-bold"
                >
                  {[0, 1, 2].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="rounded-2xl bg-[#07130e] p-6 text-white">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#a3e635]">
                Complete Takeoff Bill of Materials
              </span>
              <span className="font-display text-xl font-black">
                ~${t.estimatedMaterialsTotalUsd.toLocaleString("en-US")} Est. Lumber & Concrete
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-white/65">Total Posts (4x4 / Gate)</p>
                <p className="mt-1 font-display text-2xl font-black text-[#a3e635]">{t.totalPosts}</p>
                <p className="text-[11px] text-white/60">{t.linePosts} line + {t.terminalAndGatePosts} corner/gate</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-white/65">80-lb Concrete Bags</p>
                <p className="mt-1 font-display text-2xl font-black text-white">{t.concrete80lbBags}</p>
                <p className="text-[11px] text-white/60">or {t.expandingFoamPouches} PostFix pouches</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-white/65">5.5&quot; Pickets (incl. waste)</p>
                <p className="mt-1 font-display text-2xl font-black text-white">{t.picketsCount}</p>
                <p className="text-[11px] text-white/60">{t.railsCount} horizontal 2x4 rails</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-white/65">Fasteners (1,000-ct box)</p>
                <p className="mt-1 font-display text-xl font-black text-white">{t.fastenerBoxes} boxes</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-white/65">Oil Stain (Both Sides)</p>
                <p className="mt-1 font-display text-xl font-black text-amber-300">{t.stainGallonsBothSides} gallons</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-white/65">Post Hole Depth</p>
                <p className="mt-1 font-display text-xl font-black text-white">{holeDepthInches}&quot; deep</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AmazonAffiliateBox
        variant="showcase"
        sectionTitle="DIY Takeoff Tool & Hardware Checklist on Amazon"
        sectionSubtitle="Augers, expanding post foam, anti-sag gate kits, exterior screws, magnetic post levels, and penetrating cedar stain."
        products={products}
        source="calc-takeoff"
      />
    </div>
  );
}
