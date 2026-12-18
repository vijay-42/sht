import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { CTABanner, PageHero, SectionHeading } from "@/components/ui";
import { services, whyUs } from "@/lib/content";
import { BadgeCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Hospital arrangements, doctor appointments, airport pickup, accommodation, Arabic translation, personal assistance, 24/7 support and local transport for international patients in Bangalore.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        arabic="خدماتنا"
        text="Complete medical travel support for international patients, from your arrival in India to your journey home."
        image="/images/international-patient.png"
        crumbs={[{ label: "Our Services" }]}
      />

      <section className="section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Patient services" title="Eight ways we support you and your family" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="rounded-3xl border border-line bg-white p-7 transition hover:border-brand-200 hover:shadow-[0_30px_60px_-30px_rgba(11,27,51,0.3)]">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-paper-2">
        <div className="container-x">
          <SectionHeading eyebrow="Why choose us" title="Why choose SHT Health Care Services?" />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w) => (
              <li key={w} className="flex items-start gap-2.5 rounded-2xl bg-white px-5 py-4 font-semibold text-ink">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-leaf-600" /> {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-4 sm:pt-6">
        <CTABanner />
      </div>
    </>
  );
}
