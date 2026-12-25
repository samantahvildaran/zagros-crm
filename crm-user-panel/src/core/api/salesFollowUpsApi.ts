import { apiRequest } from "./apiClient";
export type FollowUpDefinition = {
  id: string;
  name: string;
  color?: string | null;
  icon?: string | null;
};
export type FollowUpPayload = {
  customerId: string;
  productId: number;
  leadId?: string | null;
  salesStageDefinitionId?: string | null;
  followUpMethodDefinitionId?: string | null;
  referralSourceDefinitionId?: string | null;
  purchasePowerDefinitionId?: string | null;
  activityStatusDefinitionId?: string | null;
  priceDecisionDefinitionId?: string | null;
  priorityDefinitionId?: string | null;
  customerNeedDefinitionIds: string[];
  successProbability: number;
  note: string;
  nextFollowUpAt?: string | null;
};
export type FollowUpOptions = {
  definitions: Record<
    | "salesStages"
    | "followUpMethods"
    | "referralSources"
    | "purchasePowers"
    | "activityStatuses"
    | "customerNeeds"
    | "priceDecisions"
    | "priorities",
    FollowUpDefinition[]
  >;
  customers: { id: string; fullName: string }[];
  products: { id: number; name: string; unit?: string }[];
  leads: {
    id: string;
    title: string;
    customerId?: string | null;
    sourceDefinitionId?: string | null;
    salesStageDefinitionId?: string | null;
  }[];
};
export const getFollowUpOptions = (signal: AbortSignal) =>
  apiRequest<FollowUpOptions>("/sales-followups/options", { signal });
