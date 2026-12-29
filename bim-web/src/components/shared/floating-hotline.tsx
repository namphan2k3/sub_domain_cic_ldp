"use client";

import React from "react";
import { PhoneCall } from "lucide-react";

interface FloatingHotlineProps {
  hotline: string;
  hotlineHref: string;
  label: string;
}

export function FloatingHotline({ hotline, hotlineHref, label }: FloatingHotlineProps) {
  return (
    <a
      href={hotlineHref}
      aria-label={`${label}: ${hotline}`}
      className="cic-gradient-btn fx-btn fx-pulse fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full px-4 py-3 text-body-sub font-bold text-white shadow-xl sm:bottom-6 sm:left-6"
    >
      <PhoneCall className="fx-ring h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">{hotline}</span>
    </a>
  );
}
