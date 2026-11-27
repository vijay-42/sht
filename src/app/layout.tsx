import type { Metadata, Viewport } from "next";
import { Figtree, IBM_Plex_Sans_Arabic, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import ChromeGate from "@/components/ChromeGate";
import { site } from "@/lib/site";
import { specialties, treatments } from "@/lib/content";

const body = Figtree({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const display = Bricolage_Grotesque({ variable: "--font-display-face", subsets: ["latin"], axes: ["opsz", "wdth"], display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Medical Tourism in India for GCC & International Patients`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "medical tourism India",
    "treatment in India for Saudi patients",
    "medical tourism Bangalore",
    "DRX9000 India",
    "ESMR heart treatment",
    "hospital coordination India",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/images/international-patient.png", width: 800, height: 533 }],
  },
  icons: { icon: "/images/logo.png", apple: "/images/logo.png" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
  areaServed: ["SA", "AE", "OM", "KW", "QA", "BH", "Africa"],
  openingHours: "Mo-Su 00:00-23:59",
  medicalSpecialty: ["Cardiovascular", "Neurologic", "Oncologic", "Orthopedic", "Urologic", "Gastroenterologic", "PlasticSurgery"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${arabic.variable}`}>
      <body className="flex min-h-screen flex-col pb-14 md:pb-0">
        <a href="#main" className="sr-only z-[100] rounded bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ChromeGate>
          <Header
          specialties={specialties.map((s) => ({ label: s.name, href: `/specialties/${s.slug}`, icon: s.icon, short: s.short }))}
          treatments={treatments.map((t) => ({ label: t.name, href: `/treatments/${t.slug}` }))}
          />
        </ChromeGate>
        <main id="main" className="flex-1">
          {children}
        </main>
        <ChromeGate>
          <Footer />
          <FloatingContact />
        </ChromeGate>
      </body>
    </html>
  );
}
