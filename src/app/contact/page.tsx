import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact | FenceCostPlanner.com",
  description: "Contact FenceCostPlanner.com publisher Carlos Eden Lingan Borja at info@charlielingan.com.",
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <SimplePage
      title="Contact FenceCostPlanner.com"
      subtitle="Questions about US fence cost benchmarks, material takeoff formulas, or affiliate disclosures."
      path="/contact/"
    >
      <h2>Direct Publisher Contact</h2>
      <p>
        <strong>Website Owner & Publisher:</strong> {LEGAL_OWNER}
        <br />
        <strong>Domicile:</strong> {LEGAL_LOCATION}
        <br />
        <strong>Email:</strong> <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
      </p>
      <p>
        Need an instant linear-foot cost estimate or compatible Amazon hardware recommendation? Use our built-in{" "}
        <strong>FenceCostPlanner AI Advisor</strong> widget in the bottom-right corner of any page.
      </p>
    </SimplePage>
  );
}
