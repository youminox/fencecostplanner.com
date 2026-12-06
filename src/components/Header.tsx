"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type SearchItem = { t: string; p: string; c: string; tr?: boolean };

export default function Header({ variant = "light" }: { variant?: "dark" | "light" }) {
  const [openSearch, setOpenSearch] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [q, setQ] = useState("");
  const [items, setItems] = useState<SearchItem[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpenSearch((v) => !v);
      } else if (e.key === "Escape") {
        setOpenSearch(false);
        setOpenMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!openSearch) return;
    setTimeout(() => inputRef.current?.focus(), 60);
    if (items.length === 0) {
      fetch("/search-index.json")
        .then((r) => r.json())
        .then((d) => {
          if (Array.isArray(d)) setItems(d);
        })
        .catch(() => {});
    }
  }, [openSearch, items.length]);

  const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = terms.length
    ? items
        .filter((it) => {
          const hay = `${it.t} ${it.c} ${it.p}`.toLowerCase();
          return terms.every((t) => hay.includes(t));
        })
        .slice(0, 14)
    : items.slice(0, 10);

  const dark = variant === "dark" && !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          dark
            ? "bg-[#07130e]/65 text-white backdrop-blur-md border-b border-white/10"
            : "bg-white/95 text-fcpink backdrop-blur-md border-b border-[var(--line)] shadow-sm"
        }`}
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#10b981] to-[#c2631a] text-white shadow-md">
              🪵
            </span>
            <span>
              Fence<span className="text-fcpemerald">Cost</span>Planner
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold">
            <Link href="/fence-cost-calculator/" className="hover:text-fcpemerald transition">
              Cost Calculator
            </Link>
            <Link href="/fence-material-and-post-calculator/" className="hover:text-fcpemerald transition">
              Post & Concrete
            </Link>
            <Link href="/wood-vs-vinyl-fence-lifespan-calculator/" className="hover:text-fcpemerald transition">
              20-Yr TCO
            </Link>
            <Link href="/state-and-city-fence-cost-guides/" className="hover:text-fcpemerald transition">
              US States
            </Link>
            <Link href="/post-hole-diggers-augers-and-drivers/" className="hover:text-fcpemerald transition">
              Augers & Tools
            </Link>
            <Link href="/gate-hardware-latches-hinges-and-openers/" className="hover:text-fcpemerald transition">
              Gate Hardware
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setOpenSearch(true)}
              className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                dark
                  ? "bg-white/10 border border-white/20 text-white hover:bg-white/20"
                  : "bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200/70"
              }`}
            >
              <span>Search 800+ Guides</span>
              <kbd className="hidden sm:inline rounded bg-black/15 px-1.5 py-0.5 text-[10px] font-bold">
                ⌘K
              </kbd>
            </button>
            <Link
              href="/fence-cost-calculator/"
              className="hidden sm:inline-flex btn btn-lime !px-4 !py-2 text-xs"
            >
              Calculator
            </Link>
            <button
              type="button"
              onClick={() => setOpenMenu((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden rounded-xl border border-current/20 p-2 text-sm font-bold"
            >
              {openMenu ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {openMenu && (
          <div className="lg:hidden border-t border-[var(--line)] bg-white text-fcpink px-5 py-4 space-y-2.5 text-sm font-semibold shadow-xl">
            <Link href="/fence-cost-calculator/" className="block py-1" onClick={() => setOpenMenu(false)}>
              Fence Cost Calculator (Installed vs. DIY)
            </Link>
            <Link href="/fence-material-and-post-calculator/" className="block py-1" onClick={() => setOpenMenu(false)}>
              Post, Concrete & Material Takeoff Calculator
            </Link>
            <Link href="/wood-vs-vinyl-fence-lifespan-calculator/" className="block py-1" onClick={() => setOpenMenu(false)}>
              20-Year Wood vs. Vinyl Lifespan Comparator
            </Link>
            <Link href="/fence-cost-by-material-and-style/" className="block py-1" onClick={() => setOpenMenu(false)}>
              Cost by Material & Style
            </Link>
            <Link href="/state-and-city-fence-cost-guides/" className="block py-1" onClick={() => setOpenMenu(false)}>
              65 US State & City Guides
            </Link>
            <Link href="/post-hole-diggers-augers-and-drivers/" className="block py-1" onClick={() => setOpenMenu(false)}>
              Augers & Post Hole Diggers (Amazon)
            </Link>
            <Link href="/gate-hardware-latches-hinges-and-openers/" className="block py-1" onClick={() => setOpenMenu(false)}>
              Gate Hardware & Openers (Amazon)
            </Link>
            <Link href="/html-sitemap/" className="block py-1" onClick={() => setOpenMenu(false)}>
              Full Sitemap (825 Pages)
            </Link>
          </div>
        )}
      </header>

      {openSearch && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 p-4 pt-20 backdrop-blur-sm"
          onClick={() => setOpenSearch(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-5 py-4">
              <span className="text-lg">🔍</span>
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search cedar, vinyl, 200 LF, Texas, concrete bags, gate latch, auger..."
                className="w-full bg-transparent text-sm text-fcpink outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setOpenSearch(false)}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600"
              >
                ESC
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
              {results.length === 0 ? (
                <p className="p-6 text-center text-sm text-slate-500">
                  No matching guides found. Try &ldquo;200 foot cedar&rdquo;, &ldquo;Texas&rdquo;, &ldquo;concrete bags&rdquo;, or &ldquo;auger&rdquo;.
                </p>
              ) : (
                results.map((it) => (
                  <Link
                    key={it.p}
                    href={it.p}
                    onClick={() => setOpenSearch(false)}
                    className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-fcpstone transition"
                  >
                    <div>
                      <p className="text-sm font-bold text-fcpink">{it.t}</p>
                      <p className="text-[11px] text-slate-500">{it.c}</p>
                    </div>
                    {it.tr && (
                      <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                        Amazon Guide
                      </span>
                    )}
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
