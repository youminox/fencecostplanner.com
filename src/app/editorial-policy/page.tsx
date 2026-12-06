import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Editorial Policy | FenceCostPlanner.com",
  description: "How FenceCostPlanner.com models residential fence pricing, 20-year lifespan TCO, and Amazon product recommendations.",
  alternates: { canonical: `${SITE_URL}/editorial-policy/` },
};

export default function EditorialPolicyPage() {
  return (
    <SimplePage
      title="Editorial Policy"
      subtitle="Standards for US linear-foot pricing accuracy, code safety, and product independence."
      path="/editorial-policy/"
    >
      <h2>Independent Cost Benchmarks</h2>
      <p>
        FenceCostPlanner.com is operated independently by <strong>{LEGAL_OWNER}</strong> ({LEGAL_LOCATION} · <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>). Contractors and manufacturers cannot pay to alter calculator multipliers or product evaluations.
      </p>
      <h2>Safety & Code Disclaimers</h2>
      <p>
        All US municipal permitting thresholds, HOA guidelines, 811 Call Before You Dig practices, and IRC swimming pool barrier figures are educational benchmarks. Always confirm current local ordinances before digging or ordering materials.
      </p>
    </SimplePage>
  );
}
