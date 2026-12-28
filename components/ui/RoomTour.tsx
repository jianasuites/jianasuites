"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { roomTour } from "@/lib/room-tour";

// YouTube loads only after a click.
export function RoomTour() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-sm bg-charcoal shadow-xl">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${roomTour.id}?autoplay=1&rel=0`}
          title={roomTour.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${roomTour.title}`} className="group absolute inset-0 h-full w-full">
          <Image
            src="/images/king-room-lake-window-jiana-suites.webp"
            alt=""
            fill
            sizes="(min-width: 800px) 768px, calc(100vw - 32px)"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-black/30 transition group-hover:bg-black/20" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sage shadow-xl">
            <Play size={26} className="ml-1 fill-sage" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
