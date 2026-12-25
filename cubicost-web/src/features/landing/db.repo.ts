import "server-only";
import type { LandingRepository } from "./repository";
import type { CubicostLandingData } from "./schema";

export const dbLandingRepo: LandingRepository = {
  async getLandingContent(): Promise<CubicostLandingData> {
    throw new Error("[cubicost_web] dbLandingRepo is scheduled for Phase 3. Keep DATA_SOURCE=mock.");
  },
};
