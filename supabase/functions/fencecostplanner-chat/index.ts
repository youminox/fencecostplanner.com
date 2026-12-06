import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-sync-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const SITE = "https://fencecostplanner.com";
const ALLOWED_MODELS = ["gpt-4o-mini", "gpt-4o"];
const AMAZON_TAG_US = "fencecostplanner.com-20";
const AMAZON_TAG_ES = "fencecostplanner.com-21";
const SYNC_KEY = "fcp-sync-2026";

interface AmazonCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  urlUS: string;
  urlES: string;
}

const AMAZON_PICKS: Record<string, AmazonCard> = {
  "ego-40v-60v-cordless-earth-auger-8in": {
    id: "ego-40v-60v-cordless-earth-auger-8in",
    badge: "Cordless Auger",
    title: "Brushless Cordless Post Hole Auger with 8-Inch Earth Bit",
    subtitle: "High-torque brushless digging for 4x4 and 6x6 post holes with anti-kickback control and zero gas fumes.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("brushless cordless post hole digger earth auger 8 inch")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("ahoyadora bateria broca 200mm")}&tag=${AMAZON_TAG_ES}`,
  },
  "gas-52cc-earth-auger-post-hole-digger": {
    id: "gas-52cc-earth-auger-post-hole-digger",
    badge: "Heavy Clay & Acreage",
    title: "52cc–63cc Gas Earth Auger Post Hole Digger (6\" & 8\" Bits)",
    subtitle: "Sustained torque for hardpan clay, root-heavy backyards, and 200+ linear foot fence builds.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("52cc gas earth auger post hole digger 8 inch bit")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("ahoyadora gasolina 52cc brocas")}&tag=${AMAZON_TAG_ES}`,
  },
  "fiskars-fiberglass-clamshell-post-hole-digger": {
    id: "fiskars-fiberglass-clamshell-post-hole-digger",
    badge: "Manual Precision",
    title: "Heavy-Duty Fiberglass Clamshell Post Hole Digger (Sharpened Blades)",
    subtitle: "Essential for cleaning loose dirt out of auger holes and digging carefully near marked utility lines.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("heavy duty fiberglass post hole digger clamshell")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("cava hoyos manual mango fibra vidrio")}&tag=${AMAZON_TAG_ES}`,
  },
  "adjust-a-gate-steel-no-sag-kit-60": {
    id: "adjust-a-gate-steel-no-sag-kit-60",
    badge: "Anti-Sag Gate Frame",
    title: "Adjust-A-Gate Steel Frame Building Kit (36\"–60\" Wide Openings)",
    subtitle: "Telescoping powder-coated steel frame with truss cable that keeps heavy cedar or pine gates square for years.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Adjust A Gate steel frame kit 36 to 60 inch")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("kit refuerzo puerta madera anti descuelgue")}&tag=${AMAZON_TAG_ES}`,
  },
  "magnalatch-pool-code-safety-gate-latch": {
    id: "magnalatch-pool-code-safety-gate-latch",
    badge: "IRC Pool Code Latch",
    title: "MagnaLatch Top-Pull Magnetic Safety Gate Latch (Key Lockable)",
    subtitle: "Child-resistant magnetic latch built for 48\"–60\" pool barrier compliance on aluminum, vinyl, and wood gates.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("MagnaLatch top pull magnetic pool gate latch")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("cierre magnetico seguridad puerta piscina")}&tag=${AMAZON_TAG_ES}`,
  },
  "heavy-duty-self-closing-gate-hinges-pair": {
    id: "heavy-duty-self-closing-gate-hinges-pair",
    badge: "Self-Closing Hinges",
    title: "Adjustable Tension Self-Closing Gate Hinges (Pair, Outdoor Rated)",
    subtitle: "Required alongside safety latches for pool barriers and convenient hands-free backyard dog gates.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("heavy duty self closing fence gate hinges adjustable tension")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("bisagras autocierre puerta exterior")}&tag=${AMAZON_TAG_ES}`,
  },
  "solar-automatic-swing-gate-opener-kit": {
    id: "solar-automatic-swing-gate-opener-kit",
    badge: "Driveway Automation",
    title: "Solar-Compatible Automatic Swing Gate Opener Kit with Remotes",
    subtitle: "Automates single or double driveway gates without trenching 120V AC power to the street.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("solar automatic swing gate opener kit")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("motor puerta batiente solar")}&tag=${AMAZON_TAG_ES}`,
  },
  "simpson-ez-mender-post-repair-plate": {
    id: "simpson-ez-mender-post-repair-plate",
    badge: "Rotted Post Repair",
    title: "Heavy-Gauge Steel 4x4 Post Repair Anchor Stake (2-Pack)",
    subtitle: "Reinforces leaning or ground-line-rotted 4x4 wood posts in concrete without tearing down fence panels.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("4x4 fence post repair anchor steel stake mender")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("anclaje reparacion poste madera acero")}&tag=${AMAZON_TAG_ES}`,
  },
  "sika-postfix-expanding-fence-post-foam": {
    id: "sika-postfix-expanding-fence-post-foam",
    badge: "No-Mix Post Foam",
    title: "Two-Part Expanding Polyurethane Fence Post Mix Pouches",
    subtitle: "Lightweight alternative to 80-lb concrete bags for remote fence lines, slopes, and mailbox/deck posts.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Sika PostFix expanding fence post mix foam")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("espuma fijacion postes valla")}&tag=${AMAZON_TAG_ES}`,
  },
  "solar-led-4x4-fence-post-cap-lights-8pk": {
    id: "solar-led-4x4-fence-post-cap-lights-8pk",
    badge: "Post Caps & Lighting",
    title: "Warm-White Solar LED 4x4 & 5x5 Fence Post Cap Lights (8-Pack)",
    subtitle: "Seals exposed end-grain against rain rot while illuminating backyard fence lines and gate entries.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("solar LED 4x4 fence post cap lights warm white")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("tapas solares LED postes madera 9x9")}&tag=${AMAZON_TAG_ES}`,
  },
  "ready-seal-5gal-wood-fence-stain-cedar": {
    id: "ready-seal-5gal-wood-fence-stain-cedar",
    badge: "Penetrating Oil Stain",
    title: "Exterior Penetrating Oil Wood Fence Stain & Sealer (5-Gallon Pail)",
    subtitle: "Goof-proof oil-based stain and UV sealer for Western Red Cedar and pressure-treated pine with no lap marks.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Ready Seal 5 gallon exterior wood fence stain sealer")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("lasur protector madera exterior 5 litros")}&tag=${AMAZON_TAG_ES}`,
  },
  "wagner-flexio-hvlp-fence-stain-sprayer": {
    id: "wagner-flexio-hvlp-fence-stain-sprayer",
    badge: "Fast Fence Staining",
    title: "HVLP Handheld Fence Stain & Paint Sprayer with High-Capacity Cup",
    subtitle: "Cuts staining time by 70% on 150–300 LF wood privacy fences and reaches tight shadowbox gaps cleanly.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Wagner Flexio HVLP fence stain paint sprayer")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("pistola pintar vallas madera HVLP")}&tag=${AMAZON_TAG_ES}`,
  },
  "hdpe-6ft-50ft-fence-privacy-screen": {
    id: "hdpe-6ft-50ft-fence-privacy-screen",
    badge: "Chain-Link Privacy",
    title: "6ft x 50ft Heavy-Duty 170-GSM HDPE Fence Privacy Screen with Grommets",
    subtitle: "Upgrades existing galvanized or black chain-link into a visual wind/dog privacy barrier in one afternoon.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("6ft x 50ft fence privacy screen windscreen grommets")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("malla ocultacion valla jardin ojales")}&tag=${AMAZON_TAG_ES}`,
  },
  "no-dig-decorative-metal-dog-fence-panels": {
    id: "no-dig-decorative-metal-dog-fence-panels",
    badge: "No-Dig Dog Barrier",
    title: "No-Dig Rustproof Metal Garden & Dog Fence Panel Kit with Stakes",
    subtitle: "Sturdy spike-anchored metal panels for instant pet containment, HOA-friendly borders, or dig-guard reinforcement.",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("no dig metal fence panels with gate dog barrier")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("paneles valla metalica sin obra perros")}&tag=${AMAZON_TAG_ES}`,
  },
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function estimateCostUsd(model: string, pt: number, ct: number): number {
  if (model === "gpt-4o") {
    return (pt * 2.5 + ct * 10) / 1_000_000;
  }
  return (pt * 0.15 + ct * 0.6) / 1_000_000;
}

const SYSTEM_PROMPT = `You are the FenceCostPlanner.com AI Fence Cost & Takeoff Advisor (100% American English, US residential & small-property fencing market).
Your job is to help US homeowners and DIY builders plan fence budgets, material takeoffs, 20-year lifespan costs, codes, and Amazon fencing gear:
1. Installed vs. DIY Cost Benchmarks (6-ft height US averages):
   - Pressure-Treated Pine Privacy: ~$24–$38/LF installed ($11–$17/LF DIY materials)
   - Western Red Cedar Privacy: ~$32–$52/LF installed ($16–$26/LF DIY materials); Board-on-Board adds ~$5–$9/LF
   - White Vinyl Privacy: ~$30–$50/LF installed ($18–$28/LF DIY materials)
   - Black Aluminum Ornamental (4ft/5ft/6ft): ~$28–$55/LF installed ($17–$32/LF DIY)
   - Galvanized Chain-Link (4ft–6ft): ~$14–$28/LF installed ($7–$14/LF DIY); Black Vinyl-Coated adds ~$3–$6/LF
   - Composite / SimTek Molded Privacy: ~$45–$78/LF installed
   - Add-ons: Single walk gate (+$250–$650), Double driveway gate (+$650–$1,600), Old fence tear-out & disposal (+$3.50–$6.50/LF), Moderate/Steep slope (+12%–28%), Rocky/Caliche soil (+15%–25%), Land survey ($450–$950).
2. Post Hole & Takeoff Math:
   - Rule of thumb: bury 1/3 of total post height (e.g., 6-ft fence uses 8-ft posts buried 24"–30" in warm states, or 9-ft/10-ft posts buried 36"–48" below frost line in northern states like MN, MI, IL, NY, CO).
   - Hole width = 3x post width (10"–12" diameter for a 4x4 nominal 3.5" post). Typically 2 to 2.5 bags of 80-lb concrete per 4x4 line post (3+ bags for corner/gate posts or 36"+ holes).
   - Standard 6-ft privacy fence at 8-ft post spacing uses 3 horizontal 2x4 rails per bay and ~17.5 standard 5.5" dog-ear pickets per 8-ft bay (~22–24 pickets for board-on-board with 1.5" overlap).
   - Stain coverage: ~150 sq ft per gallon on rough cedar (both sides of 100 LF x 6 ft = 1,200 sq ft -> ~8 gallons for coat 1, ~5–6 gal for maintenance coat).
3. Codes, Safety & 20-Year Ownership:
   - Always advise calling 811 at least 2–3 business days before digging.
   - Pool barrier codes (IRC): usually 48"–60" minimum height, self-closing hinges, top-pull child-resistant magnetic latch (54"+ above grade), max 4" picket/rail gaps, outward-swinging gate.
   - Wood vs. Vinyl 20-yr TCO: Wood is ~20%–35% cheaper upfront than vinyl, but staining every 3 years (~$2–$4/LF) + post replacements typically lets vinyl or aluminum break even around Year 7–11.
4. Recommend up to 2 relevant Amazon fencing products from the provided catalog list when helpful (NEVER invent star ratings, review counts, or fixed Amazon dollar prices).
5. Reply clearly and concisely in US English (max ~195 words).

Return strictly valid JSON with keys:
{
  "reply": "string (accurate US fence calculation, takeoff, or advice in US English)",
  "suggested_options": ["2 to 3 short English follow-up chips"],
  "product_ids": ["0 to 2 IDs from the provided Amazon catalog list"],
  "article_slugs": ["0 to 3 slugs from the provided relevant articles list"]
}`;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    if (req.method === "GET") {
      const { data: cfg } = await supabase
        .from("fencecostplanner_chat_config")
        .select("is_enabled, ai_model, welcome_message")
        .eq("id", "default")
        .maybeSingle();

      return json({
        is_enabled: cfg ? Boolean(cfg.is_enabled) : true,
        ai_model: cfg?.ai_model || "gpt-4o-mini",
        welcome_message:
          cfg?.welcome_message ||
          "Hi! 👋 I am the FenceCostPlanner.com AI Fence Cost & Takeoff Advisor (fast mini model). Share your fence material, linear footage, height, and US state—or ask about concrete bags, gate hardware, augers, or stains—for an instant estimate and gear checklist.",
      });
    }

    if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
    const body = await req.json().catch(() => ({}));
    const action = String(body.action || "chat");

    if (action === "sync_articles") {
      const key = req.headers.get("x-sync-key") || "";
      if (key !== SYNC_KEY) return json({ error: "Unauthorized" }, 401);
      const rows = Array.isArray(body.articles) ? body.articles : [];
      if (!rows.length) return json({ synced: 0 });
      const now = new Date().toISOString();
      const clean = rows.map((r: Record<string, unknown>) => ({
        slug: String(r.slug || ""),
        title: String(r.title || ""),
        category: String(r.category || ""),
        category_name: String(r.category_name || ""),
        path: String(r.path || ""),
        excerpt: String(r.excerpt || ""),
        quick_answer: String(r.quick_answer || ""),
        featured_image: String(r.featured_image || ""),
        read_time: String(r.read_time || "7 min"),
        is_transactional: Boolean(r.is_transactional),
        search_text: String(r.search_text || ""),
        active: r.active !== false,
        updated_at: now,
      }));
      const { error } = await supabase
        .from("fencecostplanner_articles")
        .upsert(clean, { onConflict: "slug" });
      if (error) return json({ error: error.message }, 500);
      return json({ ok: true, synced: clean.length });
    }

    if (action === "track_click") {
      const sessionId = body.session_id || null;
      const visitorId = String(body.visitor_id || "");
      const articleSlug = String(body.article_slug || "");
      const articleTitle = String(body.article_title || "");
      const category = String(body.category || "amazon");
      const targetUrl = String(body.target_url || "");
      const pageUrl = String(body.page_url || "");

      await supabase.from("fencecostplanner_chat_clicks").insert({
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: articleSlug,
        article_title: articleTitle,
        category,
        target_url: targetUrl,
        page_url: pageUrl,
      });

      if (sessionId) {
        const { data: sess } = await supabase
          .from("fencecostplanner_chat_sessions")
          .select("clicks_count, clicked_urls")
          .eq("id", sessionId)
          .maybeSingle();
        if (sess) {
          const urls = Array.isArray(sess.clicked_urls) ? sess.clicked_urls : [];
          if (targetUrl && !urls.includes(targetUrl)) urls.push(targetUrl);
          await supabase
            .from("fencecostplanner_chat_sessions")
            .update({
              clicks_count: (sess.clicks_count || 0) + 1,
              clicked_urls: urls.slice(-20),
            })
            .eq("id", sessionId);
        }
      }
      return json({ ok: true });
    }

    const { data: cfg } = await supabase
      .from("fencecostplanner_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    if (cfg && cfg.is_enabled === false) {
      return json({ error: "Chat is currently paused." }, 503);
    }

    const model = ALLOWED_MODELS.includes(String(cfg?.ai_model))
      ? String(cfg.ai_model)
      : "gpt-4o-mini";
    const temperature = Number(cfg?.temperature ?? 0.35);
    const maxMsgs = Number(cfg?.max_messages_per_session ?? 30);
    const customInstr = String(cfg?.custom_instructions || "").trim();

    const userMessage = String(body.message || "").trim().slice(0, 1500);
    if (!userMessage) return json({ error: "Empty message" }, 400);

    const visitorId = String(body.visitor_id || "anon").slice(0, 120);
    const pageUrl = String(body.page_url || SITE).slice(0, 300);
    const userAgent = (req.headers.get("user-agent") || "").slice(0, 280);
    let sessionId: string | null = body.session_id ? String(body.session_id) : null;

    if (!sessionId) {
      const { data: created } = await supabase
        .from("fencecostplanner_chat_sessions")
        .insert({
          visitor_id: visitorId,
          page_url: pageUrl,
          user_agent: userAgent,
          first_user_message: userMessage,
          last_user_message: userMessage,
          messages_count: 1,
          model_used: model,
        })
        .select("id")
        .single();
      sessionId = created?.id || null;
    }

    let history: Array<{ role: string; content: string }> = [];
    if (sessionId) {
      const { data: prev } = await supabase
        .from("fencecostplanner_chat_messages")
        .select("role, content")
        .eq("session_id", sessionId)
        .order("created_at", { ascending: true })
        .limit(12);
      if (prev) history = prev;
      if (history.length >= maxMsgs * 2) {
        return json({
          session_id: sessionId,
          reply: "You have reached the message limit for this session. Use our interactive Fence Cost Calculator, Material Takeoff Tool, or 20-Year Lifespan Comparator—or refresh to start a new thread.",
          suggested_options: [
            "Open Fence Cost Calculator",
            "Open Material & Post Takeoff Calculator",
          ],
          recommended_articles: [],
          recommended_products: [],
        });
      }
      await supabase.from("fencecostplanner_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: userMessage,
        model,
      });
    }

    const terms = userMessage
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2)
      .slice(0, 6);

    let matchedArticles: Array<{
      slug: string;
      title: string;
      category: string;
      category_name: string;
      url: string;
      excerpt: string;
    }> = [];

    if (terms.length > 0) {
      const { data: artRows } = await supabase
        .from("fencecostplanner_articles")
        .select("slug, title, category, category_name, excerpt, search_text")
        .eq("active", true)
        .limit(600);

      if (artRows && artRows.length > 0) {
        const scored = artRows.map((a) => {
          const hay = `${a.title} ${a.search_text || ""} ${a.category_name}`.toLowerCase();
          let sc = 0;
          for (const t of terms) if (hay.includes(t)) sc += 1;
          return { a, sc };
        });
        scored.sort((x, y) => y.sc - x.sc);
        matchedArticles = scored
          .filter((s) => s.sc > 0)
          .slice(0, 6)
          .map(({ a }) => ({
            slug: a.slug,
            title: a.title,
            category: a.category,
            category_name: a.category_name,
            url: `${SITE}/${a.category}/${a.slug}/`,
            excerpt: a.excerpt || "",
          }));
      }
    }

    const productContext = Object.values(AMAZON_PICKS)
      .map((p) => `- ${p.id}: ${p.title} (${p.subtitle})`)
      .join("\n");
    const articleContext = matchedArticles.length
      ? matchedArticles.map((a) => `- ${a.slug} (${a.category}): ${a.title}`).join("\n")
      : "- fence-cost-calculator: Interactive US Fence Cost & Linear Foot Calculator";

    const messagesPayload = [
      {
        role: "system",
        content: `${SYSTEM_PROMPT}${customInstr ? `\n\nExtra admin instructions:\n${customInstr}` : ""}\n\nAvailable Amazon product IDs:\n${productContext}\n\nRelevant site articles:\n${articleContext}`,
      },
      ...history.map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content,
      })),
      { role: "user", content: userMessage },
    ];

    const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature,
        max_tokens: 560,
        response_format: { type: "json_object" },
        messages: messagesPayload,
      }),
    });

    const aiJson = await aiRes.json();
    const rawContent = aiJson?.choices?.[0]?.message?.content || "{}";
    let parsed: {
      reply?: string;
      suggested_options?: string[];
      product_ids?: string[];
      article_slugs?: string[];
    } = {};
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      parsed = { reply: rawContent };
    }

    const reply =
      String(parsed.reply || "").trim() ||
      "For a quick US benchmark, a standard 200-LF, 6-ft Western Red Cedar privacy fence runs roughly $6,400–$10,400 professionally installed (about $3,200–$5,200 in DIY materials, plus 52–65 bags of 80-lb concrete). Share your linear feet, height, material, and state for a tailored takeoff.";
    const suggestedOptions = Array.isArray(parsed.suggested_options)
      ? parsed.suggested_options.slice(0, 3).map(String)
      : [
          "200 LF 6ft cedar vs vinyl cost",
          "How many concrete bags for 25 posts?",
          "Best cordless auger for clay soil",
        ];

    const chosenProds = (Array.isArray(parsed.product_ids) ? parsed.product_ids : [])
      .map((id) => AMAZON_PICKS[id])
      .filter(Boolean)
      .slice(0, 2);

    const chosenSlugs = new Set(Array.isArray(parsed.article_slugs) ? parsed.article_slugs : []);
    const chosenArticles = matchedArticles
      .filter((a) => chosenSlugs.has(a.slug))
      .slice(0, 3);
    if (chosenArticles.length === 0 && matchedArticles.length > 0) {
      chosenArticles.push(...matchedArticles.slice(0, 2));
    }

    const pt = Number(aiJson?.usage?.prompt_tokens || 0);
    const ct = Number(aiJson?.usage?.completion_tokens || 0);
    const tt = Number(aiJson?.usage?.total_tokens || pt + ct);
    const costUsd = estimateCostUsd(model, pt, ct);

    if (sessionId) {
      await supabase.from("fencecostplanner_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: reply,
        recommended_articles: chosenArticles,
        recommended_products: chosenProds,
        suggested_options: suggestedOptions,
        model,
        prompt_tokens: pt,
        completion_tokens: ct,
        total_tokens: tt,
        cost_usd: costUsd,
      });

      const { data: sess } = await supabase
        .from("fencecostplanner_chat_sessions")
        .select("messages_count, prompt_tokens, completion_tokens, total_tokens, estimated_cost_usd")
        .eq("id", sessionId)
        .maybeSingle();

      await supabase
        .from("fencecostplanner_chat_sessions")
        .update({
          last_user_message: userMessage,
          messages_count: (sess?.messages_count || 1) + 1,
          recommended_articles: chosenArticles,
          prompt_tokens: (sess?.prompt_tokens || 0) + pt,
          completion_tokens: (sess?.completion_tokens || 0) + ct,
          total_tokens: (sess?.total_tokens || 0) + tt,
          estimated_cost_usd: Number(sess?.estimated_cost_usd || 0) + costUsd,
          model_used: model,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    await supabase.from("token_usage").insert({
      source: "fencecostplanner.com",
      content_type: "ai_chat",
      model,
      prompt_tokens: pt,
      completion_tokens: ct,
      total_tokens: tt,
      images_generated: 0,
      estimated_cost_usd: costUsd,
      slug: sessionId || "anon",
    });

    return json({
      session_id: sessionId,
      model,
      reply,
      suggested_options: suggestedOptions,
      recommended_articles: chosenArticles,
      recommended_products: chosenProds,
    });
  } catch (err) {
    console.error("fencecostplanner-chat error:", err);
    return json({ error: String((err as Error).message || err) }, 500);
  }
});
