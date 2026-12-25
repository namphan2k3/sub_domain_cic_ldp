"use client";

import React from "react";
import { ArrowUp, Facebook, ShieldCheck, Youtube } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/lib/types";

interface CicFooterProps {
  locale: Locale;
}

const COPY = {
  vi: {
    privacy:
      "Chúng tôi cam kết bảo mật thông tin người dùng theo quy định pháp luật. Mọi thông tin chỉ được sử dụng cho mục đích tư vấn.",
    copyright: "© Bản quyền thuộc Công ty Cổ phần Công nghệ và Tư vấn CIC",
    backToTop: "Lên đầu trang",
  },
  en: {
    privacy:
      "We strictly protect user data under applicable laws. Submitted details are used exclusively for consultation.",
    copyright: "© CIC Technology and Consultancy JSC. All rights reserved.",
    backToTop: "Back to top",
  },
} as const;

export function CicFooter({ locale }: CicFooterProps) {
  const c = COPY[locale];

  return (
    <footer className="bg-white text-ink-primary">
      <div className="mx-auto max-w-5xl space-y-3 px-4 py-6 sm:px-6">
        <p className="flex items-start justify-center gap-2 text-center text-caption-min text-ink-muted">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
          <span>{c.privacy}</span>
        </p>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-line-warm pt-4 sm:flex-row">
          <p className="text-caption-min font-bold text-brand-navy">{c.copyright}</p>

          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="cic-social !h-8 !w-8"
            >
              <Facebook className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="cic-social !h-8 !w-8"
            >
              <Youtube className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="fx-btn ml-1 inline-flex items-center gap-1 rounded-full border border-brand-primary-border bg-white px-3 py-1 text-caption-min font-bold text-brand-accent-dark hover:bg-brand-primary-soft"
            >
              <ArrowUp className="h-3 w-3" />
              {c.backToTop}
            </button>
          </div>
        </div>
      </div>

      <div data-reveal="band" className="cic-band" aria-hidden="true">
        <span className="cic-band-line cic-band-line--low" />
        <svg className="cic-band-kink" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="0" y1="100" x2="100" y2="0" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="cic-band-line cic-band-line--high" />
        <span className="cic-band-bar" />
        <span className="cic-band-block">
          <span className="cic-band-block-inner">
            <span className="cic-band-site">www.cic.com.vn</span>
            <span className="cic-band-slogan">{siteConfig.sloganEn}</span>
          </span>
        </span>
      </div>
    </footer>
  );
}
