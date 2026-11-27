import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Sans_Arabic, Newsreader } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { site } from "@/lib/site";
import { specialties, treatments } from "@/lib/content";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const serif = Newsreader({ variable: "--font-serif", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], display: "swap" });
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

export const viewport: Viewport = { themeColor: "#f6f3ec" };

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
    <html lang="en" className={`${jakarta.variable} ${serif.variable} ${arabic.variable}`}>
      <body className="flex min-h-screen flex-col pb-14 md:pb-0">
        <a href="#main" className="sr-only z-[100] rounded bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header
          specialties={specialties.map((s) => ({ label: s.name, href: `/specialties/${s.slug}` }))}
          treatments={treatments.map((t) => ({ label: t.name, href: `/treatments/${t.slug}` }))}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
