import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Globe, Mail, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getUiText } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { ScrollRevealInit } from "./scroll-reveal-init";

export interface PhaseOneMeta {
  siteName: string;
  productName: string;
  companyName: string;
  slogan: string;
  seoDescription: string;
  contact: {
    hotline: string;
    hotlineHref: string;
    hotlineSouth: string;
    hotlineSouthHref: string;
    consultantName: string;
    email: string;
    addressLocalized: string;
    hcmBranch: {
      nameLocalized: string;
      addressLocalized: string;
      email: string;
    };
  };
}

interface PhaseOneShellProps {
  locale: Locale;
  meta: PhaseOneMeta;
}

const SWATCHES = [
  { label: "brand-primary", cls: "bg-brand-primary" },
  { label: "brand-accent", cls: "bg-brand-accent" },
  { label: "brand-amber", cls: "bg-brand-amber" },
  { label: "brand-gold", cls: "bg-brand-gold" },
  { label: "brand-navy", cls: "bg-brand-navy" },
];

export function PhaseOneShell({ locale, meta }: PhaseOneShellProps) {
  const t = getUiText(locale);
  const altHref = locale === "vi" ? "/en" : "/";

  return (
    <div className="min-h-screen flex flex-col bg-surface-soft text-ink-heading">
      <ScrollRevealInit />

      <header className="sticky top-0 z-40 border-b border-line bg-white/95 shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href={locale === "vi" ? "/" : "/en"} className="flex items-center gap-3">
            <Image
              src={siteConfig.logos.webp}
              alt={meta.companyName}
              width={76}
              height={45}
              priority
              className="h-10 w-auto object-contain"
            />
            <span className="text-body-sub font-bold text-brand-navy">{meta.siteName}</span>
          </Link>

          <Link
            href={altHref}
            className="btn-sm border border-brand-primary-border bg-brand-primary-soft text-brand-accent-dark hover:bg-brand-primary hover:text-white"
          >
            <Globe className="mr-1.5 h-4 w-4" />
            {locale === "vi" ? "EN" : "VI"}
          </Link>
        </div>
      </header>

      <main id="main-content" className="flex-1 overflow-x-clip">
        <section className="relative overflow-hidden bg-surface-warm py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="fx-hero-in mx-auto max-w-3xl rounded-3xl border border-line-warm bg-white/90 p-7 text-center shadow-card sm:p-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary-border bg-brand-primary-soft px-3.5 py-1 text-caption-pill font-bold text-brand-accent-dark">
                <Sparkles className="h-3.5 w-3.5" />
                {t.phaseBadge}
              </span>

              <h1 className="mt-5 text-display-hero font-extrabold text-brand-navy">
                {meta.productName}
              </h1>

              <p className="mt-4 text-body-lead text-ink-body">{meta.seoDescription}</p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#contact-directory"
                  className="btn-lg cic-gradient-btn fx-btn fx-shine text-white"
                >
                  {t.previewCta}
                </a>
                <Link
                  href={altHref}
                  className="btn-md fx-btn border border-line-input bg-white text-ink-primary hover:border-brand-primary-border hover:bg-brand-primary-light hover:text-brand-accent-dark"
                >
                  {t.previewSecondary}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2">
            <div
              data-reveal=""
              className="fx-lift rounded-2xl border border-line bg-white p-6 shadow-sm"
            >
              <h2 className="text-heading-card font-bold text-brand-navy">{t.paletteHeading}</h2>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {SWATCHES.map((swatch) => (
                  <div key={swatch.label} className="space-y-1.5 text-center">
                    <div className={`h-12 w-full rounded-xl ${swatch.cls} shadow-sm`} />
                    <p className="text-caption-min font-bold text-ink-muted">{swatch.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="contact-directory"
              data-reveal=""
              className="fx-lift rounded-2xl border border-line bg-white p-6 shadow-sm"
            >
              <h2 className="text-heading-card font-bold text-brand-navy">{t.contactHeading}</h2>
              <ul className="mt-4 space-y-2.5 text-body-sub text-ink-body">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  <span>
                    <strong className="text-brand-navy">{t.hqLabel}:</strong>{" "}
                    {meta.contact.addressLocalized}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" />
                  <span>
                    <strong className="text-brand-navy">{t.hcmLabel}:</strong>{" "}
                    {meta.contact.hcmBranch.addressLocalized}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  <span>
                    {t.hotlineNorth}:{" "}
                    <a
                      href={meta.contact.hotlineHref}
                      className="cic-footer-link font-bold text-brand-navy"
                    >
                      {meta.contact.hotline}
                    </a>{" "}
                    | {t.hotlineSouth}:{" "}
                    <a
                      href={meta.contact.hotlineSouthHref}
                      className="cic-footer-link font-bold text-brand-navy"
                    >
                      {meta.contact.hotlineSouth}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  <span>
                    {meta.contact.consultantName} —{" "}
                    <a
                      href={`mailto:${meta.contact.email}`}
                      className="cic-footer-link font-bold text-brand-accent-dark"
                    >
                      {meta.contact.email}
                    </a>
                  </span>
                </li>
                <li className="flex items-center gap-2 pt-1 text-caption-pill font-bold text-brand-accent-dark">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{siteConfig.shortName}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden bg-white text-ink-primary">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-t border-line-warm px-4 py-5 text-caption-min text-ink-muted sm:px-6">
          <p className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-brand-accent" />
            <span>{meta.companyName}</span>
          </p>
          <p className="font-bold text-brand-navy">{siteConfig.shortName}</p>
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
    </div>
  );
}
