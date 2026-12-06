import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientEffects from "@/components/ClientEffects";
import ReadingProgress from "@/components/ReadingProgress";
import SplitHeading from "@/components/SplitHeading";
import OpenChatButton from "@/components/OpenChatButton";
import ArticleCard from "@/components/ArticleCard";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import CalculatorWidget from "@/components/CalculatorWidget";
import { JsonLd } from "@/components/Breadcrumbs";
import Hero from "@/components/home/Hero";
import ScrollStory from "@/components/home/ScrollStory";
import PostFootingDiagram from "@/components/home/PostFootingDiagram";
import FenceCostOrbit from "@/components/home/FenceCostOrbit";
import FenceCostCounters from "@/components/home/FenceCostCounters";
import InstalledVsDiySlider from "@/components/home/InstalledVsDiySlider";
import YardScenariosCarousel from "@/components/home/YardScenariosCarousel";
import EssentialFenceGearBlock from "@/components/home/EssentialFenceGearBlock";
import StateAndMaterialExplorer from "@/components/home/StateAndMaterialExplorer";
import { getContextualAmazonProducts } from "@/lib/amazon";
import {
  SITE_URL,
  OG_DEFAULT,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
  ambient,
  getAllContent,
  getByPath,
  getCategories,
  type Article,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "FenceCostPlanner.com | US Fence Cost Calculator, Material Takeoff & Guides",
  description:
    "Plan exact US residential fence costs per linear foot, concrete & post takeoffs, and 20-year wood vs. vinyl lifespan savings across 65 US states and 21 materials.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: "FenceCostPlanner.com — US Fence Cost & Takeoff Planner",
    description:
      "Compare installed vs. DIY linear-foot pricing, concrete bags, gate hardware, and 20-year material costs.",
    images: [{ url: OG_DEFAULT(), width: 1200, height: 800, alt: "FenceCostPlanner.com US Fence Cost Guide" }],
  },
};

const MARQUEE_1 = [
  "Western Red Cedar ($32–$48/LF)",
  "White PVC Vinyl ($32–$50/LF)",
  "Treated Pine ($24–$38/LF)",
  "Black Aluminum ($30–$52/LF)",
  "Chain-Link ($14–$26/LF)",
  "Board-on-Board ($38–$56/LF)",
  "Horizontal Cedar ($44–$66/LF)",
  "Composite ($48–$74/LF)",
];

const MARQUEE_2 = [
  "1/3 Post Burial Depth",
  "2–3 Bags 80-lb Concrete/Post",
  "811 Utility Locate First",
  "IRC 48\"–60\" Pool Gate Code",
  "42\"–48\" Northern Frost Depth",
  "Adjust-A-Gate Steel Frames",
  "DIY Saves 42%–55%",
  "Yr 8–10 Vinyl Break-Even",
];

const FAQ = [
  {
    q: "How much does a 200-foot privacy fence cost installed vs. DIY in the US?",
    a: "For a standard 200-linear-foot, 6-foot privacy fence with one walk gate, national contractor pricing averages $4,950–$7,400 for pressure-treated pine, $6,800–$10,400 for Western Red Cedar or white vinyl, and $10,200–$15,400 for composite. DIY builders typically spend 42%–55% less ($2,600–$5,200 in lumber/vinyl, concrete, and fasteners) when renting or owning a post hole auger.",
  },
  {
    q: "How deep should fence posts be buried and how many bags of concrete do I need?",
    a: "Follow the 1/3 rule plus local frost depth: bury 1/3 of the total post height (24\"–30\" in warm states for a 6-ft fence using 8-ft posts, or 36\"–48\" below the frost line in northern states using 9-ft or 10-ft posts). A 10\"–12\" wide hole at 30\"–36\" depth uses 2 to 3 bags of 80-lb concrete per post (or 1 to 1.5 pouches of two-part expanding polyurethane post foam).",
  },
  {
    q: "When does a vinyl or aluminum fence pay for itself compared to wood?",
    a: "White vinyl and ornamental aluminum cost roughly 15%–35% more upfront than treated pine or cedar, but wood requires cleaning and UV staining every 3 years (~$500–$1,200 per cycle on 200 LF) plus occasional post or picket replacements. Most homeowners reach total-cost break-even around Year 8 to Year 10.",
  },
  {
    q: "What adds the most unexpected cost to a fence contractor quote?",
    a: "The top five budget multipliers are: (1) rocky/limestone or caliche soil drilling fees ($35–$85/hole), (2) steep slope racking or stepped panels (+14% to +28% labor), (3) wide 10–14 ft double driveway gates (+$750–$1,650), (4) tearing out old concrete post slugs (+$3.50–$6.50/LF), and (5) property boundary land surveys ($450–$950).",
  },
  {
    q: "Which Amazon tools save the most money on a DIY fence build?",
    a: "A brushless cordless or 52cc gas earth auger pays for itself against multi-day rental fees on 200+ LF jobs, while an Adjust-A-Gate telescoping steel gate kit stops expensive gate sagging, magnetic wrap-around post levels keep posts plumb solo, and penetrating cedar oil applied with an HVLP sprayer halves staining time.",
  },
  {
    q: "Do I need a permit, HOA approval, or 811 locate before digging fence posts?",
    a: "Yes—calling 811 at least 2–3 business days before digging is mandatory and free nationwide to mark buried gas, electric, and fiber lines. Most US HOAs require architectural approval before installation, and many cities require zoning permits for fences over 6 ft, corner-lot sight triangles, or swimming pool barriers.",
  },
];

export default function HomePage() {
  const cats = getCategories();
  const all = getAllContent();
  const infoCats = cats.filter((c) => c.group === "informational");
  const transCats = cats.filter((c) => c.group === "transactional");

  const POPULAR_PATHS = [
    "/fence-cost-by-yard-and-lot-size/200-linear-foot-fence-cost/",
    "/fence-material-comparisons-and-lifespan/cedar-vs-white-vinyl-fence/",
    "/fence-post-concrete-and-takeoff-math/how-many-bags-of-concrete-per-fence-post/",
    "/post-hole-diggers-augers-and-drivers/best-cordless-post-hole-diggers-and-augers/",
    "/gate-hardware-latches-hinges-and-openers/best-no-sag-steel-gate-frame-kits/",
    "/fence-stains-sealers-and-paint-sprayers/best-wood-fence-stains-and-sealers/",
  ];
  const popular: Article[] = POPULAR_PATHS.map((p) => getByPath(p)).filter(Boolean) as Article[];
  for (const a of all) {
    if (popular.length >= 6) break;
    if (!a.isPillar && !popular.includes(a)) popular.push(a);
  }

  const homeAmazon = getContextualAmazonProducts({
    productIds: [
      "ego-40v-60v-cordless-earth-auger-8in",
      "adjust-a-gate-steel-no-sag-kit-60",
      "ready-seal-5gal-wood-fence-stain-cedar",
    ],
    count: 3,
  });

  return (
    <>
      <ReadingProgress />
      <Header variant="dark" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}/#webpage`,
              url: `${SITE_URL}/`,
              name: "FenceCostPlanner.com — US Fence Cost Calculator & Takeoff Guides",
              inLanguage: "en-US",
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/#faq`,
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />

      <main>
        {/* Sections 1-2: Architectural 3D Hero + Particles + Animated H1 */}
        <Hero />

        {/* Section 3: Dual Opposing Marquee Ribbons */}
        <div className="border-y border-[var(--line)] bg-fcpstone py-4 space-y-2.5 overflow-hidden">
          <div className="marquee">
            <div className="marquee-track text-xs sm:text-sm font-display font-extrabold text-fcpforest">
              {MARQUEE_1.concat(MARQUEE_1).map((item, i) => (
                <span key={`m1-${i}`} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-fcpcedar" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="marquee reverse">
            <div className="marquee-track text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
              {MARQUEE_2.concat(MARQUEE_2).map((item, i) => (
                <span key={`m2-${i}`} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-fcpemerald" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Section 4A: Live Embedded Cost Calculator */}
        <section id="calculator" className="wrap py-16">
          <CalculatorWidget embedded />
        </section>

        {/* Section 4B: Spotlight Editorial Mosaic */}
        <section className="wrap py-10">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] items-center">
            <div data-reveal>
              <span className="eyebrow">Cost Breakdown Anatomy</span>
              <SplitHeading
                text="Four Line Items Behind Every Accurate Fence Bid"
                highlight="Four Line Items"
                className="section-title mt-3 text-fcpink"
              />
              <p className="mt-4 text-[var(--muted)] leading-relaxed">
                Contractor estimates often bundle lumber, concrete, gates, and tear-out into one opaque figure. Breaking your yard down by linear feet, regional labor multiplier, footing depth, and gate framing exposes hidden markups instantly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/fence-material-and-post-calculator/" className="btn btn-primary">
                  Open Post & Concrete Calculator →
                </Link>
                <Link href="/wood-vs-vinyl-fence-lifespan-calculator/" className="btn btn-ghost">
                  Compare 20-Yr TCO
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card spot p-5" data-reveal data-reveal-delay="1">
                <span className="text-2xl">🪵</span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-fcpink">Materials & Grade</h3>
                <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
                  Picket thickness (5/8&quot; vs. 7/8&quot;), UC4B ground-contact posts, and hollow vs. reinforced PVC drive 45%–55% of total cost.
                </p>
              </div>
              <div className="card spot p-5" data-reveal data-reveal-delay="2">
                <span className="text-2xl">👷</span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-fcpink">Regional Crew Labor</h3>
                <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
                  Installer labor spans 0.86x in Arkansas/Alabama up to 1.42x in California and Boston due to wage rates and rocky soil.
                </p>
              </div>
              <div className="card spot p-5" data-reveal data-reveal-delay="2">
                <span className="text-2xl">⛏️</span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-fcpink">Frost Footings & Slope</h3>
                <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
                  42&quot;–48&quot; northern frost holes, caliche/limestone drilling, and steep hillside racking add concrete and extra crew hours.
                </p>
              </div>
              <div className="card spot p-5" data-reveal data-reveal-delay="3">
                <span className="text-2xl">🚪</span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-fcpink">Gates & Old Tear-Out</h3>
                <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
                  Walk gates, 12-ft double driveway spans, steel anti-sag frames, and concrete slug haul-away add $350 to $2,500+.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Pinned GSAP ScrollStory */}
        <ScrollStory />

        {/* Section 6: Animated Subsurface Engineering Diagram */}
        <PostFootingDiagram />

        {/* Section 7: 8-Node Interactive Orbit */}
        <FenceCostOrbit />

        {/* Section 8: Scroll-Animated Benchmark Counters + Spec Sheet */}
        <FenceCostCounters />

        {/* Section 9: Draggable Installed vs. DIY Slider */}
        <InstalledVsDiySlider />

        {/* Section 10: Horizontal 4:5 Yard Scenarios Carousel */}
        <YardScenariosCarousel />

        {/* Section 11: Tabbed Amazon US Essential Fencing Gear Showcase */}
        <EssentialFenceGearBlock />

        {/* Section 12A: Interactive State & Material Explorer */}
        <section className="wrap py-12">
          <div className="mb-8">
            <span className="eyebrow">65 US Markets & 21 Materials</span>
            <SplitHeading
              text="Local Labor Multipliers, Frost Depths & $/LF Benchmarks"
              highlight="Local Labor Frost Depths"
              className="section-title mt-2 text-fcpink"
            />
          </div>
          <StateAndMaterialExplorer />
        </section>

        {/* Section 12B: Asymmetric Bento Grid of All 13 Silos + Popular Guides */}
        <section className="wrap py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">813 Deep-Dive Guides</span>
              <SplitHeading
                text="Explore Every Cost Silo & Amazon Hardware Hub"
                highlight="Cost Silo Amazon Hardware"
                className="section-title mt-2 text-fcpink"
              />
            </div>
            <Link href="/html-sitemap/" className="btn btn-ghost text-xs">
              Browse Full 825-Page Sitemap →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {infoCats.map((c, idx) => (
              <Link
                key={c.slug}
                href={`/${c.slug}/`}
                className={`card spot p-6 flex flex-col justify-between ${
                  idx === 0 ? "sm:col-span-2 lg:col-span-2 spot-dark bg-gradient-to-br from-[#07130e] to-[#14532d] text-white border-none" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className={idx === 0 ? "text-[#a3e635]" : "text-fcpforest"}>
                      SEO Cost Silo · {c.count} Guides
                    </span>
                    <span className={idx === 0 ? "text-white/70" : "text-slate-400"}>
                      Informational
                    </span>
                  </div>
                  <h3 className={`mt-2 font-display text-xl font-extrabold ${idx === 0 ? "text-white" : "text-fcpink"}`}>
                    {c.name}
                  </h3>
                  <p className={`mt-2 text-xs leading-relaxed ${idx === 0 ? "text-white/75" : "text-[var(--muted)]"}`}>
                    {c.description}
                  </p>
                </div>
                <span className={`mt-4 text-xs font-extrabold ${idx === 0 ? "text-[#a3e635]" : "text-fcpcedar"}`}>
                  Open Silo Hub →
                </span>
              </Link>
            ))}
          </div>

          <h3 className="mt-12 font-display text-2xl font-extrabold text-fcpink">
            5 Exclusive Amazon US Product Silos (300 Buying Guides)
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {transCats.map((c) => (
              <Link key={c.slug} href={`/${c.slug}/`} className="card spot p-5 flex flex-col justify-between bg-amber-50/40">
                <div>
                  <span className="rounded-full bg-amber-300/80 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950">
                    {c.count} Amazon Guides
                  </span>
                  <h4 className="mt-2.5 font-display text-base font-extrabold text-fcpink">
                    {c.shortName}
                  </h4>
                  <p className="mt-1 text-xs text-[var(--muted)] line-clamp-3">
                    {c.description}
                  </p>
                </div>
                <span className="mt-3 text-xs font-bold text-amber-800">Browse Gear →</span>
              </Link>
            ))}
          </div>

          {popular.length > 0 && (
            <>
              <h3 className="mt-14 font-display text-2xl font-extrabold text-fcpink">
                Most Read Fence Cost & Hardware Guides
              </h3>
              <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {popular.map((a) => (
                  <ArticleCard key={a.slug} a={a} />
                ))}
              </div>
            </>
          )}
        </section>

        {/* Section 13: Editorial Trust & E-E-A-T Comparison */}
        <section className="bg-fcpstone py-16 border-y border-[var(--line)]">
          <div className="wrap grid gap-8 lg:grid-cols-2 items-center">
            <div className="card spot p-7">
              <p className="text-xs font-extrabold uppercase tracking-wider text-fcpforest">
                ✓ FenceCostPlanner Engineering Standard
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li>✓ Separates materials, regional crew labor, gates, slopes, and rock drilling</li>
                <li>✓ Adjusts post lengths and 80-lb concrete bags for real US frost-line depths</li>
                <li>✓ Models 20-year staining & replacement break-even between wood and vinyl/metal</li>
                <li>✓ Links directly to verified Amazon US tools, gate kits, anchors & UV sealers</li>
              </ul>
            </div>
            <div className="card p-7 bg-white">
              <p className="text-xs font-extrabold uppercase tracking-wider text-fcpcedar">
                Editorial Ownership & Transparency
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-fcpink">
                Published by {LEGAL_OWNER}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
                FenceCostPlanner.com is an independent US fencing cost and material-takeoff resource owned by <strong>{LEGAL_OWNER}</strong> (domiciled in {LEGAL_LOCATION} · {LEGAL_EMAIL}). Our calculators and buying guides never accept paid contractor placements.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/about/" className="btn btn-primary text-xs">About & Methodology</Link>
                <Link href="/editorial-policy/" className="btn btn-ghost text-xs">Editorial Policy</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 14: Amazon Showcase + Interactive FAQ */}
        <section className="wrap py-16">
          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle="Top-Rated Fence Tools, Anti-Sag Gate Kits & Stains on Amazon"
            sectionSubtitle="Verified compatibility specs for DIY builds and backyard fence repairs."
            products={homeAmazon}
            source="home-bottom"
          />

          <div className="mt-14 max-w-4xl mx-auto">
            <div className="text-center">
              <span className="eyebrow justify-center">Common Questions</span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-fcpink">
                Fence Cost & Takeoff FAQs
              </h2>
            </div>
            <div className="mt-8 space-y-3">
              {FAQ.map((f, i) => (
                <details
                  key={i}
                  className="group rounded-2xl border border-[var(--line)] bg-white p-5 open:border-[#10b981]/50 open:shadow-sm"
                >
                  <summary className="cursor-pointer list-none font-display text-base sm:text-lg font-bold text-fcpink flex items-center justify-between gap-3">
                    <span>{f.q}</span>
                    <span className="text-fcpforest group-open:rotate-45 transition text-xl">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Section 15: Panoramic Aurora Final CTA */}
        <section className="wrap pb-20">
          <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#07130e] via-[#10291c] to-[#14532d] p-8 sm:p-14 text-white shadow-2xl">
            <div className="hero-grid" aria-hidden />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
              <div>
                <span className="eyebrow !text-[#a3e635]">Instant Fence Planning</span>
                <SplitHeading
                  text="Ready to Lock Your Fence Budget & Material List?"
                  highlight="Fence Budget Material"
                  className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-white"
                />
                <p className="mt-4 max-w-xl text-white/75 leading-relaxed">
                  Ask our AI Fence Cost & Takeoff Advisor for a custom linear-foot breakdown, frost-depth concrete bag count, or compatible Amazon auger and gate hardware pick.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <OpenChatButton className="btn btn-lime shine">
                    Ask AI Fence Advisor →
                  </OpenChatButton>
                  <Link href="/fence-cost-calculator/" className="btn btn-glass">
                    Open Cost Calculator
                  </Link>
                </div>
              </div>
              <div className="float-y overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                <img
                  src={ambient("og-default")}
                  alt="Finished US residential privacy fence and landscaped yard"
                  className="h-64 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ClientEffects />
    </>
  );
}
