import "server-only";
import type { LeadRepository } from "./repository";
import type { CreateLeadInput, Lead } from "./schema";

export const dbLeadRepo: LeadRepository = {
  async listLeads(): Promise<Lead[]> {
    throw new Error(
      "[cubicost_web] dbLeadRepo is scheduled for Phase 3. Keep DATA_SOURCE=mock until migrations are applied.",
    );
  },

  async createLead(_input: CreateLeadInput): Promise<Lead> {
    throw new Error(
      "[cubicost_web] dbLeadRepo is scheduled for Phase 3. Keep DATA_SOURCE=mock until migrations are applied.",
    );
  },
};
