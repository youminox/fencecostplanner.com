"use client";

import { useState } from "react";
import Link from "next/link";
import { getContextualAmazonProducts, buildAmazonUrl, detectUserAmazonRegion } from "@/lib/amazon";
import { trackClick } from "@/lib/client-constants";
import SplitHeading from "../SplitHeading";

const TABS = [
  {
    key: "post-hole-diggers-augers-and-drivers",
    label: "⛏️ Augers & Diggers",
    desc: "Cordless brushless augers, 52cc gas clay diggers, and San Angelo rock bars.",
  },
  {
    key: "gate-hardware-latches-hinges-and-openers",
    label: "🚪 Gate Hardware",
    desc: "Adjust-A-Gate steel frames, IRC pool safety latches, self-closing hinges & solar openers.",
  },
  {
    key: "post-bases-anchors-caps-and-brackets",
    label: "🔩 Bases & Solar Caps",
    desc: "Rotted-post steel menders, concrete patio bases, expanding foam & solar LED caps.",
  },
  {
    key: "fence-stains-sealers-and-paint-sprayers",
    label: "🎨 Stains & Sprayers",
    desc: "Ready Seal 5-gallon cedar oil stains, HVLP/airless fence sprayers & wood cleaners.",
  },
  {
    key: "no-dig-fencing-privacy-screens-and-layout-tools",
    label: "📏 No-Dig & Layout",
    desc: "No-dig dog fence panels, chain-link HDPE privacy screens, coil nailers & laser levels.",
  },
];

export default function EssentialFenceGearBlock() {
  const [tab, setTab] = useState(TABS[0].key);
  const activeTab = TABS.find((t) => t.key === tab) || TABS[0];
  const products = getContextualAmazonProducts({ pillar: tab, count: 3 });

  return (
    <section className="wrap py-20">
      <div className="rounded-3xl border border-[var(--line)] bg-gradient-to-b from-fcpstone to-white p-6 sm:p-10 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Amazon US Gear Showcase</span>
            <SplitHeading
              text="Essential Tools & Hardware for Every Fence Build"
              highlight="Tools Hardware"
              className="section-title mt-2 text-fcpink"
            />
          </div>
          <Link href={`/${activeTab.key}/`} className="btn btn-primary text-xs">
            View All {activeTab.label.replace(/^.+\s/, "")} Guides →
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition border ${
                t.key === tab
                  ? "bg-[#07130e] text-[#a3e635] border-[#07130e] shadow-md"
                  : "bg-white text-fcpink border-[var(--line)] hover:border-fcpforest"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p className="mt-4 text-sm text-[var(--muted)]">{activeTab.desc}</p>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {products.map((prod) => {
            const reg = detectUserAmazonRegion();
            const url = buildAmazonUrl(prod, reg);
            return (
              <div key={prod.id} className="card spot flex flex-col justify-between p-5">
                <div>
                  <span className="inline-block rounded-full bg-[#ecfdf5] px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
                    {prod.badge}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-fcpink">
                    {prod.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">
                    {prod.subtitle}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-slate-700">
                    {prod.features.slice(0, 2).map((f) => (
                      <li key={f} className="flex items-start gap-1.5">
                        <span className="font-bold text-[#059669]">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={url}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  onClick={() =>
                    trackClick(`home-tab-${tab}`, {
                      article_slug: prod.id,
                      article_title: prod.title,
                      category: "amazon",
                      target_url: url,
                    })
                  }
                  className="btn btn-amber mt-5 w-full !py-2.5 text-xs"
                >
                  {prod.ctaLabel} →
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-[11px] text-[var(--muted)]">
          As an Amazon Associate (fencecostplanner.com-20), we earn from qualifying purchases at no extra cost to you.
        </p>
      </div>
    </section>
  );
}
