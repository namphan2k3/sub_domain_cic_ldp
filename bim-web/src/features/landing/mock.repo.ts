import "server-only";
import { loadMockJson } from "@/lib/mock-loader";
import type { LandingRepository } from "./repository";
import { bimLandingSchema, type BimLandingData } from "./schema";

export const mockLandingRepo: LandingRepository = {
  async getLandingContent(): Promise<BimLandingData> {
    return loadMockJson("landing.json", (raw) => bimLandingSchema.parse(raw));
  },
};
