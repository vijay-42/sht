import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTABanner, PageHero } from "@/components/ui";
import { formatDate, posts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog & Patient Guides",
  description: "Guides and articles to help international patients plan medical treatment in India.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero title="Blog & Patient Guides" arabic="المدونة وأدلة المرضى" text="Practical advice for planning your treatment journey to India." crumbs={[{ label: "Blog" }]} />
      <section className="section-y">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card group flex flex-col overflow-hidden transition">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-muted">
                  <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readTime}
                </p>
                <h2 className="mt-2 text-2xl leading-snug group-hover:text-brand-600">{p.title}</h2>
                <p className="mt-2 flex-1 text-sm text-muted">{p.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Read article <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
