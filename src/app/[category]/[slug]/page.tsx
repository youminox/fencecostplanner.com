import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  SITE_URL,
  getAllContent,
  getByKey,
} from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllContent()
    .filter((a) => !a.isPillar)
    .map((a) => ({ category: a.pillar, slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const a = getByKey(category, slug);
  if (!a) return {};
  return {
    title: a.seoTitle,
    description: a.metaDescription,
    alternates: { canonical: `${SITE_URL}${a.path}` },
    openGraph: {
      type: "article",
      url: `${SITE_URL}${a.path}`,
      title: a.seoTitle,
      description: a.metaDescription,
      images: [{ url: `${SITE_URL}${a.imageUrl}`, width: 1200, height: 800, alt: a.image?.alt || a.title }],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const a = getByKey(category, slug);
  if (!a) notFound();
  return <ArticleLayout a={a} />;
}
