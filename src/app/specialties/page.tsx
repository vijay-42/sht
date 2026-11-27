import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTABanner, PageHero, SectionHeading } from "@/components/ui";
import { specialties, treatments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Medical Specialties",
  description: "Neurology, orthopaedics, IVF, kidney, oncology, cardiology, gastroenterology, urology and cosmetic surgery in India — coordinated for international patients.",
};

export default function SpecialtiesPage() {
  return (
    <>
      <PageHero
        title="Comprehensive Solutions"
        arabic="حلول رعاية صحية متكاملة"
        text="Explore the specialties and advanced technologies we coordinate for international patients."
        crumbs={[{ label: "Specialties" }]}
      />

      <section className="section-y">
        <div className="container-x">
          <SectionHeading index="01" eyebrow="Medical specialties" title="Choose your area of care" arabic="التخصصات الطبية" />
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((s, i) => (
              <Link key={s.slug} href={`/specialties/${s.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[10px]">
                  <Image src={s.image} alt={s.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-ink/15 pb-4">
                  <h2 className="font-serif text-[1.75rem] leading-tight group-hover:text-brand-600">
                    <span className="mr-3 align-middle text-sm text-muted italic">{String(i + 1).padStart(2, "0")}</span>
                    {s.name}
                  </h2>
                  <span lang="ar" dir="rtl" className="font-arabic shrink-0 text-sm text-muted">
                    {s.arabic}
                  </span>
                </div>
                <p className="mt-3 text-[15px]">{s.short}</p>
                <span className="link-u mt-3 text-sm">
                  View details <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="advanced" className="section-y bg-paper-2">
        <div className="container-x">
          <SectionHeading index="02" eyebrow="Advanced technologies" title="Specialised, non-invasive options" arabic="تقنيات متقدمة" />
          <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {treatments.map((t) => (
              <Link key={t.slug} href={`/treatments/${t.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-white">
                  <Image src={t.image} alt={t.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal group-hover:text-brand-600">{t.name}</h3>
                <p className="mt-2 text-[15px]">{t.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
