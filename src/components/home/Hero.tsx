"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import OpenChatButton from "../OpenChatButton";

function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let running = false;
    let w = 0,
      h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const COLORS = ["52,211,153", "163,230,53", "217,119,6", "251,191,36", "16,185,129"];
    const N = w < 700 ? 40 : 95;
    const ps = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.3 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.35 - 0.05,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      a: Math.random() * 0.55 + 0.25,
    }));
    let mx = -999,
      my = -999;
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        const dx = p.x - mx,
          dy = p.y - my,
          d2 = dx * dx + dy * dy;
        if (d2 < 16000) {
          const f = (16000 - d2) / 16000;
          p.vx += (dx / 4000) * f;
          p.vy += (dy / 4000) * f;
        }
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 - 0.006;
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const play = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()));
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ric = (window as any).requestIdleCallback || ((f: () => void) => setTimeout(f, 300));
    ric(() => io.observe(c));
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      pause();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 -z-[1] h-full w-full" aria-hidden />;
}

export default function Hero() {
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = card.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.transform = `rotateY(${cx}deg) rotateX(${cy}deg)`;
      if (Math.abs(tx - cx) > 0.01 || Math.abs(ty - cy) > 0.01) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = (e.clientX / window.innerWidth - 0.5) * 20;
      ty = -(e.clientY / window.innerHeight - 0.5) * 14;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const subtitleWords = "Plan Your Fence Cost & Takeoff Before You Dig".split(" ");

  return (
    <section className="hero pt-[94px] pb-16 sm:pt-[110px] sm:pb-24">
      <div className="hero-aurora" aria-hidden />
      <div className="hero-grid" aria-hidden />
      <Particles />

      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="inline-flex flex-wrap items-center gap-2">
            <span className="chip text-[#a3e635]">
              <span className="h-2 w-2 rounded-full bg-[#a3e635] animate-pulse" />
              US Residential Fence Pricing · 65 States & Metros
            </span>
            <span className="chip text-white/85">21 Materials · 813 Guides</span>
          </div>

          <h1 className="hero-title mt-5">
            <span className="hw">FenceCostPlanner</span>
            <br />
            <span className="reveal-word text-white/95 text-[clamp(1.7rem,3.6vw,3.1rem)] leading-[1.08]">
              {subtitleWords.map((w, i) => (
                <span key={`${w}-${i}`} style={{ animationDelay: `${0.08 + i * 0.05}s` }}>
                  {w}
                  {i < subtitleWords.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
            Compare <strong className="text-white">installed vs. DIY cost per linear foot</strong>, calculate exact posts, 80-lb concrete bags, pickets, and stain gallons, and see when vinyl or aluminum breaks even over wood across 20 years.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#calculator" data-magnetic className="btn btn-lime shine">
              Run Cost Calculator ↓
            </a>
            <Link href="/fence-material-and-post-calculator/" data-magnetic className="btn btn-glass">
              Post & Concrete Takeoff
            </Link>
            <OpenChatButton className="btn btn-amber shine">
              Ask AI Fence Advisor
            </OpenChatButton>
          </div>

          <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
            <div className="glass p-3.5 sm:p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#a3e635]">6-ft Cedar</p>
              <p className="mt-1 font-display text-xl sm:text-2xl font-black">$32–$48</p>
              <p className="text-[11px] text-white/65">per LF installed</p>
            </div>
            <div className="glass p-3.5 sm:p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">DIY Savings</p>
              <p className="mt-1 font-display text-xl sm:text-2xl font-black">42%–55%</p>
              <p className="text-[11px] text-white/65">labor eliminated</p>
            </div>
            <div className="glass p-3.5 sm:p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">Vinyl TCO</p>
              <p className="mt-1 font-display text-xl sm:text-2xl font-black">Yr 8–10</p>
              <p className="text-[11px] text-white/65">break-even vs. wood</p>
            </div>
          </div>
        </div>

        <div className="tilt-stage relative mx-auto w-full max-w-[440px]">
          <div ref={card} className="tilt-card relative aspect-[4/4.3] rounded-[34px] border border-white/15 bg-gradient-to-br from-[#0f2b1f]/90 to-[#07130e]/95 p-6 shadow-2xl">
            <div className="tilt-glow" aria-hidden />
            <div className="halo-ring" aria-hidden />

            <div className="price-badge -top-4 -right-3 z-20 hidden sm:grid">
              <svg viewBox="0 0 120 120" aria-hidden>
                <defs>
                  <path id="sealPath" d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
                </defs>
                <text fill="#052e16" fontSize="9.2" fontWeight="800" letterSpacing="2.2">
                  <textPath href="#sealPath">US FENCE COST · TAKEOFF · 20-YR TCO ·</textPath>
                </text>
              </svg>
              <div className="relative z-10 leading-none">
                <span className="block font-display text-2xl font-black">200</span>
                <span className="text-[10px] font-extrabold uppercase">LF Yard</span>
              </div>
            </div>

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#a3e635]">
                  Live 200-LF Benchmark
                </span>
                <span className="text-xs font-semibold text-white/65">6-ft Privacy</span>
              </div>

              <div className="float-y my-4 overflow-hidden rounded-2xl border border-white/15 bg-black/30">
                <img
                  src="/img/ambient/home-hero-fence.webp"
                  alt="Western Red Cedar privacy fence along a US suburban backyard"
                  className="h-48 w-full object-cover"
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 text-xs">
                  <span className="text-white/75">Treated Pine (200 LF)</span>
                  <span className="font-display font-black text-white">$4,950 – $7,200</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 text-xs">
                  <span className="text-white/75">Western Red Cedar (200 LF)</span>
                  <span className="font-display font-black text-amber-300">$6,800 – $9,800</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#10b981]/20 border border-[#34d399]/30 px-3.5 py-2.5 text-xs">
                  <span className="font-bold text-[#a3e635]">DIY Material Takeoff (26 posts)</span>
                  <span className="font-display font-black text-white">$3,250 · 52 bags</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
