import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export type ExpenseStatus = "Pending" | "Approved" | "Rejected" | "Reimbursed";

export type Expense = {
  id: number;
  name: string;
  avatar: string;
  category: string;
  description: string;
  amount: number;
  submitted: string;
  status: ExpenseStatus;
  // The first row's menu offers Approve / Reject; the others offer the activity log.
  decisionMenu: boolean;
};

export const STATUS_BADGE: Record<ExpenseStatus, string> = {
  Pending: "badge-neutral",
  Approved: "badge-success",
  Rejected: "badge-danger",
  Reimbursed: "badge-success",
};

export const EXPENSES: Expense[] = [
  {
    id: 1,
    name: "Aisha Rahman",
    avatar: "avatar-03",
    category: "Travel",
    description: "Flight to client site – NYC",
    amount: 482,
    submitted: "Jul 19, 2026",
    status: "Pending",
    decisionMenu: true,
  },
  {
    id: 2,
    name: "Owen Ng",
    avatar: "avatar-12",
    category: "Software",
    description: "Figma annual license",
    amount: 144,
    submitted: "Jul 15, 2026",
    status: "Reimbursed",
    decisionMenu: false,
  },
  {
    id: 3,
    name: "James Miller",
    avatar: "avatar-15",
    category: "Meals",
    description: "Client dinner – over policy limit",
    amount: 212,
    submitted: "Jul 10, 2026",
    status: "Rejected",
    decisionMenu: false,
  },
  {
    id: 4,
    name: "Nadia Hassan",
    avatar: "avatar-06",
    category: "Office Supplies",
    description: "Monitor stand and keyboard",
    amount: 96.5,
    submitted: "Jul 8, 2026",
    status: "Approved",
    decisionMenu: false,
  },
  {
    id: 5,
    name: "Ethan Brooks",
    avatar: "avatar-09",
    category: "Travel",
    description: "Hotel stay – Chicago conference",
    amount: 614.2,
    submitted: "Jul 5, 2026",
    status: "Reimbursed",
    decisionMenu: false,
  },
  {
    id: 6,
    name: "Chloe Dupont",
    avatar: "avatar-14",
    category: "Meals",
    description: "Team lunch – sprint kickoff",
    amount: 88.4,
    submitted: "Jun 30, 2026",
    status: "Pending",
    decisionMenu: false,
  },
  {
    id: 7,
    name: "Victor Osei",
    avatar: "avatar-17",
    category: "Software",
    description: "JetBrains team license renewal",
    amount: 329,
    submitted: "Jun 25, 2026",
    status: "Approved",
    decisionMenu: false,
  },
  {
    id: 8,
    name: "Hannah Wolfe",
    avatar: "avatar-20",
    category: "Travel",
    description: "Taxi fares – client visits",
    amount: 54.75,
    submitted: "Jun 21, 2026",
    status: "Reimbursed",
    decisionMenu: false,
  },
  {
    id: 9,
    name: "Marco Ferrari",
    avatar: "avatar-23",
    category: "Meals",
    description: "Client dinner – Milan office",
    amount: 168.9,
    submitted: "Jun 14, 2026",
    status: "Rejected",
    decisionMenu: false,
  },
  {
    id: 10,
    name: "Isabel Torres",
    avatar: "avatar-26",
    category: "Office Supplies",
    description: "Printer toner and paper",
    amount: 42.1,
    submitted: "Jun 9, 2026",
    status: "Approved",
    decisionMenu: false,
  },
];

const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const CATEGORIES = ["All Categories", "Travel", "Meals", "Software", "Office Supplies"];
export const CATEGORY_OPTIONS = options(CATEGORIES);
export const STATUS_OPTIONS = options(["All Statuses", "Pending", "Approved", "Rejected", "Reimbursed"]);

export const EXPENSE_FILTERS = {
  checks: {
    Status: {
      options: ["Pending", "Approved", "Rejected", "Reimbursed"],
      initial: ["Pending", "Approved", "Reimbursed"],
    },
  },
  selects: {
    category: { options: CATEGORIES },
  },
  ranges: {
    amount: { min: 0, max: 5000, prefix: "$" },
  },
} satisfies FilterDrawerConfig;

export const formatAmount = (amount: number) =>
  `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
