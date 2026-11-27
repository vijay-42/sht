import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { WhatsAppIcon } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { specialties } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact SHT Healthcare Services for a free medical opinion and treatment estimate. Available 24/7 on phone and WhatsApp.",
};

export default function ContactPage() {
  const cards = [
    { icon: Phone, title: "Call us", lines: [site.phone], href: site.phoneHref, note: "Available 24/7" },
    { icon: WhatsAppIcon, title: "WhatsApp", lines: [site.phone], href: whatsappLink(), note: "Fastest response", external: true },
    { icon: Mail, title: "Email", lines: [site.email, site.emailAlt], href: `mailto:${site.email}`, note: "Reply within 24 hours" },
    { icon: MapPin, title: "Location", lines: [site.location], note: site.serving },
  ];

  return (
    <>
      <PageHero title="Get In Touch" arabic="اتصل بنا" text="Tell us about your needs — our care team will respond quickly with the next steps." crumbs={[{ label: "Contact" }]} />

      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => {
              const I = c.icon;
              const inner = (
                <>
                  <span className="flex size-12 items-center justify-center rounded-[6px] bg-paper-2 text-brand-600">
                    <I className="size-6" />
                  </span>
                  <h2 className="mt-4 text-2xl">{c.title}</h2>
                  {c.lines.map((l) => (
                    <p key={l} className="mt-1 text-sm break-all text-navy-900">
                      {l}
                    </p>
                  ))}
                  <p className="mt-2 text-xs text-muted">{c.note}</p>
                </>
              );
              return c.href ? (
                <a
                  key={c.title}
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card p-6 transition hover:border-brand-300"
                >
                  {inner}
                </a>
              ) : (
                <div key={c.title} className="card p-6">
                  {inner}
                </div>
              );
            })}
          </div>

          <div id="enquiry" className="mt-16 grid scroll-mt-28 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-4xl sm:text-5xl">Request a free consultation</h2>
              <p lang="ar" dir="rtl" className="font-arabic mt-2 text-left text-lg text-leaf-600">
                اطلب استشارة مجانية
              </p>
              <p className="mt-4 text-lg text-muted">
                Fill in the form and a coordinator will contact you on WhatsApp or phone. For the fastest opinion, send your medical reports
                directly on WhatsApp.
              </p>
              <a href={whatsappLink("Hello SHT Healthcare, I would like to share my medical reports.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6">
                <WhatsAppIcon className="size-5" /> Send reports on WhatsApp
              </a>
              <div className="mt-10 flex items-start gap-4 rounded-[10px] bg-paper-2 p-6">
                <Clock className="size-6 shrink-0 text-brand-500" />
                <div>
                  <p className="font-semibold text-navy-900">We&apos;re here around the clock</p>
                  <p className="mt-1 text-sm text-muted">Our team supports patients in multiple time zones, 7 days a week.</p>
                </div>
              </div>
              <div className="mt-6 overflow-hidden rounded-[10px] border border-line">
                <iframe
                  title="Bengaluru map"
                  src="https://www.google.com/maps?q=Bengaluru,Karnataka,India&output=embed"
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="card p-6 sm:p-10">
                <EnquiryForm specialties={specialties.map((s) => s.name)} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
