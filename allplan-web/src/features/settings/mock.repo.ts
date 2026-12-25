import "server-only";
import { loadMockJson } from "@/lib/mock-loader";
import type { SettingsRepository } from "./repository";
import { siteSettingsSchema, type SiteSettings } from "./schema";

export const mockSettingsRepo: SettingsRepository = {
  async getSettings(): Promise<SiteSettings> {
    return loadMockJson("settings.json", (raw) => siteSettingsSchema.parse(raw));
  },
};
