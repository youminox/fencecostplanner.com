import Link from "next/link";
import SplitHeading from "../SplitHeading";
import ResponsiveImg from "../ResponsiveImg";
import { ambient } from "@/lib/content";

const SCENARIOS = [
  {
    img: "home-cedar-privacy",
    t: "6-ft Cedar Backyard Privacy",
    d: "$32–$48/LF installed · Ideal dog & patio enclosure on 1/4-acre lots.",
    href: "/fence-cost-by-material-and-style/western-red-cedar-privacy-fence-cost-per-linear-foot/",
    alt: "Western Red Cedar 6-foot privacy fence in a sunny US suburban backyard",
  },
  {
    img: "home-vinyl-white",
    t: "Maintenance-Free White Vinyl",
    d: "$32–$50/LF installed · Breaks even vs. stained wood around Year 8–10.",
    href: "/fence-material-comparisons-and-lifespan/cedar-vs-white-vinyl-fence/",
    alt: "Clean white PVC vinyl privacy fence along a green suburban lawn",
  },
  {
    img: "home-black-aluminum-pool",
    t: "IRC Pool Safety Aluminum",
    d: "$30–$52/LF · 4-ft/5-ft self-closing gates + MagnaLatch code hardware.",
    href: "/fence-permits-property-lines-and-hoa-rules/irc-swimming-pool-fence-code-requirements/",
    alt: "Black ornamental aluminum fence enclosing a backyard swimming pool deck",
  },
  {
    img: "home-sloped-yard",
    t: "Sloped & Wooded Yards",
    d: "+14%–28% labor · Racked cedar bays vs. stepped panels with kickboards.",
    href: "/gate-grading-removal-and-add-on-costs/cost-to-fence-a-sloped-or-hilly-yard/",
    alt: "Racked cedar fence following a gentle backyard grass slope cleanly",
  },
  {
    img: "home-auger-digging",
    t: "DIY Cordless & Gas Augers",
    d: "Cut 50% off contractor bids by boring 25–40 post holes yourself.",
    href: "/post-hole-diggers-augers-and-drivers/best-cordless-post-hole-diggers-and-augers/",
    alt: "Cordless earth auger beside a clean 8-inch post hole on a residential lawn",
  },
  {
    img: "home-gate-hardware",
    t: "Sag-Free Driveway Gates",
    d: "6x6 posts + Adjust-A-Gate steel frames + solar swing openers.",
    href: "/gate-hardware-latches-hinges-and-openers/best-no-sag-steel-gate-frame-kits/",
    alt: "Double cedar driveway gate with heavy matte black steel strap hinges and latch",
  },
  {
    img: "home-stain-sprayer",
    t: "Cedar Staining & UV Protection",
    d: "150 sq ft/gal rough cedar · Cut staining hours by 70% with HVLP/airless.",
    href: "/fence-stains-sealers-and-paint-sprayers/best-wood-fence-stains-and-sealers/",
    alt: "Freshly stained warm honey cedar fence beside garden landscaping",
  },
];

export default function YardScenariosCarousel() {
  return (
    <section className="py-20 bg-white">
      <div className="wrap flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Real Yard Scenarios</span>
          <SplitHeading
            text="Find Your Exact Project Blueprint"
            highlight="Exact Project"
            className="section-title mt-2 text-fcpink"
          />
        </div>
        <Link href="/fence-cost-by-yard-and-lot-size/" className="btn btn-ghost">
          Explore Lot-Size Budgets →
        </Link>
      </div>

      <div className="mt-8 flex gap-5 overflow-x-auto px-[clamp(18px,5vw,32px)] pb-4 snap-x snap-mandatory no-scrollbar">
        {SCENARIOS.map((sc) => (
          <Link
            key={sc.t}
            href={sc.href}
            className="card spot group relative w-[275px] sm:w-[310px] shrink-0 snap-start overflow-hidden"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-900">
              <ResponsiveImg
                src={ambient(sc.img)}
                alt={sc.alt}
                sizes="310px"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07130e] via-[#07130e]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="font-display text-lg font-extrabold leading-snug">
                  {sc.t}
                </h3>
                <p className="mt-1.5 text-xs text-white/80 leading-relaxed">
                  {sc.d}
                </p>
                <span className="mt-3 inline-block text-xs font-bold text-[#a3e635]">
                  Open Guide →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
