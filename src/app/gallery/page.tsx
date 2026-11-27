import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import { CTABanner, PageHero } from "@/components/ui";
import { galleryImages } from "@/lib/content";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "Moments from our patients' journeys — hospital visits, consultations and care in India.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Photo Gallery" arabic="معرض الصور" text="Visualising our care — moments with our patients and partners." crumbs={[{ label: "Gallery" }]} />
      <section className="section-y">
        <div className="container-x">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
      <CTABanner />
    </>
  );
}
