"use client";

import Link from "next/link";
import { useState } from "react";
import { FENCE_MATERIALS, REGIONAL_RATES } from "@/lib/pricing";

export default function StateAndMaterialExplorer() {
  const [mode, setMode] = useState<"regions" | "materials">("regions");
  const [q, setQ] = useState("");

  const clean = q.trim().toLowerCase();
  const filteredRegions = REGIONAL_RATES.filter(
    (r) =>
      !clean ||
      r.name.toLowerCase().includes(clean) ||
      r.stateCode.toLowerCase().includes(clean) ||
      r.soilProfile.toLowerCase().includes(clean)
  ).slice(0, 12);

  const filteredMaterials = FENCE_MATERIALS.filter(
    (m) =>
      !clean ||
      m.name.toLowerCase().includes(clean) ||
      m.categoryGroup.toLowerCase().includes(clean)
  ).slice(0, 12);

  return (
    <div className="rounded-3xl border border-[var(--line)] bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode("regions")}
            className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
              mode === "regions" ? "bg-[#14532d] text-white" : "bg-slate-100 text-slate-700"
            }`}
          >
            65 US States & Metros
          </button>
          <button
            type="button"
            onClick={() => setMode("materials")}
            className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
              mode === "materials" ? "bg-[#14532d] text-white" : "bg-slate-100 text-slate-700"
            }`}
          >
            21 Fence Materials
          </button>
        </div>

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={
            mode === "regions"
              ? "Filter state, city, or soil (e.g. Texas, Chicago, clay)..."
              : "Filter material (e.g. Cedar, Vinyl, Aluminum, Chain-Link)..."
          }
          className="w-full sm:w-80 rounded-full border border-[var(--line)] bg-slate-50 px-4 py-2 text-xs outline-none focus:border-fcpforest"
        />
      </div>

      {mode === "regions" ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRegions.map((r) => (
            <Link
              key={r.slug}
              href={`/state-and-city-fence-cost-guides/fence-installation-cost-in-${r.slug}/`}
              className="card spot p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-fcpforest">{r.stateCode} · {r.laborMultiplier}x Labor</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">
                    {r.requiredPostHoleDepthInches}&quot; Hole
                  </span>
                </div>
                <p className="mt-1.5 font-display text-base font-extrabold text-fcpink">
                  {r.name}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)] line-clamp-2">
                  {r.soilProfile}
                </p>
              </div>
              <span className="mt-3 text-xs font-bold text-fcpcedar">View local guide →</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMaterials.map((m) => (
            <Link
              key={m.slug}
              href={`/fence-cost-by-material-and-style/${m.slug}-fence-cost-per-linear-foot/`}
              className="card spot p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-fcpforest">{m.categoryGroup}</span>
                  <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[#047857]">
                    {m.installedRangePerLf}
                  </span>
                </div>
                <p className="mt-1.5 font-display text-base font-extrabold text-fcpink">
                  {m.name}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Lifespan: ~{m.lifespanYears} yrs · Wind: {m.windRatingMph} mph
                </p>
              </div>
              <span className="mt-3 text-xs font-bold text-fcpcedar">View cost breakdown →</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
