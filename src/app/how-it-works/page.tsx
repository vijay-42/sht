import type { Metadata } from "next";
import { CTABanner, FAQList, PageHero, SectionHeading } from "@/components/ui";
import { faqs, services, steps } from "@/lib/content";

export const metadata: Metadata = {
  title: "How It Works",
  description: "From first contact to follow-up — the 6-step patient journey with SHT Health Care Services.",
};

const details = [
  ["Medical reports & scans", "Current prescriptions", "Your questions and preferences"],
  ["Suitable hospitals for your needs", "Doctor consultation", "Treatment options"],
  ["Hotel or serviced apartment", "Airport pickup & drop", "Transport within the city"],
  ["Doctor appointments", "Arabic translation", "Help with documentation"],
  ["24/7 patient support", "Local transportation", "Help for accompanying family"],
  ["Follow-up appointments", "Communication with your doctors", "Help with ongoing questions"],
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        title="How It Works"
        arabic="كيف نعمل"
        text="A clear, simple process — with a dedicated coordinator beside you at every step."
        crumbs={[{ label: "How It Works" }]}
      />

      <section className="section-y">
        <div className="container-x">
          <ol className="grid gap-4">
            {steps.map((s, i) => (
              <li key={s.title} className="grid gap-4 rounded-3xl bg-paper-2 p-8 md:grid-cols-12 md:gap-8 lg:p-10">
                <span className="flex size-16 items-center justify-center rounded-2xl bg-brand-600 font-display text-2xl font-bold text-white md:col-span-2">{String(i + 1).padStart(2, "0")}</span>
                <div className="md:col-span-5">
                  <h2 className="font-display text-3xl sm:text-4xl">{s.title}</h2>
                  <p className="mt-3 max-w-md text-[1.0625rem] leading-relaxed">{s.text}</p>
                </div>
                <ul className="grid content-start gap-2.5 text-[15px] md:col-span-5 md:pt-2">
                  {details[i].map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" /> {d}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y bg-paper-2">
        <div className="container-x">
          <SectionHeading eyebrow="Included support" title="Our services" />
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="rounded-3xl bg-white p-7">
                <dt className="text-lg font-semibold text-ink">{s.title}</dt>
                <dd className="mt-2 leading-relaxed">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <div className="mt-10">
            <FAQList items={faqs} />
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
