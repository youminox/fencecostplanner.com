"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  FENCE_MATERIALS,
  REGIONAL_RATES,
  calculateInstalledVsDiyCost,
  type FenceHeightKey,
  type SlopeKey,
  type SoilKey,
} from "@/lib/pricing";
import { getContextualAmazonProducts } from "@/lib/amazon";
import AmazonAffiliateBox from "./AmazonAffiliateBox";

export default function CalculatorWidget({ embedded = false }: { embedded?: boolean }) {
  const [materialSlug, setMaterialSlug] = useState("western-red-cedar-privacy");
  const [regionSlug, setRegionSlug] = useState("texas");
  const [linearFeet, setLinearFeet] = useState(180);
  const [height, setHeight] = useState<FenceHeightKey>("6ft");
  const [walkGates, setWalkGates] = useState(1);
  const [doubleGates, setDoubleGates] = useState(0);
  const [slope, setSlope] = useState<SlopeKey>("flat");
  const [soil, setSoil] = useState<SoilKey>("loam");
  const [tearOutOld, setTearOutOld] = useState(false);
  const [includePermit, setIncludePermit] = useState(false);

  const res = useMemo(
    () =>
      calculateInstalledVsDiyCost({
        materialSlug,
        regionSlug,
        linearFeet,
        height,
        walkGates,
        doubleGates,
        slope,
        soil,
        tearOutOldFence: tearOutOld,
        includePermitAndSurvey: includePermit,
      }),
    [materialSlug, regionSlug, linearFeet, height, walkGates, doubleGates, slope, soil, tearOutOld, includePermit]
  );

  const amazonPicks = useMemo(
    () =>
      getContextualAmazonProducts({
        pillar: res.material.bestAmazonCategory,
        slug: `${materialSlug}-${soil}`,
        material: res.material.categoryGroup,
        count: 3,
      }),
    [res.material.bestAmazonCategory, res.material.categoryGroup, materialSlug, soil]
  );

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[var(--line)] bg-white p-5 sm:p-8 shadow-[0_24px_60px_-34px_rgba(7,19,14,0.3)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div>
            <p className="eyebrow">Interactive US Fence Planner</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-fcpink">
              Installed vs. DIY Fence Cost Calculator
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {!embedded && (
              <Link href="/fence-material-and-post-calculator/" className="btn btn-ghost !py-2 !px-4 text-xs">
                Post & Concrete Takeoff →
              </Link>
            )}
            <Link href="/wood-vs-vinyl-fence-lifespan-calculator/" className="btn btn-primary !py-2 !px-4 text-xs">
              20-Yr Lifespan TCO →
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-extrabold uppercase tracking-wider text-fcpforest">
                  Fence Material & Style (21)
                </span>
                <select
                  value={materialSlug}
                  onChange={(e) => setMaterialSlug(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-fcpink outline-none focus:border-fcpforest"
                >
                  {FENCE_MATERIALS.map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.name} ({m.installedRangePerLf})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-extrabold uppercase tracking-wider text-fcpforest">
                  US State or Metro Area (65)
                </span>
                <select
                  value={regionSlug}
                  onChange={(e) => setRegionSlug(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-fcpink outline-none focus:border-fcpforest"
                >
                  {REGIONAL_RATES.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name} ({r.laborMultiplier}x labor · {r.requiredPostHoleDepthInches}&quot; hole)
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-fcpforest">
                <span>Total Perimeter Length (Linear Feet)</span>
                <span className="rounded-full bg-fcpstone px-3 py-0.5 text-sm font-black text-fcpink">
                  {linearFeet} LF
                </span>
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
              <div className="mt-1 flex justify-between text-[11px] text-[var(--muted)]">
                <span>30 LF (Side yard)</span>
                <span>180 LF (1/4 acre)</span>
                <span>350 LF (1/2 acre)</span>
                <span>600 LF (Large lot)</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-fcpforest block">
                  Height
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {(["4ft", "6ft", "8ft"] as FenceHeightKey[]).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setHeight(h)}
                      className={`rounded-xl py-2 text-xs font-extrabold border transition ${
                        height === h
                          ? "bg-[#14532d] text-white border-[#14532d]"
                          : "bg-slate-50 text-fcpink border-[var(--line)]"
                      }`}
                    >
                      {h.replace("ft", " ft")}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="text-xs font-extrabold uppercase tracking-wider text-fcpforest">
                  Walk Gates (3–4 ft)
                </span>
                <select
                  value={walkGates}
                  onChange={(e) => setWalkGates(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 text-xs font-bold text-fcpink"
                >
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Walk Gate" : "Walk Gates"}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-extrabold uppercase tracking-wider text-fcpforest">
                  Double Gates (10–14 ft)
                </span>
                <select
                  value={doubleGates}
                  onChange={(e) => setDoubleGates(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 text-xs font-bold text-fcpink"
                >
                  {[0, 1, 2].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Double Gate" : "Double Gates"}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-extrabold uppercase tracking-wider text-fcpforest">
                  Yard Slope / Grading
                </span>
                <select
                  value={slope}
                  onChange={(e) => setSlope(e.target.value as SlopeKey)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 text-xs font-bold text-fcpink"
                >
                  <option value="flat">Flat Yard (0%–4% Grade)</option>
                  <option value="moderate">Moderate Slope / Racked (+14% Labor)</option>
                  <option value="steep">Steep Slope / Stepped Panels (+28% Labor)</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-extrabold uppercase tracking-wider text-fcpforest">
                  Soil & Digging Condition
                </span>
                <select
                  value={soil}
                  onChange={(e) => setSoil(e.target.value as SoilKey)}
                  className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2 text-xs font-bold text-fcpink"
                >
                  <option value="loam">Standard Dirt / Loam</option>
                  <option value="clay">Dense Clay / Tree Roots (+12% Labor)</option>
                  <option value="rock">Rocky / Caliche / Limestone (+25% Labor)</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-slate-700">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={tearOutOld}
                  onChange={(e) => setTearOutOld(e.target.checked)}
                  className="h-4 w-4 accent-[#14532d]"
                />
                <span>Include Old Fence Tear-Out (+$4.50/LF)</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includePermit}
                  onChange={(e) => setIncludePermit(e.target.checked)}
                  className="h-4 w-4 accent-[#14532d]"
                />
                <span>Include Permit + Survey Allowance (+$775)</span>
              </label>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#07130e] to-[#14532d] p-6 text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#a3e635]">
                  {res.region.name} · {res.region.requiredPostHoleDepthInches}&quot; Post Depth
                </span>
                <span className="text-xs font-bold text-white/75">
                  {res.material.windRatingMph} mph wind rating
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 p-4 border border-white/15">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                    Pro Installed Estimate
                  </p>
                  <p className="mt-1 font-display text-3xl font-black text-white">
                    ${res.totalInstalledCost.toLocaleString("en-US")}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#a3e635]">
                    ${res.installedPerLf.toFixed(2)} / linear ft
                  </p>
                </div>

                <div className="rounded-2xl bg-[#10b981]/15 p-4 border border-[#34d399]/35">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#a3e635]">
                    DIY Materials Estimate
                  </p>
                  <p className="mt-1 font-display text-3xl font-black text-white">
                    ${res.diyTotalCost.toLocaleString("en-US")}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-emerald-200">
                    Save ${res.diySavings.toLocaleString("en-US")} vs. Pro
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-2 border-t border-white/15 pt-4 text-xs">
                <div className="flex justify-between">
                  <dt className="text-white/70">Fence Materials ({linearFeet} LF)</dt>
                  <dd className="font-bold">${res.materialCost.toLocaleString("en-US")}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/70">Contractor Labor ({res.region.laborMultiplier}x regional)</dt>
                  <dd className="font-bold">${res.laborCost.toLocaleString("en-US")}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/70">Gates ({walkGates} walk, {doubleGates} double)</dt>
                  <dd className="font-bold">${res.gatesCost.toLocaleString("en-US")}</dd>
                </div>
                {res.tearOutCost > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-white/70">Old Fence Tear-Out & Disposal</dt>
                    <dd className="font-bold">${res.tearOutCost.toLocaleString("en-US")}</dd>
                  </div>
                )}
                {res.permitAndSurveyCost > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-white/70">Permit & Boundary Survey</dt>
                    <dd className="font-bold">${res.permitAndSurveyCost.toLocaleString("en-US")}</dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-white/15 pt-2 text-[#a3e635]">
                  <dt className="font-bold">Post & Concrete Takeoff</dt>
                  <dd className="font-extrabold">
                    {res.postCount} posts · {res.concreteBags80lb} bags (80 lb)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 rounded-xl bg-black/25 p-3 text-[11px] text-white/80 leading-relaxed">
              <strong>Regional Soil Note ({res.region.stateCode}):</strong> {res.region.soilProfile}. {res.region.windZoneNotes}.
            </div>
          </div>
        </div>
      </div>

      <AmazonAffiliateBox
        variant="showcase"
        sectionTitle={`Recommended Tools & Supplies for ${res.material.shortName}`}
        sectionSubtitle="Top DIY augers, gate hardware, anchors, and UV sealers matched to your selected fence project on Amazon US."
        products={amazonPicks}
        source="calc-main"
      />
    </div>
  );
}
