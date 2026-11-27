"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { mainNav, site, whatsappLink } from "@/lib/site";
import { Icon, WhatsAppIcon } from "./icons";

type Sub = { label: string; href: string; icon?: string; short?: string };

export default function Header({ specialties, treatments }: { specialties: Sub[]; treatments: Sub[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMobileSub(null);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const subMenus: Record<string, Sub[]> = { "/specialties": specialties, "/treatments": treatments };
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Top bar */}
      <div className="hidden bg-ink text-[13px] text-white/75 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={site.phoneHref} className="flex items-center gap-2 hover:text-white">
              <Phone className="size-3.5 text-brand-300" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="size-3.5 text-brand-300" /> {site.email}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-leaf-500 opacity-60" />
                <span className="relative size-2 rounded-full bg-leaf-500" />
              </span>
              Coordinators on call 24/7
            </span>
            <span className="font-arabic text-sm text-white" lang="ar" dir="rtl">
              {site.nameArabic}
            </span>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 bg-white/90 backdrop-blur-xl transition-shadow ${scrolled ? "shadow-[0_1px_0_var(--color-line),0_10px_30px_-20px_rgba(11,27,51,0.25)]" : ""}`}>
        <div className="container-x flex h-[78px] items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${site.name} home`}>
            <Image src="/images/logo.png" alt="" width={52} height={52} priority className="size-[52px] object-contain" />
            <span className="leading-none">
              <span className="block font-display text-[1.3rem] font-bold tracking-[-0.03em] text-ink">
                SHT <span className="text-brand-600">Healthcare</span>
              </span>
              <span className="mt-1 block text-[11px] font-semibold tracking-[0.14em] text-leaf-600 uppercase">Services · India</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="relative hidden items-center rounded-full bg-paper-2 p-1 xl:flex" aria-label="Main">
            {mainNav.map((item) => {
              const sub = subMenus[item.href];
              const mega = item.href === "/specialties";
              return (
                <div key={item.href} className={`group ${mega ? "static" : "relative"}`}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-medium whitespace-nowrap transition-colors ${
                      isActive(item.href) ? "bg-white text-brand-700 shadow-sm" : "text-ink/75 hover:text-brand-600"
                    }`}
                  >
                    {item.label}
                    {sub && <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />}
                  </Link>
                  {sub && mega && <SpecialtiesMega items={sub} />}
                  {sub && !mega && (
                    <div className="invisible absolute top-full left-0 w-72 pt-3 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <div className="rounded-3xl border border-line bg-white p-2 shadow-[0_24px_50px_-20px_rgba(11,27,51,0.3)]">
                        {sub.map((s) => (
                          <Link key={s.href} href={s.href} className="flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium text-ink/80 hover:bg-brand-50 hover:text-brand-700">
                            {s.label}
                            <ArrowRight className="size-3.5 opacity-40" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hidden size-11 items-center justify-center rounded-full bg-whatsapp/15 text-[#128c4a] transition hover:bg-whatsapp hover:text-white sm:inline-flex"
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <Link href="/contact#enquiry" className="btn-primary hidden whitespace-nowrap sm:inline-flex">
              Free consultation
            </Link>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full bg-paper-2 text-ink xl:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu (outside the blurred header so `fixed` is relative to the viewport) */}
      <div id="mobile-menu" className={`fixed inset-x-0 top-[78px] bottom-0 z-40 overflow-y-auto bg-white xl:hidden ${open ? "block" : "hidden"}`}>
        <nav className="container-x flex flex-col py-4" aria-label="Mobile">
          {mainNav.map((item) => {
            const sub = subMenus[item.href];
            const expanded = mobileSub === item.href;
            return (
              <div key={item.href} className="border-b border-line">
                <div className="flex items-center justify-between">
                  <Link href={item.href} className={`flex-1 py-4 font-display text-xl font-semibold ${isActive(item.href) ? "text-brand-600" : "text-ink"}`}>
                    {item.label}
                  </Link>
                  {sub && (
                    <button
                      type="button"
                      onClick={() => setMobileSub(expanded ? null : item.href)}
                      className="flex size-10 items-center justify-center rounded-full bg-paper-2"
                      aria-label={`Show ${item.label}`}
                      aria-expanded={expanded}
                    >
                      <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {sub && expanded && (
                  <div className="mb-3 grid gap-1 rounded-2xl bg-paper-2 p-2 sm:grid-cols-2">
                    {sub.map((s) => (
                      <Link key={s.href} href={s.href} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-ink/80 active:bg-white">
                        {s.icon && (
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm">
                            <Icon name={s.icon} className="size-[18px]" />
                          </span>
                        )}
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <div className="mt-6 grid gap-3">
            <Link href="/contact#enquiry" className="btn-primary py-4">
              Free consultation
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp py-4">
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </a>
            <a href={site.phoneHref} className="btn-outline py-4">
              <Phone className="size-4" /> {site.phone}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

/* Specialties mega menu: promo panel + icon grid. */
function SpecialtiesMega({ items }: { items: Sub[] }) {
  return (
    <div className="invisible absolute top-full left-1/2 w-[min(58rem,calc(100vw-2rem))] -translate-x-1/2 translate-y-3 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
      <div className="grid grid-cols-[15rem_1fr] gap-3 rounded-[1.75rem] border border-line bg-white p-3 shadow-[0_30px_70px_-25px_rgba(11,27,51,0.35)]">
        <div className="relative flex flex-col overflow-hidden rounded-[1.25rem] bg-linear-to-br from-brand-700 via-brand-600 to-leaf-600 p-6 text-white">
          <div className="pointer-events-none absolute -right-14 -bottom-14 size-44 rounded-full border-[28px] border-white/10" aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-[0.16em] text-white/70 uppercase">Medical specialties</span>
          <p className="mt-3 font-display text-2xl leading-tight font-semibold">Find the right specialist in India</p>
          <p className="mt-2 text-sm leading-relaxed text-white/75">Free report review and a written hospital estimate before you travel.</p>
          <div className="mt-auto grid gap-2 pt-6">
            <Link href="/specialties" className="btn-white py-2.5 text-sm">
              All specialties <ArrowRight className="size-4" />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 py-1.5 text-sm font-semibold text-white/90 hover:text-white">
              <WhatsAppIcon className="size-4" /> Send reports
            </a>
          </div>
        </div>
        <ul className="grid grid-cols-3 content-start gap-1">
          {items.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="group/item flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-paper-2">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-all group-hover/item:bg-linear-to-br group-hover/item:from-brand-600 group-hover/item:to-leaf-600 group-hover/item:text-white">
                  <Icon name={s.icon ?? "stethoscope"} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] leading-snug font-semibold text-ink group-hover/item:text-brand-700">{s.label}</span>
                  {s.short && <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-snug text-muted">{s.short}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
