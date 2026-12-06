import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cookie Policy | FenceCostPlanner.com",
  description: "Cookie and local storage disclosure for FenceCostPlanner.com.",
  alternates: { canonical: `${SITE_URL}/cookie-policy/` },
};

export default function CookiePolicyPage() {
  return (
    <SimplePage
      title="Cookie Policy"
      subtitle="Use of browser storage, Google AdSense cookies, and Amazon Associates referral attribution."
      path="/cookie-policy/"
    >
      <h2>How We Use Cookies & Local Storage</h2>
      <p>
        <strong>FenceCostPlanner.com</strong>, published by <strong>{LEGAL_OWNER}</strong> ({LEGAL_LOCATION} · <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), uses minimal local storage keys (<code>fcp_visitor_id</code>, <code>fcp_chat_session_id</code>) to preserve your AI Fence Advisor thread and third-party cookies served by Google AdSense and Amazon.com when you click outbound partner links.
      </p>
      <p>
        You may block or clear cookies at any time through your web browser settings.
      </p>
    </SimplePage>
  );
}
