"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { mainNav, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

type Sub = { label: string; href: string };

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
      <div className="hidden border-b border-line text-[12.5px] text-muted md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <p>
            <span className="mr-2 inline-block size-1.5 rounded-full bg-leaf-500 align-middle" aria-hidden="true" />
            Coordinators on call 24/7 · Bengaluru, India
          </p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${site.email}`} className="hover:text-ink">
              {site.email}
            </a>
            <a href={site.phoneHref} className="font-semibold text-ink hover:text-brand-600">
              {site.phone}
            </a>
            <span className="font-arabic text-[13px] text-ink" lang="ar" dir="rtl">
              {site.nameArabic}
            </span>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b bg-paper transition-colors ${scrolled ? "border-line" : "border-transparent"}`}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={`${site.name} home`}>
            <Image src="/images/logo.png" alt="" width={48} height={48} priority className="size-12 object-contain" />
            <span className="leading-none">
              <span className="block font-serif text-[1.35rem] text-ink">SHT Healthcare</span>
              <span className="mt-1 block text-[10.5px] font-medium tracking-[0.22em] text-muted uppercase">Medical travel · India</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7" aria-label="Main">
            {mainNav.map((item) => {
              const sub = subMenus[item.href];
              return (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={`relative flex items-center gap-1 py-2 text-[14px] whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:bg-ink after:transition-transform ${
                      isActive(item.href) ? "text-ink after:scale-x-100" : "text-muted after:scale-x-0 hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {sub && <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />}
                  </Link>
                  {sub && (
                    <div className="invisible absolute top-full -left-4 w-64 pt-3 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <div className="card p-2 shadow-[0_20px_40px_-20px_rgba(16,35,61,0.25)]">
                        {sub.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            className="block rounded-[6px] px-3 py-2 text-sm text-muted hover:bg-paper hover:text-ink"
                          >
                            {s.label}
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
            <Link href="/contact#enquiry" className="btn-primary hidden whitespace-nowrap sm:inline-flex">
              Free consultation <ArrowUpRight className="size-4" />
            </Link>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-[6px] border border-ink/20 text-ink xl:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`fixed inset-x-0 top-[76px] bottom-0 overflow-y-auto bg-paper xl:hidden ${open ? "block" : "hidden"}`}
        >
          <nav className="container-x flex flex-col py-4" aria-label="Mobile">
            {mainNav.map((item) => {
              const sub = subMenus[item.href];
              const expanded = mobileSub === item.href;
              return (
                <div key={item.href} className="border-b border-line">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className={`flex-1 py-4 font-serif text-2xl ${isActive(item.href) ? "text-brand-600" : "text-ink"}`}
                    >
                      {item.label}
                    </Link>
                    {sub && (
                      <button
                        type="button"
                        onClick={() => setMobileSub(expanded ? null : item.href)}
                        className="p-3"
                        aria-label={`Show ${item.label}`}
                        aria-expanded={expanded}
                      >
                        <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  {sub && expanded && (
                    <div className="mb-3 grid gap-1 pl-3">
                      {sub.map((s) => (
                        <Link key={s.href} href={s.href} className="py-2 text-[15px] text-muted">
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div className="mt-6 grid gap-3">
              <Link href="/contact#enquiry" className="btn-primary">
                Free Consultation
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </a>
              <a href={site.phoneHref} className="btn-outline">
                <Phone className="size-4" /> {site.phone}
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
