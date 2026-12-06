"use client";

import { useState } from "react";
import SplitHeading from "../SplitHeading";

export default function InstalledVsDiySlider() {
  const [val, setVal] = useState(50);

  const isDiy = val >= 50;
  const lf = 200;
  const estTotal = Math.round(7600 - (val / 100) * 4050);

  return (
    <section className="wrap py-20">
      <div className="text-center max-w-2xl mx-auto">
        <span className="eyebrow justify-center">Contractor vs. Weekend DIY</span>
        <SplitHeading
          text="Slide Between Turnkey Pro Install & DIY Build"
          highlight="Pro Install DIY Build"
          className="section-title mt-3 text-fcpink"
        />
        <p className="mt-3 text-sm sm:text-base text-[var(--muted)]">
          Drag the slider to compare a turnkey 200-LF cedar contractor bid against a hybrid or full DIY build using a cordless earth auger and pre-engineered gate kits.
        </p>
      </div>

      <div className="daynight mt-10 border border-[var(--line)] bg-gradient-to-br from-[#07130e] via-[#13291e] to-[#422006] p-6 sm:p-10 text-white shadow-2xl">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div>
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
              <span className={!isDiy ? "text-[#a3e635]" : "text-white/55"}>
                👷 Full Contractor Crew ($38/LF)
              </span>
              <span className={isDiy ? "text-amber-300" : "text-white/55"}>
                ⛏️ DIY + Auger & Kits ($18/LF)
              </span>
            </div>

            <div className="mt-5">
              <input
                type="range"
                min={0}
                max={100}
                value={val}
                onChange={(e) => setVal(Number(e.target.value))}
                aria-label="Compare Turnkey Contractor vs DIY Fence Build"
              />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-white/10 p-4 border border-white/15">
                <p className="text-[11px] text-white/70 uppercase font-bold">200 LF Total</p>
                <p className="mt-1 font-display text-2xl sm:text-3xl font-black text-[#a3e635]">
                  ${estTotal.toLocaleString("en-US")}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 border border-white/15">
                <p className="text-[11px] text-white/70 uppercase font-bold">Cost / LF</p>
                <p className="mt-1 font-display text-2xl sm:text-3xl font-black">
                  ${(estTotal / lf).toFixed(2)}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 border border-white/15">
                <p className="text-[11px] text-white/70 uppercase font-bold">Labor Share</p>
                <p className="mt-1 font-display text-2xl sm:text-3xl font-black text-amber-300">
                  {Math.max(0, Math.round(52 - val * 0.52))}%
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-black/30 border border-white/15 p-6 space-y-3">
            <span className="inline-block rounded-full bg-[#10b981]/20 px-3 py-1 text-xs font-extrabold text-[#a3e635]">
              {val < 30
                ? "Turnkey Contractor Build"
                : val < 70
                ? "Hybrid Pro-Dig + DIY Pickets"
                : "Full DIY Weekend Build"}
            </span>
            <h3 className="font-display text-xl font-extrabold">
              {val < 30
                ? "Zero Sweat Equity — Crew Handles Digging, Framing & Haul-Away"
                : val < 70
                ? "Hire Crew for 26 Concrete Post Holes, Hang Rails & Pickets Yourself"
                : "Own a Cordless Auger & Build for ~$3,550 Total (~$4,050 Saved)"}
            </h3>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              {val < 30
                ? "Best when soil has dense limestone, steep slopes, or tight deadlines. Always ask for 80-lb concrete bags, 36-inch gate footings, and stainless/hot-dip fasteners in writing."
                : val < 70
                ? "Subcontracting just post-hole digging and setting saves $1,800–$2,400 while avoiding rocky soil headaches—leaving easy weekend screw/nail framing to you."
                : "Buying a cordless brushless earth auger, magnetic post level, Adjust-A-Gate steel kit, and coil nailer costs under $600 and still saves over $3,500 on 200 LF."}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <div className="card spot p-6">
          <p className="text-xs font-extrabold uppercase text-fcpforest">01 · Layout & 811</p>
          <p className="mt-1.5 font-display text-lg font-extrabold text-fcpink">Verify Pins & Call 811</p>
          <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
            Pull a 330-ft fiberglass surveyor tape along property pins and wait 48–72 hours for free utility paint marks before augering.
          </p>
        </div>
        <div className="card spot p-6">
          <p className="text-xs font-extrabold uppercase text-fcpcedar">02 · Set Straight Posts</p>
          <p className="mt-1.5 font-display text-lg font-extrabold text-fcpink">Bore Below Frost Line</p>
          <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
            Check 2-axis plumb with wrap-around magnetic post levels and brace corners securely while 80-lb concrete or foam sets.
          </p>
        </div>
        <div className="card spot p-6">
          <p className="text-xs font-extrabold uppercase text-fcpforest">03 · Frame & Seal</p>
          <p className="mt-1.5 font-display text-lg font-extrabold text-fcpink">Hang Gates & UV Seal</p>
          <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
            Build walk gates on telescoping steel frames so they never sag, then spray penetrating cedar oil stain to double wood life.
          </p>
        </div>
      </div>
    </section>
  );
}
