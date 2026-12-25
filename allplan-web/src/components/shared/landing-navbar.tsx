"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface LandingNavbarProps {
  items: NavItem[];
  logoSrc?: string;
  logoAlt?: string;
}

function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = barRef.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-brand-navy/80"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

function useActiveSection(hrefs: string[]): string {
  const [active, setActive] = useState("");
  const key = hrefs.join("|");

  useEffect(() => {
    const ids = hrefs.filter((h) => h.startsWith("#")).map((h) => h.slice(1));
    if (!ids.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = `#${id}`;
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}

export function LandingNavbar({
  items,
  logoSrc = siteConfig.logos.webp,
  logoAlt = siteConfig.companyName,
}: LandingNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeHref = useActiveSection(items.map((item) => item.href));

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-line bg-white shadow-sm sm:h-[68px]">
      <div className="mx-auto flex h-full max-w-[1260px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src={logoSrc}
            alt={logoAlt}
            width={168}
            height={50}
            priority
            className="h-10 w-auto object-contain sm:h-12"
          />
        </Link>

        <div className="flex items-center gap-4 lg:gap-8">
          <nav className="hidden items-center gap-6 md:flex lg:gap-12" aria-label="Main navigation">
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={activeHref === item.href ? "location" : undefined}
                className={`whitespace-nowrap text-body-std font-bold transition-colors hover:text-ink-body lg:text-nav-link ${
                  activeHref === item.href ? "text-brand-navy underline underline-offset-4" : "text-ink-heading"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-ink-heading md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fx-drop border-b border-line bg-white px-4 py-3 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-body-sub font-bold text-ink-heading hover:bg-surface-editorial hover:text-brand-navy"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <ScrollProgressBar />
    </header>
  );
}
