import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Languages, Phone, ShieldCheck } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import VideoCard from "@/components/VideoCard";
import { Icon, WhatsAppIcon } from "@/components/icons";
import { CTABanner, CheckList, FAQList, Kicker, MoreLink, SectionHeading } from "@/components/ui";
import { faqs, services, specialties, steps, testimonials, treatments, welcomeCountries, whyUs } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

const totalVideos = testimonials.success.videos.length + testimonials.hospital.videos.length + testimonials.treatments.videos.length;
const marqueePhotos = ["g10", "g11", "g13", "g15", "g17", "g20", "g23", "g24", "g28", "g30", "g32", "g34"];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="pt-2 sm:pt-3">
        <div className="panel relative isolate overflow-hidden bg-paper-2">
          <div className="pointer-events-none absolute top-1/2 -right-32 -z-10 size-[44rem] -translate-y-1/2 rounded-full bg-brand-100/70" aria-hidden="true" />
          <div className="container-x grid items-center gap-14 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
            <div className="animate-fade-up lg:col-span-6">
              <Kicker>Medical travel to Bangalore, India</Kicker>
              <h1 className="display mt-6">
                Your Health,{" "}
                <span className="relative inline-block text-brand-600">
                  Our Priority.
                  <svg className="absolute -bottom-2 left-0 w-full text-leaf-500" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 9C60 3 160 1 298 6" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p lang="ar" dir="rtl" className="font-arabic mt-7 text-left text-xl font-medium text-ink/70">
                صحتك أولويتنا — شريكك الموثوق للعلاج في الهند
              </p>
              <p className="mt-5 max-w-lg text-xl font-semibold text-ink">Your Trusted Partner for Medical Treatment in India.</p>
              <p className="mt-3 max-w-lg text-lg leading-relaxed">
                At SHT Health Care Services, we make your medical journey to India simple, comfortable and stress-free. From finding
                the right hospital and experienced doctors to arranging accommodation, transportation and personal assistance, we
                provide complete medical travel support for international patients.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#enquiry" className="btn-primary px-7 py-4 text-base">
                  Book a Free Consultation <ArrowRight className="size-4" />
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-white px-7 py-4 text-base shadow-sm">
                  <WhatsAppIcon className="size-5 text-[#1a9e4b]" /> Contact Us on WhatsApp
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-ink/70">
                <span className="flex items-center gap-1.5">
                  <BadgeCheck className="size-4 text-brand-600" /> Free opinion &amp; estimate
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-brand-600" /> 100% confidential
                </span>
                <span className="flex items-center gap-1.5">
                  <Languages className="size-4 text-brand-600" /> Arabic &amp; English
                </span>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="relative mx-auto aspect-[5/6] max-w-[30rem] overflow-hidden rounded-[2.5rem] border-[10px] border-white shadow-[0_40px_80px_-40px_rgba(11,27,51,0.45)]">
                <Image
                  src="/images/gallery/g31.jpg"
                  alt="A patient at discharge, holding flowers, with the SHT Health Care team"
                  fill
                  priority
                  sizes="(min-width: 1024px) 34vw, 90vw"
                  className="object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/55 to-transparent" aria-hidden="true" />

                {/* Everything sits inside the photo, 16px from the edges */}
                <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
                  <span className="flex items-center whitespace-nowrap gap-2 rounded-full bg-white/95 py-1.5 pr-3.5 pl-1.5 text-xs sm:text-[13px] font-semibold text-ink shadow-sm backdrop-blur">
                    <span className="flex size-6 items-center justify-center rounded-full bg-leaf-100 text-leaf-600">
                      <BadgeCheck className="size-4" />
                    </span>
                    Real patient · Bangalore
                  </span>
                  <span className="hidden rounded-full bg-ink/85 px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap text-white backdrop-blur sm:inline-block">24/7 support</span>
                </div>

                <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-lg">
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-full">
                    <Image src="/images/samiulla.jpg" alt="" fill sizes="44px" className="object-cover object-top" />
                  </span>
                  <span className="min-w-0 flex-1 text-sm leading-tight">
                    <span className="block font-bold text-ink">Samiulla</span>
                    <span className="text-muted">Your coordinator</span>
                  </span>
                  <a href={site.phoneHref} className="btn-primary shrink-0 px-4 py-2.5 text-sm">
                    <Phone className="size-3.5" /> Call
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALTY MARQUEE */}
      <section className="overflow-hidden py-8" aria-label="Specialties">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...specialties, ...specialties].map((s, i) => (
            <Link
              key={`${s.slug}-${i}`}
              href={`/specialties/${s.slug}`}
              aria-hidden={i >= specialties.length}
              tabIndex={i >= specialties.length ? -1 : undefined}
              className="flex items-center gap-2.5 rounded-full border border-line bg-white py-2.5 pr-5 pl-2.5 text-[15px] font-semibold whitespace-nowrap text-ink transition hover:border-brand-300 hover:text-brand-600"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Icon name={s.icon} className="size-4" />
              </span>
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      {/* SPECIALTIES BENTO */}
      <section className="pt-10 pb-20 sm:pb-24 lg:pb-28">
        <div className="container-x">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="relative isolate flex flex-col gap-8 overflow-hidden rounded-3xl bg-brand-600 p-8 text-white sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-end lg:justify-between lg:p-12">
              <div className="pointer-events-none absolute -top-24 right-1/4 -z-10 size-80 rounded-full border-[56px] border-white/10" aria-hidden="true" />
              <div className="max-w-2xl">
                <Kicker light>Medical specialties we support</Kicker>
                <h2 className="mt-5 font-display text-4xl leading-[1.05] text-white sm:text-5xl">Connecting You With Specialized Medical Care</h2>
                <p lang="ar" dir="rtl" className="font-arabic mt-3 text-left text-lg text-brand-100">
                  التخصصات الطبية
                </p>
                <p className="mt-4 max-w-lg text-white/80">
                  We assist international patients in coordinating consultations and treatment arrangements across various specialties.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <Link href="/specialties" className="btn-white">
                  All specialties <ArrowRight className="size-4" />
                </Link>
                <a
                  href={whatsappLink("Hello SHT Health Care, I'm not sure which specialty I need. Can you help?")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  <WhatsAppIcon className="size-5" /> Not sure? Ask us
                </a>
              </div>
            </div>

            {specialties.slice(0, 12).map((s) => (
              <Link key={s.slug} href={`/specialties/${s.slug}`} className="group flex items-start gap-4 rounded-3xl border border-line bg-white p-6 transition hover:border-brand-200 hover:bg-brand-50/60">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <span className="flex-1">
                  <span className="block text-lg font-bold text-ink">{s.name}</span>
                  <span className="mt-1 block text-[15px] leading-snug">{s.short}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-ink/25 transition group-hover:text-brand-600" />
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm">Note: Treatment recommendations and medical decisions are made by qualified healthcare professionals.</p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-y bg-paper-2">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="How it works" title="From your first message to the flight home" arabic="رحلتك العلاجية في ٦ خطوات" />
            <MoreLink href="/how-it-works">See the full process</MoreLink>
          </div>
          <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className={`relative rounded-3xl p-6 ${i === 0 ? "bg-brand-600 text-white" : "bg-white"}`}>
                <span
                  className={`relative z-10 flex size-12 items-center justify-center rounded-2xl font-display text-xl font-bold ${
                    i === 0 ? "bg-white text-brand-600" : "bg-brand-50 text-brand-600"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className={`mt-5 text-lg font-bold ${i === 0 ? "text-white" : ""}`}>{s.title}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${i === 0 ? "text-white/80" : ""}`}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ADVANCED TREATMENTS */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Advanced, non-invasive options"
            title="Explore options before surgery"
            arabic="تقنيات علاجية متقدمة"
            text="Specialised technologies that may help some patients avoid or delay an operation — always after a doctor reviews your reports."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {treatments.map((t) => (
              <Link key={t.slug} href={`/treatments/${t.slug}`} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:border-brand-200 hover:shadow-[0_30px_60px_-30px_rgba(11,27,51,0.3)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
                  <Image src={t.image} alt={t.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{t.name}</h3>
                  <p className="mt-2 flex-1">{t.tagline}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-600">
                    Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES + REAL PHOTO */}
      <section className="pb-4">
        <div className="panel bg-ink text-white">
          <div className="container-x grid gap-14 py-20 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-5">
              <SectionHeading light eyebrow="Our services" title="Complete medical travel support" arabic="خدماتنا" />
              <Link href="/services" className="btn-white mt-8">
                View all services <ArrowRight className="size-4" />
              </Link>
              <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-3xl">
                <Image src="/images/gallery/g29.jpg" alt="Patients from Oman with their SHT Health Care coordinator in Bangalore" fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink backdrop-blur">Real patients · Bangalore</span>
              </div>
            </div>
            <div className="grid content-center gap-4 sm:grid-cols-2 lg:col-span-7">
              {services.map((s) => (
                <div key={s.title} className="rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10 transition hover:bg-white/[0.09]">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-500 text-white">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-white/65">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="section-y overflow-x-clip">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <div className="absolute -inset-3 -z-10 rotate-[-3deg] rounded-[2.5rem] bg-leaf-100" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src="/images/samiulla.jpg" alt="Samiulla, Co-Founder and Patient Advocate" fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover object-top" />
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <Kicker>Why choose SHT Health Care Services?</Kicker>
            <h2 className="h-section mt-5">
              Led by people who <span className="text-brand-600">stay with you</span> every step.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              <strong className="text-ink">Samiulla</strong>, our Co-Founder &amp; Patient Advocate, is dedicated to medical coordination
              for international patients from the GCC and beyond. He works personally with patients and their families so every step
              is handled with care.
            </p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {whyUs.map((w) => (
                <li key={w} className="flex items-start gap-2.5 rounded-2xl bg-paper-2 px-5 py-4 font-semibold text-ink">
                  <BadgeCheck className="mt-0.5 size-5 shrink-0 text-leaf-600" /> {w}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <MoreLink href="/about">About our team</MoreLink>
            </div>
          </div>
        </div>
      </section>

      {/* PATIENT STORIES */}
      <section className="section-y bg-paper-2">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Patient stories" title="Hear it from our patients" arabic="شاهد قصص نجاح مرضانا" />
            <MoreLink href="/testimonials">Watch all {totalVideos} videos</MoreLink>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.success.videos.slice(0, 3).map((v) => (
              <VideoCard key={v.id} id={v.id} title={v.title} tag="Success story" />
            ))}
          </div>
        </div>
        <div className="mt-16 overflow-hidden" aria-label="Photos of patients with our team">
          <div className="flex w-max animate-marquee gap-4 [animation-duration:60s]">
            {[...marqueePhotos, ...marqueePhotos].map((g, i) => (
              <div key={`${g}-${i}`} className="relative h-56 w-48 shrink-0 overflow-hidden rounded-3xl sm:h-64 sm:w-56">
                <Image src={`/images/gallery/${g}.jpg`} alt={i < marqueePhotos.length ? "SHT Health Care team with a patient" : ""} fill sizes="224px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <p className="container-x mt-6 text-center text-sm">
          <Link href="/gallery" className="link-u">
            Open the full photo gallery <ArrowRight className="size-4" />
          </Link>
        </p>
      </section>

      {/* ENQUIRY */}
      <section id="enquiry" className="scroll-mt-24 py-4">
        <div className="panel relative isolate overflow-hidden bg-brand-700">
          <div className="pointer-events-none absolute -top-32 -left-32 -z-10 size-[30rem] rounded-full border-[64px] border-white/5" aria-hidden="true" />
          <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
            <div className="text-white lg:col-span-5">
              <SectionHeading light eyebrow="Free consultation" title="Get your treatment plan & estimate" arabic="احصل على استشارة مجانية" />
              <div className="mt-8 text-white/85">
                <CheckList
                  items={["A coordinator reviews your message and reports", "Your case goes to a suitable specialist", "You receive a plan and written estimate — no obligation"]}
                  color="leaf"
                />
              </div>
              <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a href={site.phoneHref} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-white text-brand-700">
                    <Phone className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-white/60">Call us</span>
                    <span className="font-bold">{site.phone}</span>
                  </span>
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-whatsapp text-white">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-white/60">WhatsApp</span>
                    <span className="font-bold">{site.whatsapp}</span>
                  </span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] bg-white p-6 shadow-2xl sm:p-10">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">Tell us what you need</h3>
                <p className="mt-1 mb-6 text-[15px]">We usually reply within a few hours.</p>
                <EnquiryForm specialties={specialties.map((s) => s.name)} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + COUNTRIES */}
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions patients often ask" arabic="الأسئلة الشائعة" />
            <p className="mt-6">Can&apos;t find your answer? Our coordinators reply around the clock.</p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6">
              <WhatsAppIcon className="size-5" /> Ask on WhatsApp
            </a>
            <div className="mt-12">
              <p className="text-sm font-semibold text-ink">Countries we welcome</p>
              <p className="mt-2 text-[15px]">Our team understands the importance of language, comfort and personalized assistance for international patients.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {welcomeCountries.map((r) => (
                  <Link key={r.slug} href={`/patients/${r.slug}`} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700">
                    {r.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FAQList items={faqs} />
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
