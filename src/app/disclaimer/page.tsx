import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { disclaimer } from "@/lib/content";

export const metadata: Metadata = { title: "Medical Disclaimer" };

export default function Page() {
  return (
    <LegalPage title="Medical Disclaimer">
      <p><strong>{disclaimer}</strong></p>
      <p>Treatment outcomes vary from person to person. Descriptions of procedures and technologies on this website are general and may not apply to your situation.</p>
      <p>Patient testimonials reflect individual experiences and do not guarantee similar results.</p>
      <p>In a medical emergency, contact your local emergency services immediately.</p>
    </LegalPage>
  );
}
