import Link from "next/link";
import SplitHeading from "../SplitHeading";

export default function PostFootingDiagram() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#07130e] via-[#0d2318] to-[#14532d] py-20 text-white">
      <div className="hero-aurora opacity-60" aria-hidden />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="eyebrow !text-[#a3e635]">Subsurface Engineering</span>
          <SplitHeading
            text="The 1/3 Post Depth & Gravel Drain Standard"
            highlight="Depth Gravel Drain"
            className="section-title mt-3 text-white"
          />
          <p className="mt-4 text-white/75 leading-relaxed">
            Wind overturning force acts on the top 6 feet of privacy pickets like a sail. Setting a 4x4 or steel post at <strong>one-third of its total height</strong> in a hole <strong>3x the post width</strong>—with 6 inches of crushed gravel at the bottom and a sloped concrete collar above turf—prevents frost heave and moisture rot.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="glass p-4">
              <p className="text-xs font-extrabold uppercase text-[#a3e635]">
                Concrete Volume Rule
              </p>
              <p className="mt-1 text-sm text-white/85">
                2–2.5 bags (80 lb) for a 10&quot;×30&quot; line post; 3–4 bags for 42&quot;+ frost zones & 6x6 gate posts.
              </p>
            </div>
            <div className="glass p-4">
              <p className="text-xs font-extrabold uppercase text-amber-300">
                No-Mix Alternative
              </p>
              <p className="mt-1 text-sm text-white/85">
                Two-part expanding polyurethane post foam cures in 15 minutes and seals wood from groundwater.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/fence-post-concrete-and-takeoff-math/how-deep-should-fence-posts-be-buried/"
              className="btn btn-lime shine"
            >
              Read Frost-Line Depth Guide →
            </Link>
            <Link
              href="/fence-material-and-post-calculator/"
              className="btn btn-glass"
            >
              Calculate Concrete Bags
            </Link>
          </div>
        </div>

        <div className="gel-scene rounded-3xl border border-white/15 bg-black/30 p-6 shadow-2xl">
          <svg
            viewBox="0 0 420 340"
            className="w-full h-auto"
            role="img"
            aria-label="Animated fence post footing cross section diagram"
          >
            {/* Sky & Wind arrows */}
            <rect x="0" y="0" width="420" height="150" fill="rgba(255,255,255,0.03)" rx="12" />
            <path d="M40 55 H130" stroke="#34d399" strokeWidth="3" className="fiber-strand" />
            <path d="M25 85 H125" stroke="#a3e635" strokeWidth="3" className="fiber-strand" />
            <text x="26" y="42" fill="#a3e635" fontSize="11" fontWeight="700">WIND LOAD (75–110 MPH)</text>

            {/* Fence rails & pickets */}
            <rect x="200" y="38" width="180" height="92" fill="#92400e" opacity="0.65" rx="4" />
            <rect x="198" y="52" width="182" height="10" fill="#d97706" rx="2" />
            <rect x="198" y="106" width="182" height="10" fill="#d97706" rx="2" />

            {/* Ground line */}
            <rect x="0" y="150" width="420" height="190" fill="#1c1917" opacity="0.7" />
            <line x1="0" y1="150" x2="420" y2="150" stroke="#10b981" strokeWidth="3" />
            <text x="16" y="142" fill="#34d399" fontSize="11" fontWeight="700">GRADE LEVEL</text>

            {/* Post hole & concrete collar */}
            <path d="M150 150 L150 285 L230 285 L230 150 L205 140 L175 140 Z" fill="#64748b" opacity="0.75" />
            {/* Gravel base */}
            <rect x="150" y="285" width="80" height="30" fill="#a8a29e" rx="4" />
            <text x="242" y="303" fill="#e7e5e4" fontSize="10.5" fontWeight="700">6&quot; CRUSHED GRAVEL DRAIN</text>

            {/* 4x4 Post */}
            <rect x="176" y="20" width="28" height="275" fill="#d97706" stroke="#fef3c7" strokeWidth="1.5" rx="2" />

            {/* Dimension callouts */}
            <line x1="120" y1="150" x2="120" y2="315" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 4" />
            <text x="16" y="218" fill="#fbbf24" fontSize="11" fontWeight="800">24&quot;–48&quot; BURIAL</text>
            <text x="16" y="234" fill="#cbd5e1" fontSize="10">(Below Frost Line)</text>
            <text x="242" y="172" fill="#34d399" fontSize="10.5" fontWeight="700">SLOPED CONCRETE CROWN</text>
            <text x="242" y="228" fill="#cbd5e1" fontSize="10.5" fontWeight="700">10&quot;–12&quot; DIAMETER (3x POST)</text>
          </svg>
        </div>
      </div>
    </section>
  );
}
