import productsData from "@/data/amazon-products.json";

export const AMAZON_TAG_US = "fencecostplanner.com-20";
export const AMAZON_TAG_ES = "fencecostplanner.com-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProduct {
  id: string;
  category: string;
  badge: string;
  brand: string;
  title: string;
  subtitle: string;
  specs: Record<string, string>;
  bestForMaterial: string;
  features: string[];
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

export const AMAZON_PRODUCTS: AmazonProduct[] = productsData as unknown as AmazonProduct[];

const BY_ID = new Map<string, AmazonProduct>(
  AMAZON_PRODUCTS.map((p) => [p.id, p])
);

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export function buildAmazonUrl(
  product: AmazonProduct,
  region: AmazonStoreRegion = "US"
): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(
      product.queryES
    )}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(
    product.queryUS
  )}&tag=${AMAZON_TAG_US}`;
}

export function getAmazonProductById(id: string): AmazonProduct | undefined {
  return BY_ID.get(id);
}

export function getProductsByIds(ids?: string[], count = 3): AmazonProduct[] {
  const out: AmazonProduct[] = [];
  const used = new Set<string>();
  if (Array.isArray(ids)) {
    for (const id of ids) {
      const p = BY_ID.get(id);
      if (p && !used.has(p.id)) {
        used.add(p.id);
        out.push(p);
      }
    }
  }
  for (const p of AMAZON_PRODUCTS) {
    if (out.length >= count) break;
    if (!used.has(p.id)) {
      used.add(p.id);
      out.push(p);
    }
  }
  return out.slice(0, Math.max(count, out.length));
}

export function getContextualAmazonProducts(opts: {
  productIds?: string[];
  pillar?: string;
  slug?: string;
  material?: string;
  count?: number;
}): AmazonProduct[] {
  const count = opts.count ?? 3;
  if (opts.productIds && opts.productIds.length > 0) {
    return getProductsByIds(opts.productIds, count);
  }

  const hay = `${opts.pillar || ""} ${opts.slug || ""} ${opts.material || ""}`.toLowerCase();
  const scored = AMAZON_PRODUCTS.map((p, idx) => {
    let score = 0;
    if (opts.material && p.bestForMaterial.toLowerCase().includes(opts.material.toLowerCase())) {
      score += 8;
    }
    if (/auger|digger|post-hole|frost|clay|rock|caliche|t-post|driver|puller/.test(hay) && p.category === "post-hole-diggers-augers-and-drivers") score += 6;
    if (/gate|latch|hinge|opener|sag|cane|drop-rod|caster|wheel|pool|swing|slide/.test(hay) && p.category === "gate-hardware-latches-hinges-and-openers") score += 6;
    if (/base|anchor|mender|foam|cap|solar|bracket|stiffener|concrete|post/.test(hay) && p.category === "post-bases-anchors-caps-and-brackets") score += 6;
    if (/stain|sealer|paint|sprayer|hvlp|airless|wash|cedar|pine|redwood/.test(hay) && p.category === "fence-stains-sealers-and-paint-sprayers") score += 6;
    if (/no-dig|screen|slat|wire|nail|screw|laser|tape|level|chain-link|dog/.test(hay) && p.category === "no-dig-fencing-privacy-screens-and-layout-tools") score += 6;
    const hash = Array.from(hay).reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 997, 7);
    return { p, score: score * 100 - ((idx + hash) % 37) };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, count).map((s) => s.p);
}
