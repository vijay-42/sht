import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarClock, CheckCircle2, ChevronRight, FileSearch, Headset, Languages, ShieldCheck, Stethoscope } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { Icon, WhatsAppIcon } from "@/components/icons";
import { FAQList } from "@/components/ui";
import { disclaimer, faqs, services, specialties, steps, whyUs } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Names like "Dental Care" or "Spine Treatment" already say it; plain ones ("Cardiology") get "Treatment" added.
const treatmentName = (name: string) => (/(treatment|care|healthcare|checkups)$/i.test(name) ? name : `${name} Treatment`);
const pageTitle = (name: string) => `${treatmentName(name)} in India`;

export function generateStaticParams() {
  return specialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = specialties.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: pageTitle(s.name),
    description: `${s.overview.slice(0, 150)}…`,
    openGraph: { images: [s.image] },
  };
}

/* Small pill heading used above every section title (gradient, like the reference design). */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-linear-to-r from-brand-600 to-leaf-600 px-4 py-1.5 text-[13px] font-semibold text-white">
      {children}
    </span>
  );
}

function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 h-section">{title}</h2>
      {text && <p className="mt-4 text-[1.0625rem] leading-relaxed">{text}</p>}
    </div>
  );
}

export default async function SpecialtyPage({ params }: Props) {
  const { slug } = await params;
  const s = specialties.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = specialties.filter((x) => x.slug !== s.slug);
  const waMsg = `Hello SHT Health Care, I need information about ${pageTitle(s.name)}.`;

  const pageFaqs = [
    { q: `How long will I need to stay in India for ${treatmentName(s.name).toLowerCase()}?`, a: `Typical stay: ${s.stay}. Your doctor confirms the exact plan after reviewing your reports, and we arrange accommodation for the full stay.` },
    ...faqs,
  ];

  const heroPoints = [
    { icon: FileSearch, title: "Free", text: "Consultation" },
    { icon: Languages, title: "Arabic", text: "Language support" },
    { icon: Headset, title: "24/7", text: "Patient support" },
  ];

  return (
    <>
      {/* ─── Hero: image background, copy + glass stats left, enquiry form right ─── */}
      <section className="pt-2 sm:pt-3">
        <div className="panel relative isolate overflow-hidden bg-navy-950">
          <Image src={s.image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/95 via-navy-950/80 to-navy-950/45" aria-hidden="true" />

          <div className="container-x grid items-center gap-10 py-12 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/65">
                  <li>
                    <Link href="/" className="hover:text-white">Home</Link>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <ChevronRight className="size-3.5" />
                    <Link href="/specialties" className="hover:text-white">Specialties</Link>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <ChevronRight className="size-3.5" />
                    <span className="font-medium text-white" aria-current="page">{s.name}</span>
                  </li>
                </ol>
              </nav>

              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur">
                <Icon name={s.icon} className="size-4 text-leaf-500" /> {s.name}
              </span>
              <h1 className="mt-4 font-display text-[2.5rem] leading-[1.04] tracking-[-0.03em] text-white sm:text-[3.6rem]">
                {pageTitle(s.name)}
              </h1>
              <p lang="ar" dir="rtl" className="font-arabic mt-3 text-left text-xl text-brand-200">{s.arabic}</p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{s.overview}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#enquiry" className="btn bg-linear-to-r from-brand-600 to-leaf-600 text-white shadow-lg shadow-brand-900/30 hover:brightness-110">
                  Book free consultation <ArrowRight className="size-4" />
                </a>
                <a href={whatsappLink(waMsg)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                  <WhatsAppIcon className="size-5" /> Get cost estimate
                </a>
              </div>

              {/* Glass stat bar */}
              <div className="mt-9 flex w-fit max-w-full flex-col gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:gap-0 sm:px-2">
                {heroPoints.map((p, i) => (
                  <div key={p.text} className={`flex items-center gap-3 sm:px-5 ${i > 0 ? "sm:border-l sm:border-white/15" : ""}`}>
                    <span className="flex size-11 items-center justify-center rounded-xl bg-white/15 text-white">
                      <p.icon className="size-5" />
                    </span>
                    <span>
                      <span className="block font-display text-xl leading-none font-semibold text-white">{p.title}</span>
                      <span className="mt-1 block text-[13px] text-white/70">{p.text}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div id="enquiry" className="scroll-mt-28 lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_30px_70px_-20px_rgba(5,20,45,0.6)] sm:p-7">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-brand-600 to-leaf-600" aria-hidden="true" />
                <div className="pointer-events-none absolute -top-20 -right-20 size-44 rounded-full bg-leaf-500/10" aria-hidden="true" />
                <h2 className="relative font-display text-2xl">Start your treatment journey</h2>
                <p className="relative mt-1 mb-5 text-sm">Share your details — a coordinator will call you back.</p>
                <EnquiryForm compact specialties={specialties.map((x) => x.name)} defaultSpecialty={s.name} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Treatments & procedures cards ─── */}
      <section className="section-y">
        <div className="container-x">
          <SectionHead eyebrow="Treatments we coordinate" title={`${treatmentName(s.name)} options`} text={s.short} />
          <div className={`mt-14 grid gap-6 sm:grid-cols-2 ${s.procedures.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {s.procedures.map((p, i) => (
              <div
                key={p}
                className="group relative overflow-hidden rounded-3xl border border-leaf-500/15 bg-white p-6 shadow-[0_10px_26px_-6px_rgba(23,100,192,0.15)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_50px_-12px_rgba(23,100,192,0.3)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-linear-to-br group-hover:from-brand-600 group-hover:to-leaf-600 group-hover:text-white">
                    <Icon name={s.icon} className="size-6" />
                  </span>
                  <span className="font-display text-4xl font-semibold text-brand-100">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-brand-700">{p}</h3>
                <a href="#enquiry" className="link-u mt-4 text-sm">
                  Ask about this <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Conditions + how we plan ─── */}
      <section className="section-y bg-paper-2">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-white p-7 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] transition hover:-translate-y-1.5 sm:p-9">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-heart-500/10 text-heart-500">
              <Stethoscope className="size-6" />
            </span>
            <h2 className="mt-5 text-[1.75rem]">Conditions we help with</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.conditions.map((c) => (
                <li key={c} className="flex items-start gap-2.5 rounded-xl bg-paper-2 px-4 py-3 text-[15px] font-medium text-ink">
                  <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-leaf-600" /> {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-line bg-white p-7 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] transition hover:-translate-y-1.5 sm:p-9">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <ShieldCheck className="size-6" />
            </span>
            <h2 className="mt-5 text-[1.75rem]">How we plan your treatment</h2>
            <p className="mt-3">Every recommendation is based on your actual reports — reviewed by a specialist before you book a flight.</p>
            <ul className="mt-6 grid gap-3">
              {["Specialist review of your reports and scans", "Second opinion from an experienced consultant", "Written treatment plan and hospital estimate"].map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-[15px] font-medium text-ink">
                  <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-brand-600" /> {c}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex items-center gap-4 rounded-2xl bg-linear-to-r from-brand-50 to-leaf-50 p-5">
              <CalendarClock className="size-8 shrink-0 text-brand-600" />
              <div>
                <p className="font-semibold text-ink">Typical stay in India</p>
                <p className="text-sm">{s.stay}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Why India / why us ─── */}
      <section className="section-y">
        <div className="container-x">
          <SectionHead eyebrow="Why patients choose us" title="Why choose SHT Health Care Services?" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w) => (
              <div
                key={w}
                className="group relative flex items-start gap-3 overflow-hidden rounded-3xl border border-brand-500/10 bg-white p-6 shadow-[0_16px_40px_-12px_rgba(8,48,92,0.12)] transition hover:-translate-y-1.5"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-brand-600 to-leaf-600 transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-leaf-600" />
                <h3 className="font-bold">{w}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Journey steps ─── */}
      <section className="section-y bg-linear-to-br from-brand-50 to-white">
        <div className="container-x">
          <SectionHead eyebrow="Simple • Safe • Personalised" title="How it works, step by step" />
          <ol className="mt-16 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((st, i) => (
              <li key={st.title} className="relative rounded-3xl bg-white px-5 pt-11 pb-6 text-center shadow-[0_12px_35px_-10px_rgba(18,79,156,0.2)] transition hover:-translate-y-2">
                <span className="absolute -top-6 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-linear-to-br from-brand-600 to-leaf-600 font-display text-lg font-semibold text-white ring-6 ring-brand-50">
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold text-brand-700">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── International patient support ─── */}
      <section className="section-y">
        <div className="container-x">
          <SectionHead eyebrow="International patient support" title="Built for families travelling from abroad" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {services.map((sv) => (
              <div key={sv.title} className="group relative flex gap-4 overflow-hidden rounded-3xl border border-brand-500/10 bg-white p-6 shadow-[0_16px_40px_-12px_rgba(8,48,92,0.12)] transition hover:-translate-y-1.5">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-brand-600 to-leaf-600 transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={sv.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{sv.title}</h3>
                  <p className="mt-1 text-[15px]">{sv.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="section-y bg-paper-2">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Everything you need to know</Eyebrow>
            <h2 className="mt-4 h-section">Frequently asked questions</h2>
            <p className="mt-4">Can&apos;t find your answer? Our patient support team is available 24/7 on WhatsApp.</p>
            <a href={whatsappLink(waMsg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6">
              <WhatsAppIcon className="size-5" /> Ask on WhatsApp
            </a>
          </div>
          <div className="lg:col-span-8">
            <FAQList items={pageFaqs} />
          </div>
        </div>
      </section>

      {/* ─── Other specialties ─── */}
      <section className="section-y">
        <div className="container-x">
          <SectionHead eyebrow="Explore more" title="Other specialties" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/specialties/${o.slug}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_16px_40px_-16px_rgba(23,100,192,0.35)]">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-linear-to-br group-hover:from-brand-600 group-hover:to-leaf-600 group-hover:text-white">
                  <Icon name={o.icon} className="size-5" />
                </span>
                <span className="flex-1 font-semibold text-ink">{o.name}</span>
                <ArrowRight className="size-4 text-ink/30 transition group-hover:translate-x-1 group-hover:text-brand-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="pb-16 sm:pb-20">
        <div className="panel relative isolate overflow-hidden bg-linear-to-br from-brand-700 via-brand-600 to-leaf-600">
          <div className="pointer-events-none absolute -top-32 -right-32 -z-10 size-[28rem] rounded-full border-[60px] border-white/10" aria-hidden="true" />
          <div className="container-x flex flex-col items-center py-16 text-center sm:py-20">
            <h2 className="max-w-3xl font-display text-[2.1rem] leading-[1.08] text-white sm:text-5xl">
              Your Health Journey Starts Here.
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">Looking for medical treatment in India? Let SHT Health Care Services help coordinate your journey with personalized support at every step.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#enquiry" className="btn-white">
                Book free consultation <ArrowRight className="size-4" />
              </a>
              <a href={whatsappLink(waMsg)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                <WhatsAppIcon className="size-5" /> {site.whatsapp}
              </a>
            </div>
          </div>
        </div>
        <p className="container-x mt-8 text-center text-xs leading-relaxed text-muted">{disclaimer}</p>
      </section>
    </>
  );
}
