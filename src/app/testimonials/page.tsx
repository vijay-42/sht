import type { Metadata } from "next";
import TestimonialTabs from "@/components/TestimonialTabs";
import { CTABanner, PageHero } from "@/components/ui";
import { testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Patient Testimonials",
  description: "Watch real video stories from international patients who travelled to India for treatment with SHT Health Care Services.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Patient Success Stories"
        arabic="قصص نجاح المرضى"
        text="Real experiences from patients and families who trusted us with their healthcare journey."
        crumbs={[{ label: "Testimonials" }]}
      />
      <section className="section-y">
        <div className="container-x">
          <TestimonialTabs groups={testimonials} />
        </div>
      </section>
      <CTABanner title="Ready to write your own success story?" />
    </>
  );
}
