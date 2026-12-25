import Image from "next/image";
import React from "react";

type FrameKind = "laptop" | "monitor" | "imac" | "tablet";

const FRAME_CONFIG: Record<FrameKind, { src: string; w: number; h: number; screen: string }> = {
  laptop: {
    src: "/images/laptop-input.png",
    w: 1120,
    h: 650,
    screen: "left-[14.2%] top-[5.8%] w-[71.6%] h-[78.8%]",
  },
  monitor: {
    src: "/images/bim-check-frame.png",
    w: 998,
    h: 650,
    screen: "left-[15.2%] top-[6.8%] w-[69.6%] h-[79.2%]",
  },
  imac: {
    src: "/images/pc-frame.png",
    w: 847,
    h: 700,
    screen: "left-[4.2%] top-[4.8%] w-[91.6%] h-[63.5%]",
  },
  tablet: {
    src: "/images/tablet-frame.png",
    w: 1028,
    h: 600,
    screen: "left-[10.8%] top-[7.5%] w-[78.4%] h-[85.0%]",
  },
};

interface DeviceFrameProps {
  kind: FrameKind;
  frameSrc?: string;
  children: React.ReactNode;
  className?: string;
}

export function DeviceFrame({ kind, frameSrc, children, className = "" }: DeviceFrameProps) {
  const cfg = FRAME_CONFIG[kind];
  return (
    <div
      className={`relative mx-auto w-full select-none ${className}`}
      style={{ aspectRatio: `${cfg.w} / ${cfg.h}` }}
    >
      <Image
        src={frameSrc ?? cfg.src}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 540px"
        className="pointer-events-none object-contain"
        aria-hidden="true"
      />
      <div className={`absolute overflow-hidden bg-white ${cfg.screen}`}>
        {children}
      </div>
    </div>
  );
}
