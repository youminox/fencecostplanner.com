"use client";

import { useEffect, useRef, useState } from "react";
import SplitHeading from "../SplitHeading";

const STATS = [
  { v: 36, dec: 0, prefix: "$", u: "/LF", l: "Avg. 6-ft Cedar Privacy Installed" },
  { v: 18, dec: 0, prefix: "$", u: "/LF", l: "Avg. DIY Wood Material Cost" },
  { v: 26, dec: 0, prefix: "", u: " posts", l: "Posts for 200 LF (8-ft Bays)" },
  { v: 52, dec: 0, prefix: "", u: " bags", l: "80-lb Concrete Bags (30\" Depth)" },
  { v: 48, dec: 0, prefix: "", u: " in", l: "Northern Frost-Line Footing Max" },
  { v: 9, dec: 0, prefix: "Yr ", u: "", l: "Typical Vinyl vs. Wood Break-Even" },
];

export default function FenceCostCounters() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-fcpstone py-20 border-y border-[var(--line)]">
      <div className="wrap grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <span className="eyebrow">US Residential Benchmarks</span>
          <SplitHeading
            text="Standard 200-Foot Yard Math at a Glance"
            highlight="200-Foot Glance"
            className="section-title mt-3 text-fcpink"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STATS.map((s) => (
              <div key={s.l} className="card spot p-5">
                <p className="font-display text-3xl font-black text-fcpforest">
                  {s.prefix}
                  {run ? s.v.toFixed(s.dec) : "0"}
                  <span className="text-base font-bold text-fcpcedar">{s.u}</span>
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[var(--muted)]">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border-2 border-[#0b1b15] bg-white p-6 shadow-xl font-mono text-xs text-slate-800">
          <div className="border-b-4 border-[#0b1b15] pb-2">
            <p className="font-display text-xl font-black uppercase tracking-tight text-fcpink">
              6-ft Privacy Spec Sheet
            </p>
            <p className="text-[11px] text-slate-500">Standard US Residential 200 LF Perimeter (1 Walk Gate)</p>
          </div>
          <div className="divide-y divide-slate-200 mt-2">
            <div className="flex justify-between py-2">
              <span className="font-bold">Post Spacing</span>
              <span>8 ft on-center (6 ft high-wind)</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="font-bold">Hole Width & Depth</span>
              <span>10&quot;–12&quot; dia × 24&quot;–48&quot; deep</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="font-bold">Rails Per Bay</span>
              <span>3 × 2x4 pressure-treated</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="font-bold">5.5&quot; Dog-Ear Pickets</span>
              <span>~446 pickets (incl. waste)</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="font-bold">Oil Stain (Both Sides)</span>
              <span>~16 gallons @ 150 sq ft/gal</span>
            </div>
            <div className="flex justify-between py-2 font-bold text-fcpforest">
              <span>Pro vs. DIY Material Gap</span>
              <span>~$3,400–$4,600 savings</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
