import type { SiteSettings } from "./schema";

export interface SettingsRepository {
  getSettings(): Promise<SiteSettings>;
}
