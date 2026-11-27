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
      <div role="tablist" aria-label="Video categories" className="mx-auto flex w-fit flex-wrap justify-center gap-1 rounded-full bg-paper-2 p-1.5">
        {keys.map((k) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={active === k}
            onClick={() => setActive(k)}
            className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition ${active === k ? "bg-brand-600 text-white" : "text-ink/70 hover:text-brand-600"}`}
          >
            {groups[k].label} <span className="ml-1 text-xs opacity-70">({groups[k].videos.length})</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {groups[active].videos.map((v) => (
          <VideoCard key={v.id} id={v.id} title={v.title} tag={groups[active].label} />
        ))}
      </div>
    </div>
  );
}
