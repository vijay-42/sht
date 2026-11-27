"use client";

import { useState } from "react";
import VideoCard from "./VideoCard";
import type { Video } from "@/lib/content";

type Groups = Record<string, { label: string; videos: Video[] }>;

export default function TestimonialTabs({ groups }: { groups: Groups }) {
  const keys = Object.keys(groups);
  const [active, setActive] = useState(keys[0]);
  return (
    <div>
      <div role="tablist" aria-label="Video categories" className="flex flex-wrap gap-x-8 gap-y-2 border-b border-ink/15">
        {keys.map((k) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={active === k}
            onClick={() => setActive(k)}
            className={`-mb-px border-b-2 pb-4 font-serif text-xl transition sm:text-2xl ${
              active === k ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {groups[k].label} <span className="ml-1 font-sans text-sm opacity-60">({groups[k].videos.length})</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {groups[active].videos.map((v) => (
          <VideoCard key={v.id} id={v.id} title={v.title} tag={groups[active].label} />
        ))}
      </div>
    </div>
  );
}
