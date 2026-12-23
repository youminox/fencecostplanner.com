import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import { LEGAL_LOCATION, SITE_NAME, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "CARLOS EDEN LINGAN BORJA (Charlie Lingan) | Owner of FenceCostPlanner.com",
  description:
    "Official ownership, editorial governance, and venture background of CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder and publisher of FenceCostPlanner.com.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    title: "CARLOS EDEN LINGAN BORJA (Charlie Lingan) | FenceCostPlanner.com Owner",
    description:
      "Transparent publisher credentials and editorial accountability for FenceCostPlanner.com, owned by CARLOS EDEN LINGAN BORJA (Charlie Lingan).",
    siteName: SITE_NAME,
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/carlos-eden-lingan-borja/`,
  name: "CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Owner of FenceCostPlanner.com",
  inLanguage: "en-US",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Legal Owner & Editorial Director of FenceCostPlanner.com",
    knowsAbout: [
      "US residential fence linear-foot cost modeling",
      "Post spacing and frost-depth concrete takeoffs",
      "20-year wood vs. vinyl fence lifecycle economics",
      "Independent digital publishing and brand building",
    ],
  },
};

const BRANDS = [
  {
    name: "You Minox",
    tag: "Digital Media & Consumer Brand",
    summary:
      "Independent digital brand and publishing venture built around practical buyer research, transparent specifications, and long-term customer trust.",
  },
  {
    name: "Venzzio",
    tag: "Commercial Brand Development",
    summary:
      "Commercial brand initiative focused on structured positioning, clear product communication, and scalable direct-to-consumer execution.",
  },
  {
    name: "Proflimsa",
    tag: "Operational & Industrial Venture",
    summary:
      "Established operational venture demonstrating disciplined execution, real-world supply standards, and reliable client service beyond pure web publishing.",
  },
];

export default function OwnerProfilePage() {
  return (
    <>
      <JsonLd data={profileSchema} />
      <Header variant="dark" />
      <main className="pt-[68px]">
        {/* Hero Band (Variant 2: Split Editorial Header with Credential Badge) */}
        <section className="hero py-14 sm:py-20">
          <div className="hero-aurora" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="wrap relative z-10">
            <div className="text-white/75 [&_a]:text-white/75 [&_a:hover]:text-[#a3e635] [&_span]:text-white">
              <Breadcrumbs
                items={[
                  {
                    name: "CARLOS EDEN LINGAN BORJA",
                    href: "/carlos-eden-lingan-borja/",
                  },
                ]}
              />
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="chip text-[#d9f99d]">
                  Official Publisher &amp; E-E-A-T Disclosure
                </span>
                <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                  CARLOS EDEN LINGAN BORJA
                  <span className="mt-2 block text-xl sm:text-2xl font-bold text-[#34d399]">
                    Better known as Charlie Lingan — Founder of FenceCostPlanner.com
                  </span>
                </h1>
                <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
                  FenceCostPlanner.com is wholly owned, published, and editorially directed by{" "}
                  <strong className="text-white">CARLOS EDEN LINGAN BORJA</strong>, better known
                  professionally as <strong className="text-white">Charlie Lingan</strong>. This
                  official publisher record documents legal ownership, residential fencing
                  methodology accountability, and direct contact details in full alignment with
                  Google AdSense policies, the Amazon Associates Operating Agreement, and Google
                  E-E-A-T standards.
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="glass p-6 text-sm text-white/85 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#10b981] to-[#c2631a] font-display text-lg font-extrabold text-white shadow-lg">
                      CL
                    </div>
                    <div>
                      <p className="font-display text-base font-extrabold text-white">
                        CARLOS EDEN LINGAN BORJA
                      </p>
                      <p className="text-xs text-[#a3e635]">
                        Charlie Lingan · Owner &amp; Editorial Director
                      </p>
                    </div>
                  </div>
                  <div className="h-px bg-white/15" />
                  <dl className="space-y-2 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-white/60">Property</dt>
                      <dd className="font-semibold text-white">FenceCostPlanner.com</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-white/60">Domicile</dt>
                      <dd className="font-semibold text-white">{LEGAL_LOCATION}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-white/60">Coverage</dt>
                      <dd className="font-semibold text-white">65 US Markets · 21 Materials</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-white/60">Direct Email</dt>
                      <dd>
                        <a
                          href="mailto:info@charlielingan.com"
                          className="font-semibold text-[#34d399] underline underline-offset-2 hover:text-white"
                        >
                          info@charlielingan.com
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Asymmetric 2-Column Editorial Layout (Variant 2) */}
        <section className="bg-[var(--fcp-stone)] py-14 sm:py-20">
          <div className="wrap grid gap-8 lg:grid-cols-12">
            {/* Primary Left Column */}
            <div className="lg:col-span-7 space-y-8">
              <article className="card card-static p-7 sm:p-9">
                <span className="eyebrow">Legal Identity &amp; Accountability</span>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-fcpink">
                  Editorial Ownership Behind FenceCostPlanner.com
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#162921]">
                  Every fence calculator, regional labor index, material takeoff formula, and buyer
                  guide published on <strong>FenceCostPlanner.com</strong> operates under the direct
                  legal ownership and editorial supervision of{" "}
                  <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>. Rather
                  than hiding behind anonymous corporate aliases, this website clearly identifies
                  its founder and publisher so homeowners, contractors, and advertising partners can
                  verify exactly who stands behind every number on the page.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#162921]">
                  Editorial independence is non-negotiable across our fencing guides. While
                  FenceCostPlanner.com participates in display advertising through Google AdSense
                  and earns qualifying referral commissions under the Amazon Associates Operating
                  Agreement, no fencing manufacturer, lumber supplier, or local installer can pay to
                  skew our linear-foot cost multipliers, frost-depth concrete recommendations, or
                  20-year lifecycle calculations.
                </p>
              </article>

              <article className="card card-static p-7 sm:p-9">
                <span className="eyebrow">Residential Fencing Purpose</span>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-fcpink">
                  Why We Built FenceCostPlanner.com for Linear-Foot &amp; Post Takeoff Clarity
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#162921]">
                  Homeowners pricing a residential perimeter fence across the United States rarely
                  get an apples-to-apples breakdown before signing a contract. One bid lumps
                  pressure-treated cedar pickets, galvanized steel brackets, gate hardware, haul-away
                  fees, and local permit costs into a single vague total, while another under-specs
                  post depth relative to local frost lines. FenceCostPlanner.com was created to end
                  that guesswork with transparent, checkable residential fence math.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#162921]">
                  Across 65 US state and metro benchmarks and 21 fencing materials—from western red
                  cedar and vinyl privacy panels to aluminum, chain link, and composite rails—our
                  calculators separate material costs from regional labor rates, calculate exact
                  post spacing and 80-lb concrete bag takeoffs, and model 20-year wood vs. vinyl
                  maintenance costs. The goal is practical and measurable: help property owners
                  negotiate fairer contractor quotes, plan accurate DIY tool and lumber orders, and
                  save both time and thousands of dollars over the life of their fence.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <Link
                    href="/fence-cost-calculator/"
                    className="rounded-xl border border-[var(--line)] bg-[var(--fcp-mint)] p-4 transition hover:border-[#10b981]"
                  >
                    <p className="font-display text-sm font-bold text-fcpforest">
                      Linear-Foot Cost Tool
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Installed vs. DIY budgets across 65 US regions.
                    </p>
                  </Link>
                  <Link
                    href="/fence-material-and-post-calculator/"
                    className="rounded-xl border border-[var(--line)] bg-[var(--fcp-mint)] p-4 transition hover:border-[#10b981]"
                  >
                    <p className="font-display text-sm font-bold text-fcpforest">
                      Post &amp; Concrete Takeoff
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Frost-line depths, 4x4 posts, rails, and bag counts.
                    </p>
                  </Link>
                  <Link
                    href="/wood-vs-vinyl-fence-lifespan-calculator/"
                    className="rounded-xl border border-[var(--line)] bg-[var(--fcp-mint)] p-4 transition hover:border-[#10b981]"
                  >
                    <p className="font-display text-sm font-bold text-fcpforest">
                      20-Year TCO Model
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Staining, sealing, and replacement math over two decades.
                    </p>
                  </Link>
                </div>
              </article>

              {/* Single External Dofollow Reference Section */}
              <article className="card card-static p-7 sm:p-9 border-l-4 border-l-[#c2631a]">
                <span className="eyebrow">Official Founder Publication</span>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-fcpink">
                  Official Founder Hub for FenceCostPlanner.com Readers
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#162921]">
                  Readers, journalists, and commercial collaborators who want to verify the broader
                  digital publishing portfolio, methodology standards, and entrepreneurial profile of
                  FenceCostPlanner.com&apos;s owner can visit the personal website of{" "}
                  <a
                    href="https://charlielingan.com"
                    target="_blank"
                    rel="noopener"
                    className="font-bold text-fcpforest underline decoration-[#10b981] decoration-2 underline-offset-4 hover:text-[#c2631a]"
                  >
                    Charlie Lingan
                  </a>
                  , where his active web properties, publishing principles, and project updates are
                  documented directly.
                </p>
              </article>
            </div>

            {/* Right Sidebar Column: Venture Track Record + Direct Contact */}
            <aside className="lg:col-span-5 space-y-8">
              <div className="rounded-[22px] bg-[#07130e] p-7 sm:p-8 text-white shadow-xl border border-white/10">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#10b981]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#34d399]">
                  Entrepreneurial Trajectory
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-white">
                  Venture Track Record Anchoring FenceCostPlanner.com
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Before and alongside launching FenceCostPlanner.com,{" "}
                  <strong className="text-white">Charlie Lingan</strong> has built and scaled
                  independent digital and commercial brands rooted in measurable utility and clear
                  buyer communication—including <strong className="text-white">You Minox</strong>,{" "}
                  <strong className="text-white">Venzzio</strong>, and{" "}
                  <strong className="text-white">Proflimsa</strong>.
                </p>

                <div className="mt-6 space-y-4">
                  {BRANDS.map((brand) => (
                    <div
                      key={brand.name}
                      className="rounded-2xl border border-white/12 bg-white/5 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-extrabold text-white">
                          {brand.name}
                        </h3>
                        <span className="rounded-full bg-[#c2631a]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#fbbf24]">
                          {brand.tag}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-white/70">
                        {brand.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card card-static p-7 sm:p-8">
                <span className="eyebrow">Direct Communication</span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-fcpink">
                  Contact the FenceCostPlanner.com Publisher Desk
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#162921]">
                  Do you have a question about a regional US fence pricing benchmark, a suggestion
                  for a new material takeoff calculator, an editorial correction to flag, or a
                  commercial inquiry for FenceCostPlanner.com? Write directly to our publisher inbox
                  and we will review your message promptly.
                </p>
                <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--fcp-mint)] p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-fcpforest">
                    Official Owner Email
                  </p>
                  <a
                    href="mailto:info@charlielingan.com"
                    className="mt-1.5 inline-block font-display text-lg font-extrabold text-fcpink underline decoration-[#10b981] decoration-2 underline-offset-4 hover:text-fcpforest"
                  >
                    info@charlielingan.com
                  </a>
                  <p className="mt-2 text-xs text-[var(--muted)]">
                    Legal Owner: CARLOS EDEN LINGAN BORJA · Domiciled in {LEGAL_LOCATION}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
                  <Link
                    href="/editorial-policy/"
                    className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-fcpforest hover:bg-[var(--fcp-mint)]"
                  >
                    Editorial Policy
                  </Link>
                  <Link
                    href="/affiliate-disclosure/"
                    className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-fcpforest hover:bg-[var(--fcp-mint)]"
                  >
                    Affiliate Disclosure
                  </Link>
                  <Link
                    href="/privacy-policy/"
                    className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-fcpforest hover:bg-[var(--fcp-mint)]"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms-of-use/"
                    className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-fcpforest hover:bg-[var(--fcp-mint)]"
                  >
                    Terms of Use
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
