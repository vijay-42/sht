import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { Icon, WhatsAppIcon } from "@/components/icons";
import { CTABanner, CheckList, FAQList, PageHero } from "@/components/ui";
import { disclaimer, faqs, regions, specialties } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return regions.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = regions.find((x) => x.slug === slug);
  if (!r) return {};
  return {
    title: `Medical Treatment in India for Patients from ${r.name}`,
    description: `Planning treatment in India from ${r.name}? SHT Healthcare coordinates hospitals, doctors, medical visa, travel and Arabic-speaking support.`,
  };
}

export default async function RegionPage({ params }: Props) {
  const { slug } = await params;
  const r = regions.find((x) => x.slug === slug);
  if (!r) notFound();
  const from = r.slug === "africa" ? "African countries" : r.name;

  return (
    <>
      <PageHero
        title={`Medical Treatment in India for Patients from ${r.name}`}
        arabic={`العلاج في الهند للمرضى من ${r.arabic}`}
        text={`A practical, well-supported route to specialist care in Bengaluru for patients and families from ${from}.`}
        crumbs={[{ label: "Patients" }, { label: r.name }]}
      />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-3xl sm:text-4xl">Why patients from {r.name} choose India</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              India is home to large, well-equipped multi-specialty hospitals and highly experienced specialists. For families from {from},
              it offers short travel times, shorter waiting times for many procedures, and treatment costs that are often lower — with
              hospitals used to caring for international patients.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="border-t border-ink/15 pt-6">
                <h3 className="text-lg font-semibold">Support for your family</h3>
                <div className="mt-5 text-muted">
                  <CheckList items={["Arabic-speaking coordinators", "Halal food guidance & prayer facilities", "Family-friendly hotels near hospitals", "Help for accompanying attendants"]} color="leaf" />
                </div>
              </div>
              <div className="border-t border-ink/15 pt-6">
                <h3 className="text-lg font-semibold">Before you travel</h3>
                <div className="mt-5 text-muted">
                  <CheckList
                    items={[
                      "Confirm your appointment before booking flights",
                      "Request a written hospital estimate",
                      "Prepare reports and translations if needed",
                      "Check insurer or embassy requirements",
                    ]}
                  />
                </div>
              </div>
            </div>

            <h2 className="mt-14 text-3xl sm:text-4xl">Popular treatments</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {specialties.slice(0, 6).map((s) => (
                <Link key={s.slug} href={`/specialties/${s.slug}`} className="card group flex items-center gap-4 p-4 hover:border-brand-300">
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-[6px]">
                    <Image src={s.image} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center gap-2 font-semibold text-navy-900">
                      <Icon name={s.icon} className="size-4 text-brand-500" /> {s.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">{s.short}</span>
                  </span>
                  <ArrowRight className="size-4 text-ink/30 transition group-hover:translate-x-1 group-hover:text-brand-500" />
                </Link>
              ))}
            </div>

            <h2 className="mt-14 mb-6 text-3xl sm:text-4xl">Questions from {r.name}</h2>
            <FAQList items={faqs} />

            <div className="mt-10 flex flex-wrap gap-2">
              {regions
                .filter((x) => x.slug !== r.slug)
                .map((x) => (
                  <Link key={x.slug} href={`/patients/${x.slug}`} className="rounded-full border border-line px-4 py-2 text-sm hover:border-brand-300 hover:text-brand-600">
                    {x.flag} {x.name}
                  </Link>
                ))}
            </div>

            <p className="mt-8 rounded-[6px] bg-paper-2 p-4 text-xs leading-relaxed text-muted">{disclaimer}</p>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 grid gap-6">
              <div className="card p-6">
                <h2 className="text-2xl">Plan your treatment</h2>
                <p className="mt-1 mb-5 text-sm text-muted">Free opinion & estimate.</p>
                <EnquiryForm compact specialties={specialties.map((s) => s.name)} />
              </div>
              <a href={whatsappLink(`Hello SHT Healthcare, I am contacting you from ${r.name} about treatment in India.`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full py-3.5">
                <WhatsAppIcon className="size-5" /> WhatsApp Coordinator
              </a>
            </div>
          </aside>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
