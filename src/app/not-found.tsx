import Link from "next/link";
import { whatsappLink } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="section-y">
      <div className="container-x max-w-xl text-center">
        <p className="text-7xl font-extrabold text-brand-500">404</p>
        <h1 className="mt-4 text-5xl">Page not found</h1>
        <p className="mt-3 text-muted">The page you are looking for may have moved. Let us help you find what you need.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">Go to homepage</Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline">Ask on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
