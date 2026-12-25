import { z } from "zod";

const navItemSchema = z.object({ id: z.string(), label: z.string(), href: z.string() });
const challengeSchema = z.object({ id: z.string(), title: z.string(), description: z.string(), icon: z.string() });
const serviceBlockSchema = z.object({
  id: z.string(),
  title: z.string(),
  bullets: z.array(z.string()),
  mediaType: z.enum(["youtube", "image"]),
  videoId: z.string().nullable().default(null),
  image: z.string(),
  imageAlt: z.string(),
});
const stepSchema = z.object({ step: z.string(), title: z.string() });
const projectSchema = z.object({
  id: z.string(),
  title: z.string(),
  scopeEn: z.string(),
  scopeVi: z.string(),
  image: z.string(),
});
const clientSchema = z.object({ id: z.string(), name: z.string(), image: z.string() });

export const bimLocaleSchema = z.object({
  nav: z.object({ items: z.array(navItemSchema), cta: z.string() }),
  hero: z.object({
    title: z.string(),
    paragraphs: z.array(z.string()),
    cta: z.string(),
    secondaryCta: z.string(),
  }),
  challenges: z.object({ title: z.string(), items: z.array(challengeSchema) }),
  services: z.object({ title: z.string(), items: z.array(serviceBlockSchema), cta: z.string() }),
  cooperation: z.object({ title: z.string(), subtitle: z.string(), steps: z.array(stepSchema) }),
  training: z.object({
    title: z.string(),
    intro: z.string(),
    bullets: z.array(z.string()),
    contactPrompt: z.string(),
    ctaBanner: z.string(),
    cta: z.string(),
  }),
  projects: z.object({ title: z.string(), items: z.array(projectSchema) }),
  clients: z.object({ title: z.string(), items: z.array(clientSchema) }),
  contact: z.object({
    title: z.string(),
    formIntro: z.string(),
    submitLabel: z.string(),
    quoteLabel: z.string(),
  }),
  modal: z.object({ title: z.string(), subtitle: z.string(), submitLabel: z.string() }),
});

export const bimLandingSchema = z.object({ vi: bimLocaleSchema, en: bimLocaleSchema });
export type BimLocaleData = z.infer<typeof bimLocaleSchema>;
export type BimLandingData = z.infer<typeof bimLandingSchema>;
