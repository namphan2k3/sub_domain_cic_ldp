import { z } from "zod";

export const branchSchema = z.object({
  name: z.string().min(1),
  nameEn: z.string().min(1),
  address: z.string().min(1),
  addressEn: z.string().min(1),
  telephone: z.string().nullable().default(null),
  email: z.string().email(),
});

export const contactSettingsSchema = z.object({
  hotline: z.string().min(1),
  hotlineHref: z.string().min(1),
  hotlineSouth: z.string().min(1),
  hotlineSouthHref: z.string().min(1),
  consultantName: z.string().min(1),
  email: z.string().email(),
  address: z.string().min(1),
  addressEn: z.string().min(1),
  hcmBranch: branchSchema,
});

export const siteSettingsSchema = z.object({
  id: z.string().default("default"),
  siteName: z.string().min(1),
  productName: z.string().min(1),
  productNameEn: z.string().min(1),
  companyName: z.string().min(1),
  companyNameEn: z.string().min(1),
  slogan: z.string().min(1),
  sloganEn: z.string().min(1),
  seoTitle: z.string().min(1),
  seoTitleEn: z.string().min(1),
  seoDescription: z.string().min(1),
  seoDescriptionEn: z.string().min(1),
  contact: contactSettingsSchema,
  leadNotificationEmail: z.string().nullable().default(null),
  updatedAt: z.string(),
});

export type SiteSettings = z.infer<typeof siteSettingsSchema>;
