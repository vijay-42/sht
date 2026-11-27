import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { WhatsAppIcon } from "@/components/icons";
import { CTABanner, CheckList, PageHero } from "@/components/ui";
import { disclaimer, specialties, treatments } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = treatments.find((x) => x.slug === slug);
  if (!t) return {};
  return { title: `${t.name} in India`, description: t.tagline + " " + t.overview.slice(0, 110), openGraph: { images: [t.image] } };
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const t = treatments.find((x) => x.slug === slug);
  if (!t) notFound();
  const related = specialties.find((s) => s.slug === t.related);

  return (
    <>
      <PageHero title={t.name} arabic={t.arabic} text={t.tagline} image={t.image} crumbs={[{ label: "Treatments", href: "/treatments" }, { label: t.name }]} />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-4xl">What is {t.name}?</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{t.overview}</p>

            <h2 className="mt-12 text-3xl sm:text-4xl">How it works</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.howItWorks.map((h, i) => (
                <li key={h} className="card flex gap-4 p-5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/25 font-serif text-sm text-ink">{i + 1}</span>
                  <p className="text-slate-700">{h}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-[10px] bg-paper-2 p-7">
                <h3 className="text-lg font-semibold">May be suitable for</h3>
                <div className="mt-5 text-slate-700">
                  <CheckList items={t.suitableFor} />
                </div>
              </div>
              <div className="rounded-[10px] bg-leaf-50 p-7">
                <h3 className="text-lg font-semibold">Key benefits</h3>
                <div className="mt-5 text-slate-700">
                  <CheckList items={t.benefits} color="leaf" />
                </div>
              </div>
            </div>

            {related && (
              <Link href={`/specialties/${related.slug}`} className="card group mt-10 flex items-center justify-between gap-4 p-6 hover:border-brand-300">
                <div>
                  <p className="text-sm text-muted">Related specialty</p>
                  <p className="text-lg font-semibold text-ink">{related.name}</p>
                </div>
                <ArrowRight className="size-5 text-brand-500 transition group-hover:translate-x-1" />
              </Link>
            )}

            <p className="mt-8 rounded-[6px] bg-paper-2 p-4 text-xs leading-relaxed text-muted">{disclaimer}</p>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 grid gap-6">
              <div className="card p-6">
                <h2 className="text-2xl">Check if it&apos;s right for you</h2>
                <p className="mt-1 mb-5 text-sm text-muted">Free specialist review of your reports.</p>
                <EnquiryForm compact specialties={[...treatments.map((x) => x.name), ...specialties.map((x) => x.name)]} defaultSpecialty={t.name} />
              </div>
              <a href={whatsappLink(`Hello SHT Healthcare, I'd like to know more about ${t.name}.`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full py-3.5">
                <WhatsAppIcon className="size-5" /> Ask on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
