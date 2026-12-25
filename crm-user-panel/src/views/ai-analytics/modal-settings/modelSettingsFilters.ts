import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export const MODEL_FILTERS = {
  checks: {
    Status: {
      options: ["Active", "Testing", "Disabled"],
      initial: ["Active", "Testing"],
    },
  },
  selects: {
    purpose: {
      options: [
        "All Purposes",
        "Chatbot, Insights",
        "Predictions",
        "Quick replies",
        "Support Tickets",
        "Risk Scoring",
        "Deep Reasoning",
        "Localization",
        "Ops Monitoring",
      ],
    },
  },
} satisfies FilterDrawerConfig;
