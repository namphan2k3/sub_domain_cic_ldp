import "server-only";
import { loadMockJson } from "@/lib/mock-loader";
import type { LandingRepository } from "./repository";
import { cubicostLandingSchema, type CubicostLandingData } from "./schema";

export const mockLandingRepo: LandingRepository = {
  async getLandingContent(): Promise<CubicostLandingData> {
    return loadMockJson("landing.json", (raw) => cubicostLandingSchema.parse(raw));
  },
};
