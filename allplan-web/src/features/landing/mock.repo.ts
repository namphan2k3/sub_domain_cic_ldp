import "server-only";
import { loadMockJson } from "@/lib/mock-loader";
import type { LandingRepository } from "./repository";
import { allplanLandingSchema, type AllplanLandingData } from "./schema";

export const mockLandingRepo: LandingRepository = {
  async getLandingContent(): Promise<AllplanLandingData> {
    return loadMockJson("landing.json", (raw) => allplanLandingSchema.parse(raw));
  },
};
