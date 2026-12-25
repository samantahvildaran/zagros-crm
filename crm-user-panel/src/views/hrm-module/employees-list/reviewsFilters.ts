import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export const REVIEW_FILTERS = {
  checks: {
    Status: {
      options: ["Completed", "In Progress", "Not Started"],
      initial: ["Completed", "In Progress"],
    },
  },
  selects: {
    reviewer: {
      options: [
        "All Reviewers",
        "Alex Turner",
        "Sofia Reyes",
      ],
    },
  },
} satisfies FilterDrawerConfig;
