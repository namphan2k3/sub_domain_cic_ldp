import { z } from "zod";

export const contentStatusSchema = z.enum(["draft", "published"]);
export type ContentStatus = z.infer<typeof contentStatusSchema>;

export const localeSchema = z.enum(["vi", "en"]);
export type Locale = z.infer<typeof localeSchema>;

export const enStatusSchema = z.enum(["none", "legacy_import", "ai_draft", "approved"]);
export type EnStatus = z.infer<typeof enStatusSchema>;

export function compareByPriorityAndRecency<
  T extends {
    sortOrder?: number | null;
    updatedAt?: string | null;
    publishedAt?: string | null;
    createdAt?: string | null;
  },
>(a: T, b: T): number {
  const orderA = a.sortOrder ?? 9999;
  const orderB = b.sortOrder ?? 9999;
  if (orderA !== orderB) {
    return orderA - orderB;
  }

  const updatedA = a.updatedAt ?? "";
  const updatedB = b.updatedAt ?? "";
  if (updatedA !== updatedB) {
    return updatedB.localeCompare(updatedA);
  }

  const createdA = a.publishedAt ?? a.createdAt ?? "";
  const createdB = b.publishedAt ?? b.createdAt ?? "";
  return createdB.localeCompare(createdA);
}

export function normalizeVietnameseSearch(value: string): string {
  return value
    .toLocaleLowerCase("vi")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}
