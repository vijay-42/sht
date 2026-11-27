import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <LegalPage title="Privacy Policy">
      <p>{site.name} respects your privacy. This policy explains what information we collect and how we use it.</p>
      <h2>Information we collect</h2>
      <ul>
        <li>Contact details you provide (name, phone/WhatsApp number, email, country)</li>
        <li>Medical information and reports you choose to share with us</li>
        <li>Basic, anonymous website usage data</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use your information only to respond to your enquiry, coordinate with hospitals and doctors on your behalf, and arrange travel services you request.</p>
      <h2>Sharing</h2>
      <p>We share medical information only with the hospitals and doctors involved in your care, and only with your consent. We never sell your data.</p>
      <h2>Your rights</h2>
      <p>You may ask us to access, correct or delete your information at any time by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
