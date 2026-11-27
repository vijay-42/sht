import { PageHero } from "./ui";

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ label: title }]} />
      <section className="section-y">
        <div className="container-x max-w-3xl">
          <div className="prose-sht">{children}</div>
          <p className="mt-10 text-sm text-muted">Last updated: November 2026</p>
        </div>
      </section>
    </>
  );
}
