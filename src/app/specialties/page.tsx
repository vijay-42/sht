import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/icons";
import { CTABanner, PageHero, SectionHeading } from "@/components/ui";
import { specialties, treatments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Medical Specialties",
  description: "Cardiology, orthopedics, nephrology, urology, neurology, oncology, gastroenterology, hepatology, dental, spine, fertility and health checkups in India, coordinated for international patients.",
};

export default function SpecialtiesPage() {
  return (
    <>
      <PageHero
        title="Medical Specialties We Support"
        arabic="التخصصات الطبية"
        text="We assist international patients in coordinating consultations and treatment arrangements across various specialties."
        crumbs={[{ label: "Medical Specialties" }]}
      />

      <section className="section-y">
        <div className="container-x">
          <SectionHeading index="01" eyebrow="Medical specialties" title="Connecting You With Specialized Medical Care" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((s, i) => (
              <Link
                key={s.slug}
                href={`/specialties/${s.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-leaf-500/15 bg-white p-3 shadow-[0_10px_26px_-6px_rgba(23,100,192,0.15)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_50px_-12px_rgba(23,100,192,0.3)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image src={s.image} alt={s.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.05]" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-brand-700 backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-linear-to-br group-hover:from-brand-600 group-hover:to-leaf-600 group-hover:text-white">
                      <Icon name={s.icon} className="size-5" />
                    </span>
                    <h2 className="text-xl leading-tight font-bold text-brand-700">{s.name}</h2>
                  </div>
                  <p lang="ar" dir="rtl" className="font-arabic mt-3 text-left text-sm text-muted">{s.arabic}</p>
                  <p className="mt-2 flex-1 text-[15px]">{s.short}</p>
                  <span className="mt-5 inline-flex items-center justify-between rounded-full bg-paper-2 px-5 py-2.5 text-sm font-semibold text-brand-700 transition group-hover:bg-linear-to-r group-hover:from-brand-600 group-hover:to-leaf-600 group-hover:text-white">
                    View treatment details <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-10 text-sm">Note: Treatment recommendations and medical decisions are made by qualified healthcare professionals.</p>
        </div>
      </section>

      <section id="advanced" className="section-y bg-paper-2">
        <div className="container-x">
          <SectionHeading index="02" eyebrow="Advanced technologies" title="Specialised, non-invasive options" arabic="تقنيات متقدمة" />
          <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {treatments.map((t) => (
              <Link key={t.slug} href={`/treatments/${t.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white">
                  <Image src={t.image} alt={t.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold group-hover:text-brand-600">{t.name}</h3>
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
