import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  Globe,
  Link2,
  Mail,
  MessageSquareHeart,
  Phone,
  PlayCircle,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import ShareButton from "@/components/ShareButton";
import { WhatsAppIcon } from "@/components/icons";
import { qrSvg, qrTargetUrl } from "@/lib/qr";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Card",
  description: `Call, WhatsApp, email or save the contact of ${site.name} — medical travel coordination in Bangalore, India.`,
  alternates: { canonical: "/qr" },
};

type LinkItem = { label: string; href: string; icon: LucideIcon | "whatsapp"; external?: boolean; download?: boolean; tone?: "whatsapp" };


export default async function QrCardPage() {
  const svg = await qrSvg();

  const links: LinkItem[] = [
    { label: "Website", href: "/", icon: Globe },
    { label: "WhatsApp", href: whatsappLink("Hello SHT Health Care, how can you help me?"), icon: "whatsapp", external: true, tone: "whatsapp" },
    { label: "Call", href: site.phoneHref, icon: Phone },
    { label: "Email", href: `mailto:${site.email}`, icon: Mail },
    { label: "Free Consultation", href: "/contact#enquiry", icon: MessageSquareHeart },
    { label: "Patient Videos", href: "/testimonials", icon: PlayCircle },
    // Social profiles appear automatically once added in src/lib/site.ts
    ...(Object.entries(site.social) as [keyof typeof site.social, string][])
      .filter(([, url]) => url)
      .map(([k, url]) => ({ label: k[0].toUpperCase() + k.slice(1), href: url, icon: Link2, external: true })),
    { label: "Save Contact", href: "/qr/contact.vcf", icon: UserPlus, download: true },
  ];

  const btn =
    "group flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-[17px] font-semibold text-white shadow-[0_10px_24px_-14px_rgba(11,27,51,0.6)] transition active:scale-[0.99]";

  return (
    <div className="relative isolate min-h-dvh overflow-hidden bg-paper-2 px-4 py-10 sm:py-14">
      {/* soft background shapes */}
      <div className="pointer-events-none absolute -top-24 -left-24 -z-10 size-80 rounded-full border-[48px] border-brand-100" aria-hidden="true" />
      <div className="pointer-events-none absolute top-1/2 -right-32 -z-10 size-96 rounded-full bg-brand-100/60" aria-hidden="true" />

      <div className="mx-auto max-w-md">
        {/* Profile */}
        <header className="text-center">
          <span className="mx-auto flex size-28 items-center justify-center rounded-full bg-white shadow-[0_20px_40px_-20px_rgba(11,27,51,0.35)] ring-4 ring-white">
            <Image src="/images/logo.png" alt="SHT Health Care Services logo" width={96} height={96} priority className="size-24 object-contain" />
          </span>
          <h1 className="mt-5 font-display text-[2rem] leading-tight font-bold text-ink">
            SHT <span className="text-brand-600">Health Care</span> Services
          </h1>
          <p lang="ar" dir="rtl" className="font-arabic mt-1 text-lg font-medium text-leaf-600">
            {site.nameArabic}
          </p>
          <p className="mx-auto mt-3 max-w-xs text-[15px] leading-snug text-muted">Medical travel coordination · Bangalore, India</p>

          {/* Quick actions */}
          <div className="mt-6 grid grid-cols-4 gap-2">
            {[
              { label: "Call", href: site.phoneHref, el: <Phone className="size-5" /> },
              { label: "WhatsApp", href: whatsappLink(), el: <WhatsAppIcon className="size-5" />, external: true },
              { label: "Email", href: `mailto:${site.email}`, el: <Mail className="size-5" /> },
              { label: "Save", href: "/qr/contact.vcf", el: <UserPlus className="size-5" />, download: true },
            ].map((a) => (
              <a
                key={a.label}
                href={a.href}
                {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...(a.download ? { download: "SHT-Healthcare.vcf" } : {})}
                className="flex flex-col items-center gap-1.5 rounded-2xl bg-white py-3 text-xs font-semibold text-ink shadow-sm transition hover:text-brand-600"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">{a.el}</span>
                {a.label}
              </a>
            ))}
          </div>
        </header>

        {/* Link buttons */}
        <nav className="mt-8 grid gap-3" aria-label="Contact links">
          {links.map((l) => {
            const inner = (
              <>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  {l.icon === "whatsapp" ? <WhatsAppIcon className="size-5" /> : <l.icon className="size-5" />}
                </span>
                <span className="flex-1 text-center">{l.label}</span>
                <span className="flex size-10 shrink-0 items-center justify-center">
                  {l.download ? <Download className="size-5 opacity-80" /> : <ArrowUpRight className="size-5 opacity-80 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                </span>
              </>
            );
            const cls = `${btn} ${l.tone === "whatsapp" ? "bg-[#1fae55] hover:bg-[#1a9a4b]" : "bg-brand-600 hover:bg-brand-700"}`;
            if (l.href.startsWith("/") && !l.download) {
              return (
                <Link key={l.label} href={l.href} className={cls}>
                  {inner}
                </Link>
              );
            }
            return (
              <a
                key={l.label}
                href={l.href}
                className={cls}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...(l.download ? { download: "SHT-Healthcare.vcf" } : {})}
              >
                {inner}
              </a>
            );
          })}
          <ShareButton url={qrTargetUrl} title={site.name} className={`${btn} bg-ink hover:bg-navy-950`} />
        </nav>

        {/* QR code */}
        <section className="mt-10 rounded-3xl bg-white p-6 text-center shadow-[0_20px_40px_-24px_rgba(11,27,51,0.35)]" aria-labelledby="qr-heading">
          <h2 id="qr-heading" className="font-display text-xl font-semibold">
            Scan to open this card
          </h2>
          <p className="mt-1 text-sm text-muted">Show it to a friend or family member who needs treatment in India.</p>
          <div className="relative mx-auto mt-5 w-56">
            <div className="[&_svg]:h-auto [&_svg]:w-full" role="img" aria-label={`QR code linking to ${qrTargetUrl}`} dangerouslySetInnerHTML={{ __html: svg }} />
            <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-white p-1 shadow-sm">
              <Image src="/images/logo.png" alt="" width={48} height={48} className="size-12 object-contain" />
            </span>
          </div>
          <div className="mt-5 flex justify-center gap-2">
            <a href="/qr/qr-code.png" download className="btn-outline px-4 py-2 text-sm">
              <Download className="size-4" /> PNG
            </a>
            <a href="/qr/qr-code.svg" download className="btn-outline px-4 py-2 text-sm">
              <Download className="size-4" /> SVG (print)
            </a>
          </div>
        </section>

        <footer className="mt-8 text-center text-xs text-muted">
          <p>
            {site.phone} · {site.email}
          </p>
          <p className="mt-1">
            © {site.year} {site.name}
          </p>
        </footer>
      </div>
    </div>
  );
}
