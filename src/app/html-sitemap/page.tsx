import type { Metadata } from "next";
import Link from "next/link";
import SimplePage from "@/components/SimplePage";
import { SITE_URL, getArticlesIn, getCategories, safeHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "HTML Sitemap | FenceCostPlanner.com (825+ Pages)",
  description: "Complete directory of FenceCostPlanner.com calculators, 13 category hubs, 500 SEO guides, and 300 Amazon fencing product pages.",
  alternates: { canonical: `${SITE_URL}/html-sitemap/` },
};

export default function HtmlSitemapPage() {
  const cats = getCategories();

  return (
    <SimplePage
      title="Complete HTML Sitemap"
      subtitle="Every interactive fence calculator, 13 category hubs, 500 cost guides, and 300 Amazon US fencing product guides."
      path="/html-sitemap/"
    >
      <h2>Interactive Calculators & Publisher Info</h2>
      <ul>
        <li><Link href="/fence-cost-calculator/">Installed vs. DIY Fence Cost Calculator</Link></li>
        <li><Link href="/fence-material-and-post-calculator/">Fence Post, Concrete & Material Takeoff Calculator</Link></li>
        <li><Link href="/wood-vs-vinyl-fence-lifespan-calculator/">20-Year Wood vs. Vinyl Lifespan Calculator</Link></li>
        <li><Link href="/carlos-eden-lingan-borja/">Official Website Owner: CARLOS EDEN LINGAN BORJA</Link></li>
      </ul>

      {cats.map((c) => {
        const arts = getArticlesIn(c.slug);
        return (
          <div key={c.slug} className="mt-8">
            <h2>
              <Link href={`/${c.slug}/`}>{c.name} ({arts.length})</Link>
            </h2>
            <ul>
              {arts.map((a) => (
                <li key={a.slug}>
                  <Link href={safeHref(a.path)}>{a.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </SimplePage>
  );
}
