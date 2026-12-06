"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    n: "01",
    tag: "Property Line & 811",
    title: "Verify Boundary Pins & Mark Utilities Before Digging",
    desc: "Calling 811 is free and avoids $1,500+ fiber or gas line hits, while checking your closing survey prevents rebuilding a fence across a neighbor setback.",
    metric: "$0 811 Locate",
  },
  {
    n: "02",
    tag: "Frost-Line Footings",
    title: "Dig 1/3 Post Depth (Below Local Frost Line) With Gravel Drain",
    desc: "Burying a 6-ft fence post only 18 inches causes leaning by year three. Adding 6\" of crushed gravel and sloping the concrete collar stops ground-line rot.",
    metric: "24\"–48\" Depth",
  },
  {
    n: "03",
    tag: "Sag-Free Gate Framing",
    title: "Anchor 6x6 Gate Posts & Use Steel Anti-Sag Frame Kits",
    desc: "Over 70% of homeowner warranty calls are dragging walk gates. A $50 steel Adjust-A-Gate frame and 36\"+ hinge post setting keep latches aligned for decades.",
    metric: "Zero Gate Sag",
  },
  {
    n: "04",
    tag: "20-Year Ownership",
    title: "Seal Wood Every 3 Years—Or Pick Vinyl/Aluminum Break-Even",
    desc: "Pressure-treated pine costs 30% less upfront than vinyl, but professional restaining every 3 years pushes vinyl into the lead around Year 8 to 10.",
    metric: "Year 8–10 ROI",
  },
];

export default function ScrollStory() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    (async () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      if (!wrapRef.current) return;
      ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: wrapRef.current,
          start: "top 18%",
          end: "bottom 75%",
          onUpdate: (self) => {
            const idx = Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length));
            setActive(idx);
          },
        });
      }, wrapRef);
    })();
    return () => ctx?.revert();
  }, []);

  return (
    <section ref={wrapRef} className="wrap py-20">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div className="lg:sticky lg:top-28 rounded-3xl bg-gradient-to-br from-[#07130e] via-[#10291c] to-[#14532d] p-7 sm:p-9 text-white shadow-2xl">
          <span className="eyebrow !text-[#a3e635]">4-Step Build Playbook</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold leading-tight">
            Where Fence Projects Waste $1,800+—And How to Stop It
          </h2>
          <p className="mt-3 text-sm text-white/75 leading-relaxed">
            Most residential fence budgets blow up after the quote is signed: shallow footings that heave, sagging walk gates, or forgotten staining cycles.
          </p>

          <div className="mt-7 rounded-2xl border border-white/15 bg-white/5 p-5">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#a3e635]">
              <span>Step {STEPS[active].n} · {STEPS[active].tag}</span>
              <span>{STEPS[active].metric}</span>
            </div>
            <h3 className="mt-2 font-display text-xl font-extrabold text-white">
              {STEPS[active].title}
            </h3>
            <p className="mt-2 text-sm text-white/80 leading-relaxed">
              {STEPS[active].desc}
            </p>
            <div className="mt-4 flex gap-1.5">
              {STEPS.map((s, idx) => (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Select step ${s.n}`}
                  className={`h-2 flex-1 rounded-full transition ${
                    idx === active ? "bg-[#a3e635]" : "bg-white/20 hover:bg-white/35"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {STEPS.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              onClick={() => setActive(idx)}
              className={`spot w-full text-left rounded-2xl border p-6 transition ${
                idx === active
                  ? "border-[#10b981] bg-[#ecfdf5]/70 shadow-lg"
                  : "border-[var(--line)] bg-white hover:border-emerald-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-fcpforest">
                  {s.n} · {s.tag}
                </span>
                <span className="rounded-full bg-[#07130e] px-2.5 py-0.5 text-[11px] font-bold text-[#a3e635]">
                  {s.metric}
                </span>
              </div>
              <h3 className="mt-2 font-display text-xl font-extrabold text-fcpink">
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">
                {s.desc}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
