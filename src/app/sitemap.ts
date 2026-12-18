import type { MetadataRoute } from "next";
import { posts, regions, specialties, treatments } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/specialties", "/treatments", "/how-it-works", "/testimonials", "/gallery", "/blog", "/contact", "/qr", "/privacy", "/terms", "/disclaimer"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...specialties.map((s) => ({ url: `${site.url}/specialties/${s.slug}`, priority: 0.8 })),
    ...treatments.map((t) => ({ url: `${site.url}/treatments/${t.slug}`, priority: 0.8 })),
    ...regions.map((r) => ({ url: `${site.url}/patients/${r.slug}`, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
