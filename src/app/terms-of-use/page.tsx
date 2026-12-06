import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Use | FenceCostPlanner.com",
  description: "Terms of Use and estimation disclaimers for FenceCostPlanner.com.",
  alternates: { canonical: `${SITE_URL}/terms-of-use/` },
};

export default function TermsOfUsePage() {
  return (
    <SimplePage
      title="Terms of Use"
      subtitle="Conditions governing the use of FenceCostPlanner.com calculators and guides."
      path="/terms-of-use/"
    >
      <h2>Owner & Acceptance</h2>
      <p>
        FenceCostPlanner.com is owned and operated by <strong>{LEGAL_OWNER}</strong>, domiciled in <strong>{LEGAL_LOCATION}</strong> (<a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>). By accessing this website, you agree to these Terms of Use.
      </p>
      <h2>Informational Estimates Only</h2>
      <p>
        All linear-foot pricing, concrete bag calculations, wind ratings, frost depths, and municipal permit summaries are provided for general planning purposes. Always obtain a licensed boundary survey, call 811 before digging, and confirm written contractor quotes before starting construction.
      </p>
    </SimplePage>
  );
}
