import type { LeadApiRecord, LeadCustomerOption } from "./leadsModal";

/** Conversion changes the board stage to closed and links a customer.
 * A matching phone/customer by itself is NOT a conversion; retain the action
 * button until the conversion endpoint actually performs both updates.
 */
export function isConvertedLead(lead?: LeadApiRecord | null): boolean {
  return Boolean(lead?.customerId && (lead.qualification?.boardStage === "closed" || lead.boardStage === "closed"));
}

/** Display the customer's saved classification without guessing from the lead's industry. */
export function leadCustomer(lead?: LeadApiRecord | null): LeadCustomerOption | null {
  return lead?.customer ?? lead?.matchingCustomer ?? null;
}

export function customerClassification(customer?: LeadCustomerOption | null): string {
  const raw = [customer?.loyaltyTier, customer?.loyaltyLevel, customer?.customerTypeDefinition?.name]
    .find((value) => typeof value === "string" && value.trim())?.trim();
  if (!raw) return "بدون دسته‌بندی";
  const types: Record<string, string> = {
    gold: "طلایی", golden: "طلایی", silver: "نقره‌ای", bronze: "برنزی",
    platinum: "پلاتینیوم", vip: "ویژه", regular: "عادی",
  };
  return types[raw.toLowerCase()] || raw;
}

/** Only show a customer's classification on a lead AFTER conversion. */
export function convertedLeadCustomer(lead?: LeadApiRecord | null): LeadCustomerOption | null {
  return isConvertedLead(lead) ? (lead?.customer ?? null) : null;
}
