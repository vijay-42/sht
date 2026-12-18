"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

/** Shows the YouTube thumbnail and only loads the player when clicked (fast pages). */
export default function VideoCard({ id, title, tag = "SHT Health Care" }: { id: string; title: string; tag?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:shadow-[0_30px_60px_-30px_rgba(11,27,51,0.3)]">
      <div className="relative aspect-video bg-ink">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 size-full overflow-hidden" aria-label={`Play video: ${title}`}>
            <Image
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-600 ring-8 ring-white/25 transition group-hover:scale-110">
              <Play className="ml-1 size-6 fill-current" />
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded-full bg-leaf-50 px-2.5 py-1 text-xs font-semibold text-leaf-600">{tag}</span>
        <h3 className="mt-3 text-[17px] leading-snug font-bold">{title}</h3>
      </div>
    </article>
  );
}
