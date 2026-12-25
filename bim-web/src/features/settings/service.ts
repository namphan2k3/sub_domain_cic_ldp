import "server-only";
import { getSettingsRepo } from "@/lib/repo-factory";
import { pickLocalized } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import type { SiteSettings } from "./schema";

export async function getSiteSettings(): Promise<SiteSettings> {
  return getSettingsRepo().getSettings();
}

export async function getLocalizedSiteMeta(locale: Locale) {
  const s = await getSiteSettings();
  return {
    siteName: s.siteName,
    productName: pickLocalized(locale, s.productName, s.productNameEn),
    companyName: pickLocalized(locale, s.companyName, s.companyNameEn),
    slogan: pickLocalized(locale, s.slogan, s.sloganEn),
    seoTitle: pickLocalized(locale, s.seoTitle, s.seoTitleEn),
    seoDescription: pickLocalized(locale, s.seoDescription, s.seoDescriptionEn),
    contact: {
      ...s.contact,
      addressLocalized: pickLocalized(locale, s.contact.address, s.contact.addressEn),
      hcmBranch: {
        ...s.contact.hcmBranch,
        nameLocalized: pickLocalized(locale, s.contact.hcmBranch.name, s.contact.hcmBranch.nameEn),
        addressLocalized: pickLocalized(locale, s.contact.hcmBranch.address, s.contact.hcmBranch.addressEn),
      },
    },
  };
}
