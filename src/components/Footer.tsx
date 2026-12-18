import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { disclaimer, specialties, treatments } from "@/lib/content";
import { WhatsAppIcon } from "./icons";

const company = [
  ["About us", "/about"],
  ["Our services", "/services"],
  ["Medical specialties", "/specialties"],
  ["How it works", "/how-it-works"],
  ["Advanced treatments", "/treatments"],
  ["Patient stories", "/testimonials"],
  ["Gallery", "/gallery"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
  ["Contact card & QR", "/qr"],
];

export default function Footer() {
  return (
    <footer className="text-muted">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/images/logo.png" alt="" width={56} height={56} className="size-14" />
            <span>
              <span className="block font-display text-xl font-bold tracking-[-0.03em] text-ink">
                SHT <span className="text-brand-600">Health Care</span>
              </span>
              <span className="font-arabic block text-left text-sm text-muted" lang="ar" dir="rtl">
                {site.nameArabic}
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed">
            Your trusted partner for medical treatment in India — connecting international patients with reputed hospitals and
            qualified doctors in Bangalore.
          </p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6">
            <WhatsAppIcon className="size-5" /> Chat on WhatsApp
          </a>
        </div>

        <FooterCol title="Company" className="lg:col-span-2">
          {company.map(([l, h]) => (
            <li key={h}>
              <Link href={h} className="hover:text-brand-600">
                {l}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Specialties" className="lg:col-span-3">
          {specialties.slice(0, 8).map((s) => (
            <li key={s.slug}>
              <Link href={`/specialties/${s.slug}`} className="hover:text-brand-600">
                {s.name}
              </Link>
            </li>
          ))}
          {treatments.slice(0, 2).map((t) => (
            <li key={t.slug}>
              <Link href={`/treatments/${t.slug}`} className="hover:text-brand-600">
                {t.name}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Contact" className="lg:col-span-3">
          <li className="flex gap-3">
            <Phone className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <a href={site.phoneHref} className="font-semibold text-ink hover:text-brand-600">
              {site.phone}
            </a>
          </li>
          <li className="flex gap-3">
            <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-brand-600">
              {site.whatsapp}
            </a>
          </li>
          <li className="flex gap-3">
            <Mail className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <a href={`mailto:${site.email}`} className="text-sm break-words hover:text-brand-600">
              {site.email}
            </a>
          </li>
          <li className="flex gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <span>{site.location}</span>
          </li>
          <li className="flex gap-3">
            <Clock className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <span>{site.hours}</span>
          </li>
        </FooterCol>
      </div>

      <div className="border-t border-line">
        <div className="container-x py-8 text-xs">
          <p className="max-w-4xl leading-relaxed">{disclaimer}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {site.year} {site.name}. All rights reserved.
            </p>
            <div className="flex gap-5">
              <Link href="/privacy" className="hover:text-ink">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-ink">
                Terms
              </Link>
              <Link href="/disclaimer" className="hover:text-ink">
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
      <h3 className="font-bold text-ink">{title}</h3>
      <ul className="mt-5 space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}
