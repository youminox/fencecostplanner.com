import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import MaterialTakeoffTool from "@/components/MaterialTakeoffTool";
import ClientEffects from "@/components/ClientEffects";
import { SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Fence Material & Post Concrete Calculator | Takeoff Estimator",
  description:
    "Calculate exact fence posts, 80-lb concrete bags vs. expanding post foam pouches, 2x4 rails, 5.5-inch pickets, screws/nails, and stain gallons.",
  alternates: { canonical: `${SITE_URL}/fence-material-and-post-calculator/` },
};

export default function MaterialTakeoffPage() {
  return (
    <>
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Fence Material, Post & Concrete Takeoff Calculator",
          url: `${SITE_URL}/fence-material-and-post-calculator/`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
        }}
      />
      <main className="pt-[68px]">
        <section className="bg-gradient-to-b from-fcpstone via-white to-white py-12 border-b border-[var(--line)]">
          <div className="wrap">
            <Breadcrumbs items={[{ name: "Material & Post Calculator", href: "/fence-material-and-post-calculator/" }]} />
            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-fcpink">
              Fence Material, Post & Concrete Takeoff Calculator
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[var(--muted)]">
              Build an accurate lumberyard & concrete shopping list with frost-depth post hole math, board-on-board picket overlap, and stain gallon coverage.
            </p>
          </div>
        </section>

        <section className="wrap py-12">
          <MaterialTakeoffTool />
        </section>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
