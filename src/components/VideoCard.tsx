"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

/** Shows the YouTube thumbnail and only loads the player when clicked (fast pages). */
export default function VideoCard({ id, title, tag = "SHT Healthcare" }: { id: string; title: string; tag?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-video overflow-hidden rounded-[10px] bg-ink">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 size-full" aria-label={`Play video: ${title}`}>
            <Image
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-ink/20 transition group-hover:bg-ink/35" />
            <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-paper py-2 pr-4 pl-3 text-[13px] font-semibold text-ink transition group-hover:bg-white">
              <Play className="size-3.5 fill-current" /> Watch
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <span className="text-[13px] text-muted">{tag}</span>
        <h3 className="mt-1 font-serif text-xl leading-snug font-normal">{title}</h3>
      </div>
    </article>
  );
}
