import "server-only";
import type { SettingsRepository } from "./repository";
import type { SiteSettings } from "./schema";

export const dbSettingsRepo: SettingsRepository = {
  async getSettings(): Promise<SiteSettings> {
    throw new Error(
      "[cubicost_web] dbSettingsRepo is scheduled for Phase 3. Keep DATA_SOURCE=mock until migrations are applied.",
    );
  },
};
