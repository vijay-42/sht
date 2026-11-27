import type { Metadata } from "next";
import { CTABanner, FAQList, PageHero, SectionHeading } from "@/components/ui";
import { faqs, services, steps } from "@/lib/content";

export const metadata: Metadata = {
  title: "How It Works",
  description: "From sharing your reports to recovery at home — the 5-step medical travel process with SHT Healthcare Services.",
};

const details = [
  ["Medical reports & scans", "Current prescriptions", "Your questions and preferences"],
  ["Specialist opinion on your case", "Written estimate from the hospital", "Suggested travel dates"],
  ["Medical invitation letter", "e-Medical & attendant visa guidance", "Flight timing, airport pickup & hotel"],
  ["Coordinator at admission", "Interpreter during consultations", "Daily updates for your family"],
  ["Discharge summary & medicines", "Online or in-person follow-ups", "Help with ongoing questions"],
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
          <ol className="border-t border-ink/15">
            {steps.map((s, i) => (
              <li key={s.title} className="grid gap-4 border-b border-ink/15 py-10 md:grid-cols-12 md:gap-8 lg:py-14">
                <span className="font-serif text-6xl leading-none text-brand-600 md:col-span-2 lg:text-7xl">{String(i + 1).padStart(2, "0")}</span>
                <div className="md:col-span-5">
                  <h2 className="font-serif text-3xl sm:text-4xl">{s.title}</h2>
                  <p className="mt-3 max-w-md text-[1.0625rem] leading-relaxed">{s.text}</p>
                </div>
                <ul className="grid content-start gap-2.5 text-[15px] md:col-span-5 md:pt-2">
                  {details[i].map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-[0.7em] h-px w-4 shrink-0 bg-ink/40" aria-hidden="true" /> {d}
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
          <SectionHeading eyebrow="Included support" title="What we take care of" />
          <dl className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="border-t border-ink/15 py-7">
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
