import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us | FenceCostPlanner.com",
  description: "Meet the publisher behind FenceCostPlanner.com, our US fencing engineering methodology, and contact details.",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <SimplePage
      title="About FenceCostPlanner.com"
      subtitle="Independent US residential fence cost benchmarks, frost-depth concrete math, and Amazon fencing hardware reviews."
      path="/about/"
    >
      <h2>Who Owns & Publishes FenceCostPlanner.com</h2>
      <p>
        <strong>FenceCostPlanner.com</strong> is owned, published, and operated by{" "}
        <strong>{LEGAL_OWNER}</strong>, domiciled in <strong>{LEGAL_LOCATION}</strong>. For editorial inquiries, regional pricing feedback, or partnership requests, contact{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>
      <h2>Our Fence Engineering & Cost Methodology</h2>
      <p>
        Every calculator and cost guide separates material costs from regional installer labor multipliers across 65 US states and metropolitan areas. Post hole depths reflect local frost lines (from 6&quot; in Florida and Texas up to 48&quot;+ in Minnesota, Wisconsin, and Maine) and standard 1/3 burial geometry.
      </p>
    </SimplePage>
  );
}
