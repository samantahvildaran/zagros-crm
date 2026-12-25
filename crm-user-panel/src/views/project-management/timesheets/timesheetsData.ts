import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";
import type { ActionRequest } from "../../../components/modal/ActionModal";

export type EntryStatus = "Approved" | "Pending" | "Rejected";

export type TimeEntry = {
  id: number;
  name: string;
  avatar: string;
  date: string;
  status: EntryStatus;
  project: string;
  description: string;
  billable: boolean;
  logged: string;
  remaining: string;
  clockIn: string;
};

// Each status's badge, logged-hours colour and footer note.
export const STATUS_STYLES: Record<EntryStatus, { badge: string; logged: string; noteIcon: string; note: string }> = {
  Approved: {
    badge: "badge-success",
    logged: " u-color-color-success-600",
    noteIcon: "icon-badge-check",
    note: "Approved by Marco Diaz",
  },
  Pending: { badge: "badge-neutral", logged: "", noteIcon: "icon-clock-4", note: "Awaiting approval" },
  Rejected: {
    badge: "badge-danger",
    logged: " u-color-color-danger-600",
    noteIcon: "icon-alert-triangle",
    note: "Needs revision",
  },
};

export const ENTRIES: TimeEntry[] = [
  {
    id: 1,
    name: "Aisha Rahman",
    avatar: "avatar-03",
    date: "Mon, Jul 14, 2026",
    status: "Approved",
    project: "Northwind POS",
    description: "Store rollout coordination",
    billable: true,
    logged: "7.5h",
    remaining: "0.5h",
    clockIn: "9:00 AM",
  },
  {
    id: 2,
    name: "Owen Ng",
    avatar: "avatar-12",
    date: "Mon, Jul 14, 2026",
    status: "Pending",
    project: "Vantage Loyalty",
    description: "UI design – tier structure",
    billable: true,
    logged: "6h",
    remaining: "2h",
    clockIn: "9:15 AM",
  },
  {
    id: 3,
    name: "James Miller",
    avatar: "avatar-15",
    date: "Mon, Jul 14, 2026",
    status: "Rejected",
    project: "Solace Portal",
    description: "QA regression testing",
    billable: false,
    logged: "8h",
    remaining: "0h",
    clockIn: "8:45 AM",
  },
  {
    id: 4,
    name: "Sofia Rossi",
    avatar: "avatar-08",
    date: "Mon, Jul 14, 2026",
    status: "Approved",
    project: "Northwind POS",
    description: "Client onboarding calls",
    billable: true,
    logged: "5.5h",
    remaining: "2.5h",
    clockIn: "9:30 AM",
  },
  {
    id: 5,
    name: "Priya Nair",
    avatar: "avatar-05",
    date: "Tue, Jul 15, 2026",
    status: "Pending",
    project: "Cascade CRM",
    description: "Campaign asset review",
    billable: true,
    logged: "5h",
    remaining: "3h",
    clockIn: "10:00 AM",
  },
  {
    id: 6,
    name: "Marco Diaz",
    avatar: "avatar-19",
    date: "Tue, Jul 15, 2026",
    status: "Approved",
    project: "Orbit Logistics API",
    description: "CI/CD pipeline setup",
    billable: true,
    logged: "8h",
    remaining: "0h",
    clockIn: "8:30 AM",
  },
  {
    id: 7,
    name: "Emily Watson",
    avatar: "avatar-22",
    date: "Wed, Jul 16, 2026",
    status: "Rejected",
    project: "Internal – HR Ops",
    description: "Policy documentation",
    billable: false,
    logged: "4.5h",
    remaining: "3.5h",
    clockIn: "9:45 AM",
  },
  {
    id: 8,
    name: "Wei Chen",
    avatar: "avatar-27",
    date: "Wed, Jul 16, 2026",
    status: "Approved",
    project: "Vantage Loyalty",
    description: "API rate-limiting fix",
    billable: true,
    logged: "7h",
    remaining: "1h",
    clockIn: "9:10 AM",
  },
  {
    id: 9,
    name: "Liam O'Connor",
    avatar: "avatar-25",
    date: "Thu, Jul 17, 2026",
    status: "Pending",
    project: "BrightPath Renewal",
    description: "Client renewal negotiation",
    billable: true,
    logged: "3.5h",
    remaining: "4.5h",
    clockIn: "10:15 AM",
  },
];

const options = (values: string[]) => values.map((value) => ({ value, label: value }));
export const STATUS_OPTIONS = options(["All Statuses", "Approved", "Pending", "Rejected"]);
export const EMPLOYEE_OPTIONS = options(["Employee: All", "Aisha Rahman", "Owen Ng", "James Miller"]);
export const PROJECT_FILTER_OPTIONS = options(["All Projects", "Northwind POS", "Vantage Loyalty", "Solace Portal"]);

export const TIMESHEET_FILTERS = {
  checks: {
    Status: { options: ["Approved", "Pending", "Rejected"], initial: ["Approved"] },
    Billable: { options: ["Billable", "Non-billable"], initial: ["Billable"] },
  },
  selects: {
    project: { options: PROJECT_FILTER_OPTIONS.map((option) => option.value) },
  },
} satisfies FilterDrawerConfig;

export type EntryAction = "approve" | "reject" | "delete";

export const ENTRY_ACTIONS: Record<EntryAction, Omit<ActionRequest, "onConfirm"> & { titleBulk: string }> = {
  approve: {
    title: "Approve entries?",
    titleBulk: "Approve selected entries?",
    message: "These time entries will be marked as approved.",
    icon: "icon-badge-check",
    bg: "var(--color-success-100)",
    color: "var(--color-success-700)",
    confirmBg: "var(--color-success-600)",
    confirmLabel: "Approve",
  },
  reject: {
    title: "Reject entries?",
    titleBulk: "Reject selected entries?",
    message: "These time entries will be marked as rejected.",
    icon: "icon-x-circle",
    bg: "var(--color-warning-100)",
    color: "var(--color-warning-700)",
    confirmBg: "var(--color-warning-600)",
    confirmLabel: "Reject",
  },
  delete: {
    title: "Delete entry?",
    titleBulk: "Delete selected entries?",
    message: "This action cannot be undone. The time entry will be permanently removed.",
    icon: "icon-trash-2",
    bg: "var(--color-danger-100)",
    color: "var(--color-danger-700)",
    confirmBg: "var(--color-danger-600)",
    confirmLabel: "Delete",
  },
};

// Entry dates read "Mon, Jul 14, 2026".
export const parseEntryDate = (date: string) => new Date(date.replace(/^\w+, /, ""));
