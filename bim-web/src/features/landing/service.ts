import "server-only";
import { getLandingRepo } from "@/lib/repo-factory";
import type { Locale } from "@/lib/types";
import type { BimLocaleData } from "./schema";

export async function getLandingData(locale: Locale): Promise<BimLocaleData> {
  const all = await getLandingRepo().getLandingContent();
  return all[locale];
}
