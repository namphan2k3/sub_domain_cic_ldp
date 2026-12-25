import { z } from "zod";

const navItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  href: z.string(),
});

const advantageSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  icon: z.string(),
});

const techBlockSchema = z.object({
  id: z.string(),
  title: z.string(),
  bullets: z.array(z.string()).default([]),
  paragraphs: z.array(z.string()).default([]),
  mediaType: z.enum(["youtube", "image"]),
  videoId: z.string().nullable().default(null),
  image: z.string(),
  imageAlt: z.string(),
});

const projectItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  image: z.string(),
});

const trainingLinkSchema = z.object({
  id: z.string(),
  title: z.string(),
  href: z.string(),
});

export const allplanLocaleSchema = z.object({
  nav: z.object({
    items: z.array(navItemSchema),
    cta: z.string(),
  }),
  hero: z.object({
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    highlights: z.array(z.string()),
    cta: z.string(),
    secondaryCta: z.string(),
    badge: z.string(),
  }),
  advantages: z.object({
    title: z.string(),
    items: z.array(advantageSchema),
  }),
  technicalBlocks: z.array(techBlockSchema),
  trial: z.object({
    title: z.string(),
    intro: z.string(),
    bullets: z.array(z.string()),
    note: z.string(),
    cta: z.string(),
  }),
  projects: z.object({
    title: z.string(),
    items: z.array(projectItemSchema),
  }),
  training: z.object({
    title: z.string(),
    items: z.array(trainingLinkSchema),
  }),
  contact: z.object({
    title: z.string(),
    distributorNote: z.string(),
    formIntro: z.string(),
    submitLabel: z.string(),
    quoteLabel: z.string(),
  }),
  modal: z.object({
    title: z.string(),
    subtitle: z.string(),
    submitLabel: z.string(),
  }),
});

export const allplanLandingSchema = z.object({
  vi: allplanLocaleSchema,
  en: allplanLocaleSchema,
});

export type AllplanLocaleData = z.infer<typeof allplanLocaleSchema>;
export type AllplanLandingData = z.infer<typeof allplanLandingSchema>;
