import Link from "next/link";
import {
  AFFILIATE_DISCLOSURE,
  LEGAL_EMAIL,
  LEGAL_LOCATION,
  LEGAL_OWNER,
  getCategories,
} from "@/lib/content";

export default function Footer() {
  const cats = getCategories();
  return (
    <footer className="bg-[#07130e] text-white/80 pt-16 pb-12 border-t border-white/10">
      <div className="wrap grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 font-display text-xl font-extrabold text-white">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#10b981] to-[#c2631a] text-sm">
              🪵
            </span>
            <span>
              Fence<span className="text-[#34d399]">Cost</span>Planner.com
            </span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-white/65">
            Independent US residential fence cost calculator, material & concrete takeoff planner, and Amazon fencing hardware guide.
          </p>
          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs text-white/75 space-y-1">
            <p className="font-bold text-white">{LEGAL_OWNER}</p>
            <p>Domiciled in {LEGAL_LOCATION}</p>
            <p>
              Email:{" "}
              <a href={`mailto:${LEGAL_EMAIL}`} className="text-[#34d399] underline">
                {LEGAL_EMAIL}
              </a>
            </p>
          </div>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Interactive Planners
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/fence-cost-calculator/" className="hover:text-[#34d399]">
                Installed vs. DIY Fence Cost Calculator
              </Link>
            </li>
            <li>
              <Link href="/fence-material-and-post-calculator/" className="hover:text-[#34d399]">
                Post, Concrete & Material Takeoff Tool
              </Link>
            </li>
            <li>
              <Link href="/wood-vs-vinyl-fence-lifespan-calculator/" className="hover:text-[#34d399]">
                20-Year Wood vs. Vinyl Lifespan Tool
              </Link>
            </li>
            <li>
              <Link href="/html-sitemap/" className="hover:text-[#34d399]">
                HTML Sitemap (825+ Pages)
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Cost Guides & Amazon Gear
          </p>
          <ul className="mt-3 space-y-1.5 text-xs">
            {cats.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}/`} className="hover:text-[#34d399]">
                  {c.name} ({c.count})
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Policies & Transparency
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#34d399]">Site Owner & Publisher</Link></li>
            <li><Link href="/about/" className="hover:text-[#34d399]">About Us</Link></li>
            <li><Link href="/contact/" className="hover:text-[#34d399]">Contact</Link></li>
            <li><Link href="/editorial-policy/" className="hover:text-[#34d399]">Editorial Policy</Link></li>
            <li><Link href="/affiliate-disclosure/" className="hover:text-[#34d399]">Affiliate Disclosure</Link></li>
            <li><Link href="/privacy-policy/" className="hover:text-[#34d399]">Privacy Policy</Link></li>
            <li><Link href="/cookie-policy/" className="hover:text-[#34d399]">Cookie Policy</Link></li>
            <li><Link href="/terms-of-use/" className="hover:text-[#34d399]">Terms of Use</Link></li>
          </ul>
        </div>
      </div>

      <div className="wrap mt-10 border-t border-white/10 pt-6 text-xs text-white/55 space-y-2">
        <p>{AFFILIATE_DISCLOSURE}</p>
        <p className="text-white/80">
          This website is owned by{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-semibold text-[#34d399] underline decoration-[#34d399]/50 underline-offset-2 hover:text-white">
            CARLOS EDEN LINGAN BORJA
          </Link>
          .
        </p>
        <p>
          © {new Date().getFullYear()} FenceCostPlanner.com · Domiciled in {LEGAL_LOCATION} · {LEGAL_EMAIL}. All fence cost estimates are informational US benchmarks.
        </p>
      </div>
    </footer>
  );
}
