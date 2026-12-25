import "server-only";
import type { LandingRepository } from "./repository";
import type { AllplanLandingData } from "./schema";

export const dbLandingRepo: LandingRepository = {
  async getLandingContent(): Promise<AllplanLandingData> {
    throw new Error(
      "[allplan_web] dbLandingRepo is scheduled for Phase 3. Keep DATA_SOURCE=mock.",
    );
  },
};
