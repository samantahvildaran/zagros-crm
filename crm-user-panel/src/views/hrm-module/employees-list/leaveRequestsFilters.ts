import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export const LEAVE_FILTERS = {
  checks: {
    Status: {
      options: ["Pending", "Approved", "Rejected"],
      initial: ["Pending"],
    },
    "Leave Type": {
      options: ["Sick Leave", "Vacation", "Medical Leave", "Parental Leave"],
      initial: ["Sick Leave"],
    },
  },
} satisfies FilterDrawerConfig;
