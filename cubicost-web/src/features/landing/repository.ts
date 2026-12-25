import type { CubicostLandingData } from "./schema";
export interface LandingRepository {
  getLandingContent(): Promise<CubicostLandingData>;
}
