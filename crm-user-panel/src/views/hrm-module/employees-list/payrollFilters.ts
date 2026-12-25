import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export const PAYROLL_FILTERS = {
  checks: {
    Status: {
      options: ["Processed", "Pending", "Failed"],
      initial: ["Processed", "Pending"],
    },
  },
  selects: {
    department: {
      options: [
        "All Departments",
        "Engineering",
        "Sales",
        "Marketing",
        "Operations",
        "HR",
      ],
    },
  },
} satisfies FilterDrawerConfig;
