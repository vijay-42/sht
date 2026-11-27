"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export default function ShareButton({ url, title, className }: { url: string; title: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // user cancelled — fall through to copy
      }
    }
    await navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button type="button" onClick={share} className={className}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
        {copied ? <Check className="size-5" /> : <Share2 className="size-5" />}
      </span>
      <span className="flex-1 text-center">{copied ? "Link copied" : "Share this card"}</span>
      <span className="size-10" aria-hidden="true" />
    </button>
  );
}
