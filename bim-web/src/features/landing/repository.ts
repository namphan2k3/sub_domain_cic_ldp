import type { BimLandingData } from "./schema";
export interface LandingRepository {
  getLandingContent(): Promise<BimLandingData>;
}
