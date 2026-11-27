import { Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** Floating WhatsApp button (desktop) + sticky Call/WhatsApp bar (mobile). */
export default function FloatingContact() {
  return (
    <>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-8px_rgba(5,52,26,0.5)] transition hover:-translate-y-0.5 md:flex"
      >
        <WhatsAppIcon className="size-7" />
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-paper md:hidden">
        <a href={site.phoneHref} className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-ink">
          <Phone className="size-4" /> Call
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-whatsapp py-3.5 text-sm font-semibold text-[#063d1d]"
        >
          <WhatsAppIcon className="size-5" /> WhatsApp
        </a>
      </div>
    </>
  );
}
