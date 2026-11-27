import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { disclaimer, specialties, treatments } from "@/lib/content";

const company = [
  ["About us", "/about"],
  ["How it works", "/how-it-works"],
  ["Patient stories", "/testimonials"],
  ["Gallery", "/gallery"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-white/60">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="rounded-[8px] bg-white p-1">
                <Image src="/images/logo.png" alt="" width={44} height={44} className="size-11" />
              </span>
              <span>
                <span className="block font-serif text-2xl text-white">{site.name}</span>
                <span className="font-arabic block text-left text-sm text-white/50" lang="ar" dir="rtl">
                  {site.nameArabic}
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed">
              Medical facilitation for international patients — connecting you with leading hospitals and specialist doctors in
              Bengaluru, India.
            </p>
            <div className="mt-8 space-y-1">
              <a href={site.phoneHref} className="block font-serif text-3xl text-white hover:text-brand-300">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="block hover:text-white">
                {site.email}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
                WhatsApp →
              </a>
            </div>
          </div>

          <FooterCol title="Company" className="lg:col-span-2">
            {company.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="hover:text-white">
                  {l}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Specialties" className="lg:col-span-3">
            {specialties.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/specialties/${s.slug}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
            {treatments.slice(0, 2).map((t) => (
              <li key={t.slug}>
                <Link href={`/treatments/${t.slug}`} className="hover:text-white">
                  {t.name}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Office" className="lg:col-span-2">
            <li>{site.location}</li>
            <li className="text-white/45">{site.serving}</li>
            <li>{site.hours}</li>
          </FooterCol>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-8 text-xs text-white/40">
          <p className="max-w-4xl leading-relaxed">{disclaimer}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {site.year} {site.name}
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-white">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
              <Link href="/disclaimer" className="hover:text-white">
                Medical disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h3 className="font-serif text-lg font-normal text-white">{title}</h3>
      <ul className="mt-5 space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}
