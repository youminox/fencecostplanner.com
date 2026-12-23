import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy | FenceCostPlanner.com",
  description: "Privacy Policy for FenceCostPlanner.com operated by Carlos Eden Lingan Borja.",
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <SimplePage
      title="Privacy Policy"
      subtitle="How FenceCostPlanner.com handles visitor analytics, AI advisor messages, and advertising cookies."
      path="/privacy-policy/"
    >
      <h2>Data Controller & Contact</h2>
      <p>
        This website (<strong>https://fencecostplanner.com</strong>) is owned and operated by{" "}
        <strong>{LEGAL_OWNER}</strong>, domiciled in <strong>{LEGAL_LOCATION}</strong>. For any privacy inquiry, contact{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>
      <h2>Information Processed</h2>
      <ul>
        <li>
          <strong>Calculators:</strong> All fence cost, takeoff, and 20-year lifespan calculations run locally in your browser without requiring account registration.
        </li>
        <li>
          <strong>AI Fence Advisor Chat:</strong> When you voluntarily send questions in the floating AI chat widget, messages, an anonymous browser visitor ID, and clicked guide links are stored securely to generate responses and improve fence cost coverage. Do not submit sensitive personal or financial information into the chat.
        </li>
        <li>
          <strong>Advertising & Affiliates:</strong> Google AdSense (publisher <code>pub-1070738569472471</code>) and Amazon Associates links may use cookies or local browser parameters to attribute qualifying referrals and display relevant ads.
        </li>
      </ul>
    </SimplePage>
  );
}
