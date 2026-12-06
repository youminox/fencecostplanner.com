import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import CalculatorWidget from "@/components/CalculatorWidget";
import ClientEffects from "@/components/ClientEffects";
import { SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Fence Cost Calculator (2026) | Installed vs. DIY Price Per Foot",
  description:
    "Calculate residential fence installation vs. DIY material costs across 21 materials, 65 US states/cities, heights (4ft–8ft), gates, yard slope, and rocky soil.",
  alternates: { canonical: `${SITE_URL}/fence-cost-calculator/` },
};

export default function FenceCostCalculatorPage() {
  return (
    <>
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "FenceCostPlanner Installed vs. DIY Fence Cost Calculator",
          url: `${SITE_URL}/fence-cost-calculator/`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
        }}
      />
      <main className="pt-[68px]">
        <section className="bg-gradient-to-b from-fcpstone via-white to-white py-12 border-b border-[var(--line)]">
          <div className="wrap">
            <Breadcrumbs items={[{ name: "Fence Cost Calculator", href: "/fence-cost-calculator/" }]} />
            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-fcpink">
              US Fence Cost Calculator: Installed vs. DIY
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[var(--muted)]">
              Enter your linear footage, fence height, gates, slope, and US state to see realistic material, labor, and post/concrete takeoffs instantly.
            </p>
          </div>
        </section>

        <section className="wrap py-12">
          <CalculatorWidget />
        </section>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
