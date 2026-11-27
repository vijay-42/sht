import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import VideoCard from "@/components/VideoCard";
import { WhatsAppIcon } from "@/components/icons";
import { CTABanner, FAQList, Kicker, SectionHeading } from "@/components/ui";
import {
  faqs,
  regions,
  services,
  specialties,
  steps,
  testimonials,
  treatments,
  whyUs,
} from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

const totalVideos =
  testimonials.success.videos.length +
  testimonials.hospital.videos.length +
  testimonials.treatments.videos.length;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="overflow-hidden">
        <div className="container-x grid gap-14 pt-12 pb-20 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-28">
          <div className="animate-fade-up lg:col-span-7 lg:pt-6">
            <Kicker>
              Medical travel from the GCC &amp; Africa to Bengaluru
            </Kicker>
            <h1 className="display mt-8">
              Treatment in India,
              <br className="hidden sm:block" />{" "}
              <em className="text-brand-600">looked after</em> from start to
              finish.
            </h1>
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic mt-6 text-left text-xl text-muted"
            >
              رعاية طبية عالمية في الهند — نحن معك في كل خطوة
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed">
              We find the right hospital and specialist for your condition, then
              handle the visa, airport pickup, hotel and interpreter — so you
              and your family can focus on getting better.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <a href="#enquiry" className="btn-primary px-6 py-4 text-base">
                Get a free estimate <ArrowRight className="size-4" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="link-u text-base"
              >
                <WhatsAppIcon className="size-5 text-[#1a9e4b]" /> WhatsApp a
                coordinator
              </a>
            </div>

            <dl className="mt-16 grid max-w-xl grid-cols-3 divide-x divide-line border-y border-line">
              {[
                ["24/7", "On-ground support"],
                ["9", "Medical specialties"],
                ["Free", "Opinion & estimate"],
              ].map(([v, l]) => (
                <div key={l} className="px-4 py-5 first:pl-0">
                  <dt className="text-[13px] text-muted">{l}</dt>
                  <dd className="mt-1 font-serif text-3xl text-ink sm:text-4xl">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative lg:col-span-5">
            <figure>
              <div className="relative">
                <div className="relative ml-auto aspect-[4/5] w-[88%] overflow-hidden rounded-[10px]">
                  <Image
                    src="/images/gallery/g31.jpg"
                    alt="A patient being discharged, with flowers, alongside the SHT Healthcare team"
                    fill
                    priority
                    sizes="(min-width: 1024px) 36vw, 88vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-10 left-0 aspect-square w-[42%] overflow-hidden rounded-[10px] border-[6px] border-paper">
                  <Image
                    src="/images/gallery/g28.jpg"
                    alt="SHT Healthcare welcoming patients at the airport"
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-4 ml-[46%] text-[13px] leading-snug text-muted">
                Real patients with our team in Bengaluru — at discharge, and on
                arrival at the airport.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* WHAT WE HANDLE — plain strip */}
      <section className="border-y border-line bg-white">
        <div className="container-x grid grid-cols-2 lg:grid-cols-5">
          {[
            "Hospital & specialist",
            "Medical visa letter",
            "Airport & hotel",
            "Arabic interpreter",
            "Follow-up at home",
          ].map((t, i) => (
            <div
              key={t}
              className="border-line py-6 pr-4 max-lg:[&:nth-child(n+3)]:border-t lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <span className="font-serif text-sm text-muted italic">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-1 font-medium text-ink">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SPECIALTIES — index list */}
      <section className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="01"
                eyebrow="Specialties"
                title="Care across nine specialties"
                arabic="التخصصات الطبية"
                text="We work with established multi-specialty hospitals in Bengaluru. Tell us your condition and we shortlist the right doctors for you."
              />
              <Link href="/specialties" className="link-u mt-8">
                All specialties <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <ol className="border-t border-ink/15 lg:col-span-8">
            {specialties.map((s, i) => (
              <li key={s.slug} className="border-b border-ink/15">
                <Link
                  href={`/specialties/${s.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[3rem_1fr_5.5rem_auto] sm:gap-6 sm:py-6"
                >
                  <span className="font-serif text-sm text-muted italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-serif text-2xl text-ink transition-colors group-hover:text-brand-600 sm:text-[1.75rem]">
                      {s.name}
                    </span>
                    <span className="mt-1 block text-[15px] text-muted">
                      {s.short}
                    </span>
                  </span>
                  <span className="relative hidden aspect-[4/3] w-[5.5rem] overflow-hidden rounded-[6px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  </span>
                  <ArrowUpRight className="size-5 text-ink/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ADVANCED TREATMENTS — asymmetric */}
      <section className="section-y border-t border-line bg-paper-2">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                index="02"
                eyebrow="Advanced, non-invasive options"
                title="Worth exploring before surgery"
                arabic="تقنيات علاجية متقدمة"
              />
            </div>
            <p className="max-w-md text-[1.0625rem] leading-relaxed lg:col-span-5 lg:justify-self-end">
              Specialised technologies that may help some patients avoid or
              delay an operation. A doctor always reviews your reports first.
            </p>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-8">
            {treatments.map((t, i) => (
              <Link
                key={t.slug}
                href={`/treatments/${t.slug}`}
                className={`group ${i === 0 ? "lg:col-span-6 lg:row-span-2" : "lg:col-span-6 lg:grid lg:grid-cols-2 lg:gap-6"}`}
              >
                <div
                  className={`relative overflow-hidden rounded-[10px] bg-white ${i === 0 ? "aspect-[4/3] lg:aspect-[5/4]" : "aspect-[4/3]"}`}
                >
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div
                  className={
                    i === 0
                      ? "mt-6"
                      : "mt-5 lg:mt-0 lg:flex lg:flex-col lg:justify-center"
                  }
                >
                  <span className="font-serif text-sm text-muted italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className={`mt-1 font-serif font-normal ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}
                  >
                    {t.name}
                  </h3>
                  <p className="mt-2 max-w-md">{t.tagline}</p>
                  <span className="link-u mt-4 text-sm">
                    Read more{" "}
                    <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-y bg-ink text-white">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                light
                index="03"
                eyebrow="How it works"
                title="Five steps, one coordinator throughout"
                arabic="رحلتك العلاجية في ٥ خطوات"
              />
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-1.5 font-semibold text-white underline decoration-white/30 underline-offset-[6px] hover:decoration-white"
              >
                The full process <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <ol className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[4.5rem_1fr] border-t border-white/20 pt-6 sm:block">
                <span className="font-serif text-4xl text-brand-300 sm:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white sm:mt-6">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/60">
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="04"
              eyebrow="What we take care of"
              title="Everything except the treatment itself"
              arabic="خدماتنا الأساسية"
            />
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[10px]">
              <Image
                src="/images/gallery/g29.jpg"
                alt="Patients from Oman with the SHT Healthcare coordinator at a hospital in Bengaluru"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <dl className="grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:pt-24">
            {services.map((s, i) => (
              <div key={s.title} className="border-t border-ink/15 py-7">
                <dt className="flex items-baseline gap-3">
                  <span className="font-serif text-sm text-muted italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg font-semibold text-ink">
                    {s.title}
                  </span>
                </dt>
                <dd className="mt-2 pl-8 leading-relaxed">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="section-y border-t border-line bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[10px]">
              <Image
                src="/images/samiulla.jpg"
                alt="Samiulla, Co-Founder and Patient Advocate"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between text-sm">
              <span>
                <span className="font-semibold text-ink">Samiulla</span> —
                Co-Founder &amp; Patient Advocate
              </span>
              <span lang="ar" dir="rtl" className="font-arabic text-muted">
                سميع الله
              </span>
            </figcaption>
          </figure>
          <div className="lg:col-span-7 lg:pt-10">
            <Kicker index="05">Why families choose us</Kicker>
            <h2 className="mt-6 font-serif text-4xl leading-[1.1] sm:text-[3.25rem]">
              We stay with you from the first message{" "}
              <em className="text-brand-600">to the flight home.</em>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed">
              Samiulla is dedicated to medical coordination for international
              patients from the GCC and beyond. He works personally with
              patients and their families so every step is handled with care.
            </p>
            <div className="mt-12 grid gap-x-10 sm:grid-cols-2">
              {whyUs.map((w) => (
                <div key={w.title} className="border-t border-ink/15 py-6">
                  <h3 className="font-semibold">{w.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed">{w.text}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="link-u mt-6">
              About our team <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* PATIENT STORIES */}
      <section className="section-y border-t border-line">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              index="06"
              eyebrow="Patient stories"
              title="In their own words"
              arabic="شاهد قصص نجاح مرضانا"
            />
            <Link href="/testimonials" className="link-u shrink-0">
              Watch all {totalVideos} videos <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.success.videos.slice(0, 3).map((v) => (
              <VideoCard
                key={v.id}
                id={v.id}
                title={v.title}
                tag="Success story"
              />
            ))}
          </div>

          {/* real photo strip */}
          <div className="mt-20 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {["g11", "g13", "g15", "g24", "g30", "g34"].map((g) => (
              <div
                key={g}
                className="relative aspect-square overflow-hidden rounded-[6px]"
              >
                <Image
                  src={`/images/gallery/${g}.jpg`}
                  alt="SHT Healthcare with a patient"
                  fill
                  sizes="(min-width: 640px) 16vw, 33vw"
                  className="object-cover grayscale-[35%] transition duration-500 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-muted">
            From our patient gallery.{" "}
            <Link
              href="/gallery"
              className="text-ink underline underline-offset-4"
            >
              See all photos
            </Link>
          </p>
        </div>
      </section>

      {/* ENQUIRY */}
      <section
        id="enquiry"
        className="section-y scroll-mt-20 border-t border-line bg-paper-2"
      >
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow="Free consultation"
              title="Tell us what you need. We'll reply with a plan."
              arabic="احصل على استشارة مجانية"
            />
            <ol className="mt-10 space-y-5">
              {[
                ["We review", "A coordinator reads your message and reports."],
                [
                  "We consult",
                  "Your case goes to a suitable specialist for an opinion.",
                ],
                [
                  "You decide",
                  "You receive a treatment plan and written estimate — no obligation.",
                ],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink/25 font-serif text-sm text-ink">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{t}</p>
                    <p className="text-[15px]">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 border-t border-ink/15 pt-6 text-[15px]">
              <p>Prefer to talk?</p>
              <a
                href={site.phoneHref}
                className="mt-1 block font-serif text-3xl text-ink hover:text-brand-600"
              >
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 block hover:text-ink"
              >
                {site.email}
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="card p-6 sm:p-10">
              <EnquiryForm specialties={specialties.map((s) => s.name)} />
            </div>
          </div>
        </div>
      </section>

      {/* COUNTRIES */}
      <section className="border-t border-line">
        <div className="container-x py-14">
          <p className="kicker">Patients we support</p>
          <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-6">
            {regions.map((r) => (
              <li key={r.slug}>
                <Link href={`/patients/${r.slug}`} className="group block">
                  <span className="font-serif text-2xl text-ink group-hover:text-brand-600 sm:text-3xl">
                    {r.name}
                  </span>
                  <span
                    lang="ar"
                    dir="rtl"
                    className="font-arabic block text-left text-sm text-muted"
                  >
                    {r.arabic}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y border-t border-line">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              index="08"
              eyebrow="Questions"
              title="Before you travel"
              arabic="الأسئلة الشائعة"
            />
            <p className="mt-6">
              Something else on your mind? Our coordinators answer around the
              clock.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="link-u mt-6"
            >
              Ask on WhatsApp <ArrowRight className="size-4" />
            </a>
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
