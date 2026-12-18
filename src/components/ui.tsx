import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, ChevronRight, Mail, Plus } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** Small pill label above section titles. */
export function Kicker({ index, children, light = false }: { index?: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`kicker ${light ? "bg-white/10 text-white" : ""}`}>
      <span className={`size-1.5 rounded-full ${light ? "bg-leaf-500" : "bg-brand-500"}`} aria-hidden="true" />
      {index && <span className="sr-only">{index}</span>}
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  arabic,
  text,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  index?: string;
  title: string;
  arabic?: string;
  text?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  const center = align === "center";
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <Kicker index={index} light={light}>
          {eyebrow}
        </Kicker>
      )}
      <h2 className={`h-section mt-5 ${light ? "text-white" : ""}`}>{title}</h2>
      {arabic && (
        <p lang="ar" dir="rtl" className={`font-arabic mt-3 text-lg font-medium ${center ? "text-center" : "text-left"} ${light ? "text-brand-200" : "text-brand-600"}`}>
          {arabic}
        </p>
      )}
      {text && (
        <p className={`mt-5 max-w-2xl text-[1.0625rem] leading-relaxed ${center ? "mx-auto" : ""} ${light ? "text-white/75" : "text-muted"}`}>
          {text}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  title,
  arabic,
  text,
  crumbs,
  image = "/images/gallery/g29.jpg",
}: {
  title: string;
  arabic?: string;
  text?: string;
  crumbs: { label: string; href?: string }[];
  image?: string;
}) {
  return (
    <section className="pt-2 sm:pt-3">
      <div className="panel relative isolate overflow-hidden bg-brand-700">
        <div className="pointer-events-none absolute -top-40 -right-40 -z-10 size-[34rem] rounded-full border-[70px] border-white/5" aria-hidden="true" />
        <div className="container-x grid items-center gap-10 py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/65">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    <ChevronRight className="size-3.5" />
                    {c.href ? (
                      <Link href={c.href} className="hover:text-white">
                        {c.label}
                      </Link>
                    ) : (
                      <span className="font-medium text-white" aria-current="page">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <h1 className="mt-6 font-display text-[2.6rem] leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl">{title}</h1>
            {arabic && (
              <p lang="ar" dir="rtl" className="font-arabic mt-4 text-left text-xl text-brand-200">
                {arabic}
              </p>
            )}
            {text && <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{text}</p>}
          </div>
          <div className="relative hidden aspect-[5/4] overflow-hidden rounded-3xl lg:col-span-5 lg:block">
            <Image src={image} alt="" fill priority sizes="40vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CTABanner({
  title = "Your Health Journey Starts Here.",
  text = "Looking for medical treatment in India? Let SHT Health Care Services help coordinate your journey with personalized support at every step.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="pb-4 sm:pb-6">
      <div className="panel relative isolate overflow-hidden bg-ink">
        <div className="pointer-events-none absolute -bottom-48 -left-24 -z-10 size-[30rem] rounded-full bg-brand-600/40 blur-3xl" aria-hidden="true" />
        <div className="container-x grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl leading-[1.04] text-white sm:text-5xl">{title}</h2>
            <p className="mt-5 max-w-xl text-lg text-white/70">{text}</p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            <p className="font-semibold text-white">Talk to Our Patient Support Team</p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp py-4 text-base">
              <WhatsAppIcon className="size-5" /> WhatsApp: {site.whatsapp}
            </a>
            <a href={`mailto:${site.email}`} className="btn-ghost-light px-4 py-4 text-base">
              <Mail className="size-4 shrink-0" /> <span className="break-all">{site.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FAQList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-3">
      {items.map((f) => (
        <details key={f.q} className="group rounded-2xl border border-line bg-white px-6 transition-colors open:border-brand-200 open:bg-brand-50/50 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-[17px] font-semibold text-ink">
            {f.q}
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
              <Plus className="size-4" />
            </span>
          </summary>
          <p className="-mt-1 pr-12 pb-6 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CheckList({ items, color = "brand" }: { items: string[]; color?: "brand" | "leaf" }) {
  return (
    <ul className="grid gap-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span
            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
              color === "leaf" ? "bg-leaf-100 text-leaf-600" : "bg-brand-100 text-brand-600"
            }`}
          >
            <Check className="size-3" strokeWidth={3} />
          </span>
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="link-u group">
      {children} <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
    </Link>
  );
}
