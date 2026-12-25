import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export const INSIGHT_FILTERS = {
  checks: {
    Impact: {
      options: ["High Impact", "Medium Impact", "Opportunity", "Trend"],
      initial: ["High Impact", "Medium Impact"],
    },
    Category: {
      options: ["Sales", "Inventory", "Support", "Customers"],
      initial: ["Sales"],
    },
  },
  selects: {
    generated: { options: ["Any Time", "Today", "Last 7 Days", "Last 30 Days"] },
  },
} satisfies FilterDrawerConfig;

/** The drawer's Impact checkboxes label each badge more briefly than the badge itself. */
export const IMPACT_LABEL: Record<string, string> = {
  "High Impact": "High",
  "Medium Impact": "Medium",
  Opportunity: "Opportunity",
  Trend: "Trend",
};
