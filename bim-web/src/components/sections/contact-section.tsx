import Image from "next/image";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { BimLocaleData } from "@/features/landing/schema";
import type { PhaseOneMeta } from "@/components/shared/phase-one-shell";
import type { Locale } from "@/lib/types";
import { LeadForm } from "@/components/shared/lead-form";

interface ContactSectionProps {
  locale: Locale;
  data: BimLocaleData["contact"];
  meta: PhaseOneMeta;
}

const CONTACT_LABELS = {
  vi: {
    address: "Địa chỉ:",
    hcm: "CN TP.HCM:",
    hotline: "Hotline:",
    email: "Email:",
    website: "Website:",
  },
  en: {
    address: "Address:",
    hcm: "HCMC Branch:",
    hotline: "Hotline:",
    email: "Email:",
    website: "Website:",
  },
} as const;

export function ContactSection({ locale, data, meta }: ContactSectionProps) {
  const labels = CONTACT_LABELS[locale];

  return (
    <section id="lien-he" className="relative overflow-hidden bg-white py-14 sm:py-16">
      <Image
        src="/images/contact-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-70"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div data-reveal="" className="rounded-3xl bg-white/80 p-6 shadow-2xl backdrop-blur-sm sm:p-10">
          <div className="text-center">
            <h2 className="text-heading-section font-extrabold uppercase text-brand-navy">
              {data.title}
            </h2>
            <div aria-hidden="true" className="mx-auto mt-2.5 h-0.5 w-16 bg-brand-navy" />
          </div>

          <div className="mt-7 grid grid-cols-1 items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-10">
            <div className="space-y-4 text-center">
              <p className="text-title-card font-bold uppercase text-brand-navy">
                {meta.companyName}
              </p>
              <Image
                src={siteConfig.logos.webp}
                alt={meta.companyName}
                width={200}
                height={118}
                className="mx-auto h-20 w-auto object-contain sm:h-24"
              />
            </div>

            <div className="space-y-4">
              <ul className="space-y-1.5 text-caption-min text-ink-body sm:text-body-sub">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  <span>
                    <strong className="text-brand-navy">{labels.address}</strong>{" "}
                    {meta.contact.addressLocalized}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" />
                  <span>
                    <strong className="text-brand-navy">{labels.hcm}</strong>{" "}
                    {meta.contact.hcmBranch.addressLocalized}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                  <span>
                    <strong className="text-brand-navy">{labels.hotline}</strong>{" "}
                    <a href={meta.contact.hotlineHref} className="cic-footer-link font-normal text-ink-body">
                      {meta.contact.hotline}
                    </a>
                    {" - "}
                    <a href={meta.contact.hotlineSouthHref} className="cic-footer-link font-normal text-ink-body">
                      {meta.contact.hotlineSouth}
                    </a>
                  </span>
                </li>
                <li className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-brand-accent" />
                    <span>
                      <strong className="text-brand-navy">{labels.email}</strong>{" "}
                      <a href={`mailto:${meta.contact.email}`} className="cic-footer-link font-normal text-ink-body">
                        {meta.contact.email}
                      </a>
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="h-4 w-4 text-brand-accent" />
                    <span>
                      <strong className="text-brand-navy">{labels.website}</strong>{" "}
                      <a href={siteConfig.social.parentSite} target="_blank" rel="noreferrer" className="cic-footer-link font-normal text-ink-body">
                        www.cic.com.vn
                      </a>
                    </span>
                  </span>
                </li>
              </ul>

              <p className="text-body-sub font-semibold text-brand-navy">{data.formIntro}</p>
              <LeadForm locale={locale} needType="consultation" submitLabel={data.submitLabel} compact />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
