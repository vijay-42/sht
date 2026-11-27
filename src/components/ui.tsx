import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** "01 — Specialties" style label. */
export function Kicker({ index, children, light = false }: { index?: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`kicker ${light ? "text-white/60" : ""}`}>
      {index && <span className={`font-serif text-base italic ${light ? "text-white" : "text-ink"}`}>{index}</span>}
      <span className={`h-px w-8 ${light ? "bg-white/40" : "bg-ink/30"}`} aria-hidden="true" />
      <span>{children}</span>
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
    <div className={`max-w-3xl ${center ? "mx-auto text-center [&_.kicker]:justify-center" : ""}`}>
      {eyebrow && (
        <Kicker index={index} light={light}>
          {eyebrow}
        </Kicker>
      )}
      <h2 className={`h-section mt-5 ${light ? "text-white" : ""}`}>{title}</h2>
      {arabic && (
        <p lang="ar" dir="rtl" className={`font-arabic mt-3 text-lg ${center ? "text-center" : "text-left"} ${light ? "text-white/55" : "text-muted"}`}>
          {arabic}
        </p>
      )}
      {text && (
        <p className={`mt-5 max-w-2xl text-[1.0625rem] leading-relaxed ${center ? "mx-auto" : ""} ${light ? "text-white/70" : "text-muted"}`}>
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
  image = "/images/lobby.jpg",
}: {
  title: string;
  arabic?: string;
  text?: string;
  crumbs: { label: string; href?: string }[];
  image?: string;
}) {
  return (
    <section className="border-b border-line">
      <div className="container-x grid gap-10 pt-10 pb-14 lg:grid-cols-12 lg:gap-12 lg:pt-14 lg:pb-20">
        <div className="lg:col-span-7 lg:pr-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {c.href ? (
                    <Link href={c.href} className="hover:text-ink">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-ink" aria-current="page">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="mt-8 font-serif text-[2.5rem] leading-[1.04] tracking-[-0.02em] sm:text-6xl">{title}</h1>
          {arabic && (
            <p lang="ar" dir="rtl" className="font-arabic mt-4 text-left text-xl text-brand-600">
              {arabic}
            </p>
          )}
          {text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{text}</p>}
        </div>
        <div className="relative hidden aspect-[4/3] self-end overflow-hidden rounded-[10px] lg:col-span-5 lg:block">
          <Image src={image} alt="" fill priority sizes="40vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

export function CTABanner({
  title = "Send us your reports. We'll take it from there.",
  text = "A coordinator reviews your case with a specialist and replies with a treatment plan and a written cost estimate — free, with no obligation.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-ink text-white">
      <div className="container-x grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="lg:col-span-8">
          <h2 className="font-serif text-4xl leading-[1.05] text-white sm:text-6xl">{title}</h2>
          <p className="mt-6 max-w-xl text-lg text-white/65">{text}</p>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-4">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp justify-between px-6 py-4 text-base">
            <span className="flex items-center gap-2.5">
              <WhatsAppIcon className="size-5" /> Send reports on WhatsApp
            </span>
            <ArrowUpRight className="size-5" />
          </a>
          <a href={site.phoneHref} className="btn-ghost-light justify-between px-6 py-4 text-base">
            <span>Call {site.phone}</span>
            <ArrowUpRight className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function FAQList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-ink/15">
      {items.map((f, i) => (
        <details key={f.q} className="group border-b border-ink/15 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-start gap-5 py-6 text-left">
            <span className="w-7 shrink-0 pt-0.5 font-serif text-sm text-muted italic">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1 text-lg font-medium text-ink">{f.q}</span>
            <Plus className="mt-1 size-5 shrink-0 text-ink transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="-mt-2 pr-10 pb-6 pl-12 leading-relaxed text-muted">{f.a}</p>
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
          <span className={`mt-[0.6em] h-px w-4 shrink-0 ${color === "leaf" ? "bg-leaf-600" : "bg-brand-600"}`} aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}
