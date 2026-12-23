import type { MetadataRoute } from "next";
import { SITE_URL, getAllContent, getCategories, safeHref } from "@/lib/content";
import keywordMap from "@/data/keyword_map.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-01");
  const urls: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();

  const push = (p: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => {
    const clean = safeHref(p);
    const full = `${SITE_URL}${clean}`;
    if (seen.has(full)) return;
    seen.add(full);
    urls.push({ url: full, lastModified: now, changeFrequency, priority });
  };

  push("/", 1.0, "weekly");
  push("/fence-cost-calculator/", 0.95, "weekly");
  push("/fence-material-and-post-calculator/", 0.95, "weekly");
  push("/wood-vs-vinyl-fence-lifespan-calculator/", 0.95, "weekly");

  for (const c of getCategories()) {
    push(`/${c.slug}/`, 0.9, "weekly");
  }

  for (const a of getAllContent()) {
    push(a.path, a.isPillar ? 0.9 : a.isTransactional ? 0.85 : 0.8, "monthly");
  }

  for (const e of keywordMap as Array<{ path: string; isPillar: boolean; isTransactional: boolean }>) {
    push(e.path, e.isPillar ? 0.9 : e.isTransactional ? 0.85 : 0.8, "monthly");
  }

  push("/carlos-eden-lingan-borja/", 0.6, "monthly");

  for (const leg of [
    "/about/",
    "/contact/",
    "/editorial-policy/",
    "/affiliate-disclosure/",
    "/privacy-policy/",
    "/cookie-policy/",
    "/terms-of-use/",
    "/html-sitemap/",
  ]) {
    push(leg, 0.4, "monthly");
  }

  return urls;
}
