import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarClock } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { Icon, WhatsAppIcon } from "@/components/icons";
import { CTABanner, CheckList, FAQList, PageHero } from "@/components/ui";
import { disclaimer, faqs, specialties, steps } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return specialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = specialties.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.name} Treatment in India`,
    description: `${s.overview.slice(0, 150)}…`,
    openGraph: { images: [s.image] },
  };
}

export default async function SpecialtyPage({ params }: Props) {
  const { slug } = await params;
  const s = specialties.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = specialties.filter((x) => x.slug !== s.slug).slice(0, 4);

  return (
    <>
      <PageHero
        title={`${s.name} Treatment in India`}
        arabic={s.arabic}
        text={s.short}
        image={s.image}
        crumbs={[{ label: "Specialties", href: "/specialties" }, { label: s.name }]}
      />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">

            <h2 className="text-3xl sm:text-4xl">Overview</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{s.overview}</p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="border-t border-ink/15 pt-6">
                <h3 className="text-lg font-semibold">Conditions we help with</h3>
                <div className="mt-5 text-muted">
                  <CheckList items={s.conditions} color="leaf" />
                </div>
              </div>
              <div className="border-t border-ink/15 pt-6">
                <h3 className="text-lg font-semibold">Treatments & procedures</h3>
                <div className="mt-5 text-muted">
                  <CheckList items={s.procedures} />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4 rounded-[10px] bg-paper-2 p-6">
              <CalendarClock className="size-8 shrink-0 text-brand-600" />
              <div>
                <p className="font-semibold text-navy-900">Typical stay in India</p>
                <p className="text-muted">{s.stay}. Your doctor will confirm after reviewing your reports.</p>
              </div>
            </div>

            <h2 className="mt-14 text-3xl sm:text-4xl">How we help you</h2>
            <ol className="mt-6 grid gap-4">
              {steps.map((st, i) => (
                <li key={st.title} className="flex gap-5 border-t border-ink/15 py-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-ink/25 font-serif text-ink">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{st.title}</h3>
                    <p className="mt-1 text-muted">{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="mt-14 mb-6 text-3xl sm:text-4xl">Frequently asked questions</h2>
            <FAQList items={faqs.slice(0, 4)} />

            <p className="mt-8 rounded-[6px] bg-paper-2 p-4 text-xs leading-relaxed text-muted">{disclaimer}</p>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 grid gap-6">
              <div className="card p-6">
                <h2 className="text-2xl">Get a free opinion</h2>
                <p className="mt-1 mb-5 text-sm text-muted">Share your details and we&apos;ll call you back.</p>
                <EnquiryForm compact specialties={specialties.map((x) => x.name)} defaultSpecialty={s.name} />
              </div>
              <a href={whatsappLink(`Hello SHT Healthcare, I need information about ${s.name} treatment in India.`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full py-3.5">
                <WhatsAppIcon className="size-5" /> Send reports on WhatsApp
              </a>
              <div className="card p-6">
                <h2 className="text-xl">Other specialties</h2>
                <ul className="mt-4 grid gap-1">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/specialties/${o.slug}`} className="group flex items-center gap-3 rounded-lg p-2 hover:bg-paper-2">
                        <Icon name={o.icon} className="size-5 text-brand-500" />
                        <span className="flex-1 text-sm font-medium text-navy-900">{o.name}</span>
                        <ArrowRight className="size-4 text-ink/30 transition group-hover:translate-x-1 group-hover:text-brand-500" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
