import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { getContextualAmazonProducts } from "@/lib/amazon";

export default function NotFound() {
  const products = getContextualAmazonProducts({ count: 3 });
  return (
    <>
      <Header />
      <main className="pt-[96px] pb-20 wrap">
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="eyebrow justify-center">404 · Page Not Found</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-fcpink">
            That Fence Guide Could Not Be Found
          </h1>
          <p className="mt-3 text-[var(--muted)]">
            Jump straight into our interactive Fence Cost Calculator or browse all 813 guides in the sitemap.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-primary">Back to Home</Link>
            <Link href="/fence-cost-calculator/" className="btn btn-lime">Open Cost Calculator</Link>
            <Link href="/html-sitemap/" className="btn btn-ghost">View Sitemap</Link>
          </div>
        </div>
        <AmazonAffiliateBox
          variant="showcase"
          sectionTitle="Popular DIY Fence Tools & Gate Kits on Amazon"
          products={products}
          source="404"
        />
      </main>
      <Footer />
    </>
  );
}
