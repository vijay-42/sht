import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use" };

export default function Page() {
  return (
    <LegalPage title="Terms of Use">
      <p>By using this website you agree to these terms.</p>
      <h2>Our role</h2>
      <p>{site.name} is a medical facilitation service. We help patients connect with hospitals, doctors and travel services. We are not a hospital and do not provide medical treatment.</p>
      <h2>Estimates</h2>
      <p>Treatment costs and durations are estimates provided by hospitals and may change based on the doctor&apos;s assessment and your condition.</p>
      <h2>Website content</h2>
      <p>Content on this website is for general information and is not medical advice. Always consult a qualified doctor.</p>
      <h2>Contact</h2>
      <p>Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
