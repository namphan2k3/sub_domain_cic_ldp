import { z } from "zod";

const navItemSchema = z.object({ id: z.string(), label: z.string(), href: z.string() });
const moduleSchema = z.object({ id: z.string(), code: z.string(), title: z.string(), image: z.string() });
const featureBlockSchema = z.object({
  id: z.string(),
  title: z.string(),
  paragraphs: z.array(z.string()),
  mediaType: z.enum(["youtube", "image"]),
  videoId: z.string().nullable().default(null),
  image: z.string(),
  imageAlt: z.string(),
});
const extraCardSchema = z.object({ id: z.string(), title: z.string(), description: z.string(), image: z.string() });
const clientSchema = z.object({ id: z.string(), name: z.string(), image: z.string() });

export const cubicostLocaleSchema = z.object({
  nav: z.object({ items: z.array(navItemSchema), cta: z.string() }),
  hero: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
    vietnameseBadge: z.string(),
    cta: z.string(),
    modules: z.array(moduleSchema),
  }),
  advantages: z.object({ title: z.string(), blocks: z.array(featureBlockSchema) }),
  smartFeatures: z.object({ blocks: z.array(featureBlockSchema) }),
  verificationAndMore: z.object({
    blocks: z.array(featureBlockSchema),
    moreTitle: z.string(),
    moreCards: z.array(extraCardSchema),
  }),
  training: z.object({
    title: z.string(),
    intro: z.string(),
    bullets: z.array(z.string()),
    contactPrompt: z.string(),
    cta: z.string(),
  }),
  clients: z.object({ title: z.string(), items: z.array(clientSchema) }),
  contact: z.object({
    title: z.string(),
    formIntro: z.string(),
    submitLabel: z.string(),
    quoteLabel: z.string(),
  }),
  modal: z.object({ title: z.string(), subtitle: z.string(), submitLabel: z.string() }),
});

export const cubicostLandingSchema = z.object({ vi: cubicostLocaleSchema, en: cubicostLocaleSchema });
export type CubicostLocaleData = z.infer<typeof cubicostLocaleSchema>;
export type CubicostLandingData = z.infer<typeof cubicostLandingSchema>;
