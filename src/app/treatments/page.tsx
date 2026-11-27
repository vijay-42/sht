import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTABanner, PageHero } from "@/components/ui";
import { treatments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Advanced Treatments",
  description: "DRX9000® non-surgical spinal decompression, CARDIOSPEC ESMR™ heart therapy and regenerative treatments in India.",
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        title="Advanced Treatments"
        arabic="العلاجات المتقدمة"
        text="Specialised technologies that may help some patients avoid or delay surgery — always after a doctor's assessment."
        crumbs={[{ label: "Treatments" }]}
      />
      <section className="section-y">
        <div className="container-x grid gap-10">
          {treatments.map((t, i) => (
            <article key={t.slug} className="card grid overflow-hidden md:grid-cols-2">
              <div className={`relative aspect-[4/3] md:aspect-auto md:min-h-[360px] ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={t.image} alt={t.name} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p lang="ar" dir="rtl" className="font-arabic text-left text-leaf-600">
                  {t.arabic}
                </p>
                <h2 className="mt-1 text-3xl sm:text-4xl">{t.name}</h2>
                <p className="mt-2 font-medium text-brand-600">{t.tagline}</p>
                <p className="mt-4 leading-relaxed text-muted">{t.overview}</p>
                <Link href={`/treatments/${t.slug}`} className="btn-primary mt-8 self-start">
                  Learn more <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
