import type { CreateLeadInput, Lead } from "./schema";

export interface LeadRepository {
  listLeads(): Promise<Lead[]>;
  createLead(input: CreateLeadInput): Promise<Lead>;
}
