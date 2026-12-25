import "server-only";
import { getLeadRepo } from "@/lib/repo-factory";
import { compareByPriorityAndRecency } from "@/lib/types";
import { createLeadInputSchema, type CreateLeadInput, type Lead } from "./schema";

export async function listAllLeads(): Promise<Lead[]> {
  const leads = await getLeadRepo().listLeads();
  return [...leads].sort(compareByPriorityAndRecency);
}

export async function submitLead(rawInput: CreateLeadInput): Promise<Lead> {
  const valid = createLeadInputSchema.parse(rawInput);
  return getLeadRepo().createLead(valid);
}
