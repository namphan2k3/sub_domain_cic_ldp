import "server-only";
import { env } from "@/lib/env";
import type { SettingsRepository } from "@/features/settings/repository";
import { mockSettingsRepo } from "@/features/settings/mock.repo";
import { dbSettingsRepo } from "@/features/settings/db.repo";
import type { LeadRepository } from "@/features/leads/repository";
import { mockLeadRepo } from "@/features/leads/mock.repo";
import { dbLeadRepo } from "@/features/leads/db.repo";
import type { LandingRepository } from "@/features/landing/repository";
import { mockLandingRepo } from "@/features/landing/mock.repo";
import { dbLandingRepo } from "@/features/landing/db.repo";

export type EntityDataSourceKey = "SETTINGS" | "LEADS" | "CONTENT";

export function resolveDataSource(entity: EntityDataSourceKey): "mock" | "db" {
  const overrideKey = `DATA_SOURCE_${entity}` as const;
  const override = env[overrideKey];
  return override ?? env.DATA_SOURCE;
}

export function selectRepository<T>(
  entity: EntityDataSourceKey,
  implementations: { mock: T; db: T },
): T {
  return resolveDataSource(entity) === "db" ? implementations.db : implementations.mock;
}

export function getSettingsRepo(): SettingsRepository {
  return selectRepository("SETTINGS", { mock: mockSettingsRepo, db: dbSettingsRepo });
}

export function getLeadRepo(): LeadRepository {
  return selectRepository("LEADS", { mock: mockLeadRepo, db: dbLeadRepo });
}

export function getLandingRepo(): LandingRepository {
  return selectRepository("CONTENT", { mock: mockLandingRepo, db: dbLandingRepo });
}
