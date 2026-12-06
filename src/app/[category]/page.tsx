import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import ClientEffects from "@/components/ClientEffects";
import { getContextualAmazonProducts } from "@/lib/amazon";
import {
  SITE_URL,
  getArticlesIn,
  getByKey,
  getCategories,
  getCategory,
} from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  const pillar = getByKey(category, category);
  if (pillar) {
    return {
      title: pillar.seoTitle,
      description: pillar.metaDescription,
      alternates: { canonical: `${SITE_URL}/${category}/` },
      openGraph: {
        type: "website",
        url: `${SITE_URL}/${category}/`,
        title: pillar.seoTitle,
        description: pillar.metaDescription,
        images: [{ url: `${SITE_URL}${pillar.imageUrl}`, width: 1200, height: 800 }],
      },
    };
  }
  return {
    title: `${cat.name} | FenceCostPlanner.com`,
    description: cat.description,
    alternates: { canonical: `${SITE_URL}/${category}/` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const pillar = getByKey(category, category);
  if (pillar) {
    return <ArticleLayout a={pillar} />;
  }

  const children = getArticlesIn(category);
  const products = getContextualAmazonProducts({ pillar: category, count: 3 });

  return (
    <>
      <Header />
      <main className="pt-[68px]">
        <section className="bg-gradient-to-b from-fcpstone via-white to-white py-12 border-b border-[var(--line)]">
          <div className="wrap">
            <Breadcrumbs items={[{ name: cat.name, href: `/${cat.slug}/` }]} />
            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-fcpink">
              {cat.name}
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[var(--muted)]">
              {cat.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/fence-cost-calculator/" className="btn btn-primary text-xs">
                Open Fence Cost Calculator →
              </Link>
            </div>
          </div>
        </section>

        <section className="wrap py-10">
          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle={`Top Amazon Fence Gear for ${cat.shortName}`}
            products={products}
            source={`cat-${category}`}
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
