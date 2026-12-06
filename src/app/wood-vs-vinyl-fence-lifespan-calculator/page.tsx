import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import LifespanTcoComparator from "@/components/LifespanTcoComparator";
import ClientEffects from "@/components/ClientEffects";
import { SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Wood vs. Vinyl Fence 20-Year Cost & Break-Even Calculator",
  description:
    "Compare 20-year total cost of ownership between Western Red Cedar, Pressure-Treated Pine, White Vinyl, Black Aluminum, and Composite fencing.",
  alternates: { canonical: `${SITE_URL}/wood-vs-vinyl-fence-lifespan-calculator/` },
};

export default function LifespanCalculatorPage() {
  return (
    <>
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "20-Year Wood vs. Vinyl Fence Lifespan TCO Calculator",
          url: `${SITE_URL}/wood-vs-vinyl-fence-lifespan-calculator/`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
        }}
      />
      <main className="pt-[68px]">
        <section className="bg-gradient-to-b from-fcpstone via-white to-white py-12 border-b border-[var(--line)]">
          <div className="wrap">
            <Breadcrumbs items={[{ name: "20-Year Lifespan Calculator", href: "/wood-vs-vinyl-fence-lifespan-calculator/" }]} />
            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-fcpink">
              20-Year Wood vs. Vinyl & Metal Fence Cost Calculator
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[var(--muted)]">
              See the exact break-even year where staining cycles and post replacements push low-maintenance vinyl, aluminum, or composite ahead of wood.
            </p>
          </div>
        </section>

        <section className="wrap py-12">
          <LifespanTcoComparator />
        </section>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
