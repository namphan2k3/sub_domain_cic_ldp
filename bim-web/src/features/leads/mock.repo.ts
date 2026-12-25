import "server-only";
import { z } from "zod";
import crypto from "node:crypto";
import { loadMockJson } from "@/lib/mock-loader";
import type { LeadRepository } from "./repository";
import { createLeadInputSchema, leadSchema, type CreateLeadInput, type Lead } from "./schema";

const memoryLeads: Lead[] = [];

export const mockLeadRepo: LeadRepository = {
  async listLeads(): Promise<Lead[]> {
    const seeded = loadMockJson("leads.json", (raw) => z.array(leadSchema).parse(raw));
    return [...memoryLeads, ...seeded];
  },

  async createLead(input: CreateLeadInput): Promise<Lead> {
    const valid = createLeadInputSchema.parse(input);
    const now = new Date().toISOString();
    const record: Lead = {
      ...valid,
      id: crypto.randomUUID(),
      status: "new",
      createdAt: now,
      updatedAt: now,
    };
    memoryLeads.unshift(record);
    return record;
  },
};
