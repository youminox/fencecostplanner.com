import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | FenceCostPlanner.com",
  description: "Amazon Associates and FTC affiliate disclosure for FenceCostPlanner.com.",
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <SimplePage
      title="Amazon Associates & Affiliate Disclosure"
      subtitle="Full FTC transparency regarding Amazon affiliate links on FenceCostPlanner.com."
      path="/affiliate-disclosure/"
    >
      <h2>Amazon Services LLC Associates Program</h2>
      <p>
        <strong>FenceCostPlanner.com</strong>, owned and operated by{" "}
        <strong>{LEGAL_OWNER}</strong> (domiciled in {LEGAL_LOCATION}, email{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), is a participant in the{" "}
        <strong>Amazon Services LLC Associates Program</strong> (US Tracking ID:{" "}
        <code>fencecostplanner.com-20</code>) and the Amazon EU Associates Programme (Tracking ID:{" "}
        <code>fencecostplanner.com-21</code>), affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and affiliated sites.
      </p>
      <p>
        As an Amazon Associate, we earn from qualifying purchases at no additional cost to you. Product prices and availability on Amazon change frequently; verify live details directly on Amazon before checkout.
      </p>
    </SimplePage>
  );
}
