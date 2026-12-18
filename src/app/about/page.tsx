import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { CTABanner, PageHero, SectionHeading, CheckList } from "@/components/ui";
import { whyUs } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SHT Health Care Services is a medical tourism and patient assistance company based in Bangalore, India, connecting international patients with reputed hospitals and qualified doctors.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        arabic="من نحن"
        text="Your Trusted Medical Travel Assistance Partner in India"
        crumbs={[{ label: "About Us" }]}
      />

      <section className="section-y">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Who we are" title="Medical tourism and patient assistance in Bangalore" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                SHT Health Care Services is a medical tourism and patient assistance company based in Bangalore, India. We help
                international patients access healthcare by connecting them with reputed hospitals, qualified doctors and specialized
                medical facilities.
              </p>
              <p>
                We understand that travelling to another country for medical treatment can be challenging. That is why our dedicated
                team supports patients and their families throughout their journey.
              </p>
              <p>
                From medical appointments and hospital coordination to accommodation, airport transfers, Arabic translation and
                personal assistance, we aim to make every patient&apos;s experience comfortable and convenient.
              </p>
            </div>
            <div className="mt-8">
              <CheckList items={["Medical appointments and hospital coordination", "Accommodation and airport transfers", "Arabic translation", "Personal assistance"]} />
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
              ["End-to-end support", "From airport transfers and accommodation to 24/7 patient support during your stay."],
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
            ["Our mission", "To make healthcare in India more accessible through personalized support and reliable coordination."],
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
            <h3 className="mt-10 text-xl font-semibold">Why choose SHT Health Care Services?</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {whyUs.map((w) => (
                <li key={w} className="flex items-start gap-2.5 rounded-2xl bg-white px-5 py-4 font-medium text-ink">
                  <BadgeCheck className="mt-0.5 size-5 shrink-0 text-leaf-600" /> {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
