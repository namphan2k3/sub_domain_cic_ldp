"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface YoutubePlayerCardProps {
  videoId: string;
  thumbnailSrc: string;
  title: string;
  className?: string;
}

export function YoutubePlayerCard({
  videoId,
  thumbnailSrc,
  title,
  className = "",
}: YoutubePlayerCardProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-surface-editorial ${className || "aspect-video w-full rounded-md shadow-md"}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group relative block h-full w-full"
        >
          <Image
            src={thumbnailSrc}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-brand-navy/20 transition-colors group-hover:bg-brand-navy/10" />
          <span className="allplan-play-btn fx-pulse absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
            <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
          </span>
        </button>
      )}
    </div>
  );
}
