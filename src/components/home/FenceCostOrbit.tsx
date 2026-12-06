"use client";

import Link from "next/link";
import { useState } from "react";
import SplitHeading from "../SplitHeading";

export interface OrbitItem {
  k: string;
  name: string;
  icon: string;
  impact: string;
  d: string;
  href: string;
}

const ITEMS: OrbitItem[] = [
  {
    k: "material",
    name: "Material Grade",
    icon: "🪵",
    impact: "$14–$74 / LF",
    d: "Chain-link and treated pine keep upfront budgets tight, while Western Red Cedar, black aluminum, and composite trade higher Day-1 spend for curb appeal and longevity.",
    href: "/fence-cost-by-material-and-style/",
  },
  {
    k: "height",
    name: "Fence Height",
    icon: "📏",
    impact: "+25% to 8 ft",
    d: "Jumping from 6 ft to 8 ft requires 10–12 ft posts, a 4th horizontal rail, thicker concrete footings for wind load, and often a city zoning variance.",
    href: "/fence-cost-by-material-and-style/8ft-western-red-cedar-privacy-fence-cost/",
  },
  {
    k: "frost",
    name: "Frost Depth",
    icon: "❄️",
    impact: "24\" to 48\" Holes",
    d: "Southern states dig 24\"–30\" post holes, whereas IL, MI, NY, MN, and MA require 42\"–48\" footings to stop winter frost heave—adding concrete and longer posts.",
    href: "/state-and-city-fence-cost-guides/",
  },
  {
    k: "gates",
    name: "Walk & Drive Gates",
    icon: "🚪",
    impact: "+$250–$1,600",
    d: "Every walk gate needs reinforced 4x4/6x6 hinge posts and heavy latches; double 12-ft driveway gates require steel anti-sag frames and drop rods.",
    href: "/gate-grading-removal-and-add-on-costs/double-driveway-fence-gate-cost/",
  },
  {
    k: "slope",
    name: "Yard Slope",
    icon: "⛰️",
    impact: "+14%–28% Labor",
    d: "Racking fence sections smoothly down a hillside or stepping pre-built panels adds carpentry cuts, taller posts, and bottom kickboard gap work.",
    href: "/gate-grading-removal-and-add-on-costs/cost-to-fence-a-sloped-or-hilly-yard/",
  },
  {
    k: "soil",
    name: "Clay & Rock Soil",
    icon: "⛏️",
    impact: "+$35–$85 / Hole",
    d: "Austin limestone, Phoenix caliche, and New England cobble burn through standard auger bits and often trigger contractor rock-drilling fees.",
    href: "/gate-grading-removal-and-add-on-costs/rocky-soil-and-limestone-drilling-surcharge/",
  },
  {
    k: "tearout",
    name: "Old Tear-Out",
    icon: "🏗️",
    impact: "+$3.50–$6.50 / LF",
    d: "Demolishing rotted wood, hauling off concrete post slugs, or clearing brush adds $700–$1,300 on a 200-LF yard unless tackled DIY with a post puller jack.",
    href: "/gate-grading-removal-and-add-on-costs/old-fence-removal-and-disposal-cost/",
  },
  {
    k: "permits",
    name: "Survey & HOA",
    icon: "📐",
    impact: "$0–$950",
    d: "Boundary pin locates, municipal permits, and HOA architectural packets keep you from ever moving a newly poured fence line off a neighbor's easement.",
    href: "/fence-permits-property-lines-and-hoa-rules/",
  },
];

export default function FenceCostOrbit() {
  const [idx, setIdx] = useState(0);
  const current = ITEMS[idx];

  return (
    <section className="wrap py-20">
      <div className="text-center max-w-2xl mx-auto">
        <span className="eyebrow justify-center">8-Factor Pricing Anatomy</span>
        <SplitHeading
          text="What Actually Moves Your Fence Quote"
          highlight="Actually Moves Quote"
          className="section-title mt-3 text-fcpink"
        />
        <p className="mt-3 text-sm sm:text-base text-[var(--muted)]">
          Hover or tap any node on the orbit to inspect how each field condition shifts material takeoffs and contractor bids.
        </p>
      </div>

      <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <div className="orbit mx-auto w-full max-w-[400px]">
          <div className="orbit-ring" />
          <div className="orbit-ring r2" />
          <div className="absolute inset-[28%] grid place-items-center rounded-full bg-gradient-to-br from-[#07130e] to-[#14532d] p-5 text-center text-white shadow-2xl">
            <div>
              <span className="text-3xl">{current.icon}</span>
              <p className="mt-1 font-display text-sm font-extrabold text-[#a3e635]">
                {current.impact}
              </p>
              <p className="text-xs font-bold text-white/85">{current.name}</p>
            </div>
          </div>

          <div className="orbit-spin">
            {ITEMS.map((it, i) => {
              const angle = (i / ITEMS.length) * Math.PI * 2;
              const x = 50 + 44 * Math.cos(angle);
              const y = 50 + 44 * Math.sin(angle);
              const active = i === idx;
              return (
                <button
                  key={it.k}
                  type="button"
                  onClick={() => setIdx(i)}
                  onMouseEnter={() => setIdx(i)}
                  style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                  className={`orbit-item absolute z-10 flex h-14 w-14 items-center justify-center rounded-2xl border text-2xl shadow-lg transition ${
                    active
                      ? "bg-[#14532d] text-white border-[#a3e635] scale-110"
                      : "bg-white text-fcpink border-[var(--line)] hover:border-fcpforest"
                  }`}
                  aria-label={it.name}
                >
                  <span>{it.icon}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--line)] bg-white p-7 sm:p-9 shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#ecfdf5] px-3 py-1 text-xs font-extrabold text-[#047857]">
              Cost Driver {idx + 1} of 8
            </span>
            <span className="font-display text-sm font-black text-fcpcedar">
              {current.impact}
            </span>
          </div>
          <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-fcpink">
            {current.icon} {current.name}
          </h3>
          <p className="mt-3 text-base text-[var(--muted)] leading-relaxed">
            {current.d}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {ITEMS.map((it, i) => (
              <button
                key={it.k}
                type="button"
                onClick={() => setIdx(i)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  i === idx
                    ? "bg-[#07130e] text-[#a3e635]"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {it.name}
              </button>
            ))}
          </div>
          <div className="mt-6">
            <Link href={current.href} className="btn btn-primary">
              Read {current.name} Guide →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
