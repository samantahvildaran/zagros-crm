import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export const PREDICTION_FILTERS = {
  checks: {
    "Risk Level": {
      options: ["High Risk", "Attention", "Steady", "Growth"],
      initial: ["High Risk", "Attention"],
    },
  },
  selects: {
    area: {
      options: [
        "All Areas",
        "Customers",
        "Revenue",
        "Inventory",
        "Leads",
        "Employees",
        "Operations",
      ],
    },
  },
} satisfies FilterDrawerConfig;
