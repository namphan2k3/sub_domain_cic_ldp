import "server-only";
import type { LandingRepository } from "./repository";
import type { BimLandingData } from "./schema";

export const dbLandingRepo: LandingRepository = {
  async getLandingContent(): Promise<BimLandingData> {
    throw new Error("[bim_web] dbLandingRepo is scheduled for Phase 3. Keep DATA_SOURCE=mock.");
  },
};
