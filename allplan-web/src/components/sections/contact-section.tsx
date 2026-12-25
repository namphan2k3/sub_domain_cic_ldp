import Image from "next/image";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { AllplanLocaleData } from "@/features/landing/schema";
import type { PhaseOneMeta } from "@/components/shared/phase-one-shell";
import type { Locale } from "@/lib/types";
import { LeadForm } from "@/components/shared/lead-form";

interface ContactSectionProps {
  locale: Locale;
  data: AllplanLocaleData["contact"];
  meta: PhaseOneMeta;
}

export function ContactSection({ locale, data, meta }: ContactSectionProps) {
  const labels =
    locale === "vi"
      ? { address: "Địa chỉ:", branch: "CN TP.HCM:", hotline: "Hotline:", email: "Email:", website: "Website:" }
      : { address: "Address:", branch: "HCMC Branch:", hotline: "Hotline:", email: "Email:", website: "Website:" };

  return (
    <section id="lien-he" className="relative overflow-hidden bg-white py-14 sm:py-16">
      <Image
        src="/images/contact-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-70"
      />

      <div className="relative mx-auto max-w-[1040px] px-4 sm:px-6">
        <div data-reveal="" className="rounded-3xl bg-white/90 p-6 shadow-xl backdrop-blur-sm sm:p-10">
          <div className="text-center">
            <h2 className="text-heading-section font-extrabold uppercase text-brand-navy">
              {data.title}
            </h2>
            <div aria-hidden="true" className="mx-auto mt-3 h-[2px] w-20 bg-brand-navy/60" />
            <p className="mt-5 text-title-card font-bold uppercase text-brand-navy">
              {meta.companyName}
            </p>
            <Image
              src={siteConfig.logos.webp}
              alt={meta.companyName}
              width={160}
              height={94}
              className="mx-auto mt-2 h-14 w-auto object-contain"
            />
            <p className="mt-1.5 text-body-sub font-semibold text-ink-muted">
              {data.distributorNote}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-[0.95fr_1.05fr]">
            <ul className="space-y-3 text-body-sub text-ink-body">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-heading" />
                <span>
                  <strong className="text-ink-heading">{labels.address}</strong> {meta.contact.addressLocalized}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-heading" />
                <span>
                  <strong className="text-ink-heading">{labels.branch}</strong> {meta.contact.hcmBranch.addressLocalized}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ink-heading" />
                <span>
                  <strong className="text-ink-heading">{labels.hotline}</strong>{" "}
                  <a href={meta.contact.hotlineHref} className="font-normal text-ink-body hover:underline">
                    {meta.contact.hotline}
                  </a>{" "}
                  -{" "}
                  <a href={meta.contact.hotlineSouthHref} className="font-normal text-ink-body hover:underline">
                    {meta.contact.hotlineSouth}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ink-heading" />
                <span>
                  <strong className="text-ink-heading">{labels.email}</strong>{" "}
                  <a href={`mailto:${meta.contact.email}`} className="font-normal text-ink-body hover:underline">
                    {meta.contact.email}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-ink-heading" />
                <span>
                  <strong className="text-ink-heading">{labels.website}</strong>{" "}
                  <a
                    href={siteConfig.social.parentSite}
                    target="_blank"
                    rel="noreferrer"
                    className="font-normal text-ink-body hover:underline"
                  >
                    https://www.cic.com.vn
                  </a>
                </span>
              </li>
            </ul>

            <div>
              <p className="mb-3 text-body-sub font-semibold text-brand-navy">{data.formIntro}</p>
              <LeadForm locale={locale} needType="trial" submitLabel={data.submitLabel} compact />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
