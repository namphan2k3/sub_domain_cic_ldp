import { z } from "zod";
import { localeSchema } from "@/lib/types";

export const leadNeedTypeSchema = z.enum(["trial", "consultation", "quote", "training"]);
export type LeadNeedType = z.infer<typeof leadNeedTypeSchema>;

export const leadStatusSchema = z.enum(["new", "processing", "completed", "spam"]);
export type LeadStatus = z.infer<typeof leadStatusSchema>;

export const createLeadInputSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().regex(/^[0-9+\s.-]{9,15}$/),
  company: z.string().trim().max(160).nullable().default(null),
  address: z.string().trim().max(240).nullable().default(null),
  needType: leadNeedTypeSchema.default("consultation"),
  message: z.string().trim().max(1500).nullable().default(null),
  locale: localeSchema.default("vi"),
  sourcePage: z.string().trim().max(200).default("/"),
});

export type CreateLeadInput = z.infer<typeof createLeadInputSchema>;

export const leadSchema = createLeadInputSchema.extend({
  id: z.string().min(1),
  status: leadStatusSchema.default("new"),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Lead = z.infer<typeof leadSchema>;
