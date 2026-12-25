import type { AllplanLandingData } from "./schema";

export interface LandingRepository {
  getLandingContent(): Promise<AllplanLandingData>;
}
