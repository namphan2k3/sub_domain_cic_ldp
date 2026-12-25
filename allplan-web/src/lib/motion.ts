"use client";

import type { CSSProperties } from "react";

declare global {
  interface Window {
    __cicFx?: boolean;
  }
}

export function startScrollReveal(): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }
  window.__cicFx = true;

  const root = document.documentElement;
  const isPreview = new URLSearchParams(window.location.search).get("preview") === "1";
  if (isPreview) {
    root.classList.remove("fx-on");
    document.querySelectorAll("[data-reveal]").forEach((el) => el.setAttribute("data-shown", ""));
    return () => {};
  }
  if (!root.classList.contains("fx-on")) return () => {};
  if (!("IntersectionObserver" in window)) {
    root.classList.remove("fx-on");
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-shown", "");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
  );

  const scan = () => {
    document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => io.observe(el));
  };
  scan();

  let queued = false;
  const mo = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      scan();
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });

  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

export const revealDelay = (ms: number): CSSProperties =>
  ({ "--reveal-delay": `${Math.round(ms)}ms` }) as CSSProperties;
