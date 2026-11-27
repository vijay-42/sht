import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { CTABanner, PageHero } from "@/components/ui";
import { formatDate, posts } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, openGraph: { type: "article", images: [p.image] } };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const more = posts.filter((x) => x.slug !== p.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    datePublished: p.date,
    image: `${site.url}${p.image}`,
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/images/logo.png` } },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero title={p.title} crumbs={[{ label: "Blog", href: "/blog" }, { label: "Article" }]} image={p.image} />
      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <p className="text-sm text-muted">
              <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readTime} · SHT Healthcare Team
            </p>
            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[10px]">
              <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            </div>
            <div className="prose-sht mt-10" dangerouslySetInnerHTML={{ __html: p.body }} />
            <Link href="/blog" className="btn-outline mt-10">
              <ArrowLeft className="size-4" /> Back to blog
            </Link>
          </article>
          <aside className="lg:col-span-4">
            <div className="sticky top-24 grid gap-6">
              <div className="rounded-[10px] bg-navy-900 p-7 text-white">
                <h2 className="text-2xl text-white">Have a question?</h2>
                <p className="mt-2 text-white/75">Our coordinators can answer on WhatsApp, 24/7.</p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-5 w-full">
                  <WhatsAppIcon className="size-5" /> Chat on WhatsApp
                </a>
              </div>
              <div className="card p-6">
                <h2 className="text-xl">More articles</h2>
                <ul className="mt-4 grid gap-4">
                  {more.map((m) => (
                    <li key={m.slug}>
                      <Link href={`/blog/${m.slug}`} className="group flex gap-3">
                        <span className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                          <Image src={m.image} alt="" fill sizes="64px" className="object-cover" />
                        </span>
                        <span className="text-sm leading-snug font-semibold text-navy-900 group-hover:text-brand-600">{m.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
