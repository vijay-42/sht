import type { Metadata } from "next";
import Image from "next/image";
import { CTABanner, PageHero, SectionHeading, CheckList } from "@/components/ui";
import { whyUs } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SHT Healthcare Services is a medical facilitation provider bridging international patients and world-class healthcare in India — language, logistics and clinical coordination.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About SHT Healthcare"
        arabic="حول خدماتنا الصحية"
        text="Bridging the gap between international patients and world-class healthcare in India."
        crumbs={[{ label: "About" }]}
      />

      <section className="section-y">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Who we are" title="A stress-free healing journey, start to finish" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                SHT Healthcare Services is a medical facilitation provider for patients from the GCC, Africa and beyond. We handle the
                language, logistics and clinical coordination so you and your family can focus on recovery.
              </p>
              <p>
                Alongside conventional specialties, we provide access to advanced options such as <strong className="text-navy-900">DRX9000® spinal care</strong>,{" "}
                <strong className="text-navy-900">CARDIOSPEC ESMR™ cardiac therapy</strong> and <strong className="text-navy-900">regenerative medicine</strong>.
              </p>
            </div>
            <div className="mt-8">
              <CheckList items={["Arabic & English coordination", "Written hospital estimates before travel", "Visa, airport, hotel & interpreter support", "Follow-up after you return home"]} />
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/international-patient.png" alt="SHT coordinator welcoming an international patient" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section-y border-y border-line bg-white">
        <div className="container-x">
          <SectionHeading index="01" eyebrow="What we stand for" title="Three pillars of our care" arabic="ركائز رعايتنا" />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              ["Global access", "Connecting patients from the GCC and beyond with leading hospitals and specialist doctors in India."],
              ["End-to-end support", "From visa assistance and airport transfers to 24/7 bedside support during your stay."],
              ["Advanced technology", "Access to non-invasive technologies and regenerative healing protocols where clinically appropriate."],
            ].map(([t, d], i) => (
              <div key={t} className="rounded-3xl bg-paper-2 p-7">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-600 font-display text-lg font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-2xl font-semibold">{t}</h3>
                <p className="mt-3 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-14 md:grid-cols-2 md:gap-16">
          {[
            ["Our mission", "To give every international patient a comprehensive, stress-free healing journey — with absolute professionalism and care."],
            ["Our vision", "To be the most trusted bridge between patients across the GCC and Africa and quality healthcare in India."],
          ].map(([t, d]) => (
            <div key={t}>
              <p className="kicker">
                <span className="size-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                {t}
              </p>
              <p className="mt-6 font-display text-3xl leading-snug text-ink sm:text-[2.5rem]">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-y bg-paper-2">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl lg:col-span-5">
            <Image src="/images/samiulla.jpg" alt="Samiulla, Co-Founder and Patient Advocate" fill sizes="(min-width: 1024px) 35vw, 90vw" className="object-cover object-top" />
          </div>
          <div className="lg:col-span-7">
            <p className="kicker"><span className="size-1.5 rounded-full bg-brand-500" aria-hidden="true" />Leadership</p>
            <h2 className="mt-2 text-4xl sm:text-5xl">Samiulla</h2>
            <p lang="ar" dir="rtl" className="font-arabic mt-1 text-left text-xl text-leaf-600">
              سميع الله
            </p>
            <p className="mt-2 font-medium text-muted">Co-Founder & Patient Advocate</p>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Samiulla is dedicated to medical coordination for international patients from the GCC and beyond. He works personally with
              patients and their families to make sure every step — from the first consultation to the journey home — is handled with
              care.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {whyUs.map((w) => (
                <div key={w.title} className="rounded-3xl bg-paper-2 p-7">
                  <h3 className="font-semibold">{w.title}</h3>
                  <p className="mt-1 text-sm text-muted">{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
