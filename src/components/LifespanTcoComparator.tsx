"use client";

import { useMemo, useState } from "react";
import {
  FENCE_MATERIALS,
  calculate20YearLifespanTco,
  type FenceHeightKey,
} from "@/lib/pricing";
import { getContextualAmazonProducts } from "@/lib/amazon";
import AmazonAffiliateBox from "./AmazonAffiliateBox";

export default function LifespanTcoComparator() {
  const [matA, setMatA] = useState("western-red-cedar-privacy");
  const [matB, setMatB] = useState("white-vinyl-privacy");
  const [linearFeet, setLinearFeet] = useState(200);
  const [height, setHeight] = useState<FenceHeightKey>("6ft");
  const [diyStaining, setDiyStaining] = useState(true);

  const tco = useMemo(
    () =>
      calculate20YearLifespanTco({
        materialASlug: matA,
        materialBSlug: matB,
        linearFeet,
        height,
        diyStaining,
      }),
    [matA, matB, linearFeet, height, diyStaining]
  );

  const products = useMemo(
    () =>
      getContextualAmazonProducts({
        productIds: [
          "ready-seal-5gal-wood-fence-stain-cedar",
          "simpson-ez-mender-post-repair-plate",
          "vinyl-fence-gate-hardware-kit-stainless",
        ],
        count: 3,
      }),
    []
  );

  const maxCost = Math.max(tco.year20A, tco.year20B, 1000);
  const ptsA = tco.series
    .map((p, idx) => `${30 + (idx / 20) * 540},${210 - (p.costA / maxCost) * 180}`)
    .join(" ");
  const ptsB = tco.series
    .map((p, idx) => `${30 + (idx / 20) * 540},${210 - (p.costB / maxCost) * 180}`)
    .join(" ");

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-[var(--line)] bg-white p-6 sm:p-8 shadow-lg">
        <p className="eyebrow">20-Year Break-Even Math</p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-fcpink">
          Wood vs. Vinyl, Aluminum & Composite 20-Year Ownership Calculator
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="text-xs font-extrabold uppercase text-fcpcedar">Option A (Baseline)</span>
            <select
              value={matA}
              onChange={(e) => setMatA(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2.5 text-xs font-bold"
            >
              {FENCE_MATERIALS.map((m) => (
                <option key={m.slug} value={m.slug}>{m.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-extrabold uppercase text-fcpforest">Option B (Compare)</span>
            <select
              value={matB}
              onChange={(e) => setMatB(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2.5 text-xs font-bold"
            >
              {FENCE_MATERIALS.map((m) => (
                <option key={m.slug} value={m.slug}>{m.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-extrabold uppercase text-fcpforest">
              Perimeter ({linearFeet} LF)
            </span>
            <input
              type="range"
              min={60}
              max={500}
              step={10}
              value={linearFeet}
              onChange={(e) => setLinearFeet(Number(e.target.value))}
              className="mt-3 w-full accent-[#14532d]"
            />
          </label>
          <div className="flex flex-col justify-end">
            <label className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-slate-50 px-3 py-2.5 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={diyStaining}
                onChange={(e) => setDiyStaining(e.target.checked)}
                className="h-4 w-4 accent-[#14532d]"
              />
              <span>DIY Wood Staining (45% cheaper)</span>
            </label>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-[var(--line)] bg-[#f4f7f4] p-4">
            <p className="text-xs font-bold text-slate-600 mb-2">
              Cumulative 20-Year Spend Curve (Install + Staining + Repairs + Replacement)
            </p>
            <svg viewBox="0 0 600 240" className="w-full h-auto" role="img" aria-label="20-year fence cumulative cost comparison chart">
              <line x1="30" y1="210" x2="570" y2="210" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="30" y1="30" x2="30" y2="210" stroke="#cbd5e1" strokeWidth="1.5" />
              <polyline fill="none" stroke="#c2631a" strokeWidth="3.5" points={ptsA} />
              <polyline fill="none" stroke="#10b981" strokeWidth="3.5" points={ptsB} />
              <text x="34" y="228" fontSize="11" fill="#475569">Year 0</text>
              <text x="285" y="228" fontSize="11" fill="#475569">Year 10</text>
              <text x="530" y="228" fontSize="11" fill="#475569">Year 20</text>
            </svg>
            <div className="mt-2 flex flex-wrap gap-4 text-xs font-bold">
              <span className="text-[#c2631a]">● {tco.materialA.shortName}: ${tco.year20A.toLocaleString("en-US")} (20-yr)</span>
              <span className="text-[#059669]">● {tco.materialB.shortName}: ${tco.year20B.toLocaleString("en-US")} (20-yr)</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#07130e] p-6 text-white flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#a3e635]">
                20-Year Financial Verdict
              </p>
              <p className="mt-2 font-display text-2xl font-black">
                {tco.cheaper20YrName} wins by ${tco.net20YrSavings.toLocaleString("en-US")}
              </p>
              <p className="mt-2 text-xs text-white/75 leading-relaxed">
                {tco.breakEvenYear
                  ? `Although one option costs more upfront at Year 0, cumulative maintenance & replacement cycles cross at Year ${tco.breakEvenYear}.`
                  : "One option stays ahead from Year 0 all the way through Year 20."}
              </p>
            </div>
            <dl className="mt-4 space-y-2 border-t border-white/15 pt-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-white/70">{tco.materialA.shortName} Upfront</dt>
                <dd className="font-bold">${tco.year0A.toLocaleString("en-US")}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-white/70">{tco.materialB.shortName} Upfront</dt>
                <dd className="font-bold">${tco.year0B.toLocaleString("en-US")}</dd>
              </div>
              <div className="flex justify-between text-[#a3e635]">
                <dt className="font-bold">Break-Even Year</dt>
                <dd className="font-extrabold">{tco.breakEvenYear ? `Year ${tco.breakEvenYear}` : "Immediate"}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <AmazonAffiliateBox
        variant="showcase"
        sectionTitle="Extend Fence Lifespan With Pro Sealers & Steel Post Anchors"
        sectionSubtitle="Protect cedar from UV rot or reinforce existing wood posts without tearing down fence panels."
        products={products}
        source="calc-lifespan"
      />
    </div>
  );
}
