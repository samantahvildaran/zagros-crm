import type { ActionRequest } from "../../../components/modal/ActionModal";
import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export type TaskStatus = "To Do" | "In Progress" | "Overdue" | "Done";

export type Task = {
  id: number;
  title: string;
  project: string;
  status: TaskStatus;
  tags: { label: string; badge: string }[];
  priority: { label: "High" | "Medium" | "Low"; badge: string };
  subtasks: [done: number, total: number];
  comments: number;
  attachments: number;
  assignee: { name: string; avatar: string };
  due: string;
};

// Each status's icon chip, badge, title, subtask count and due date classes.
export const STATUS_STYLES: Record<
  TaskStatus,
  { chip: string; icon: string; badge: string; title: string; subtasks: string; due: string }
> = {
  Done: {
    chip: "is-success",
    icon: "icon-badge-check",
    badge: "badge-success",
    title: " u-text-decoration-line-through_color-text-tertiary",
    subtasks: " u-color-color-success-600 font-semibold",
    due: "u-color-text-tertiary",
  },
  "In Progress": {
    chip: "is-info",
    icon: "icon-loader",
    badge: "badge-info",
    title: "",
    subtasks: " u-color-color-info-600 font-semibold",
    due: "u-color-text-tertiary",
  },
  Overdue: {
    chip: "is-danger",
    icon: "icon-alert-triangle",
    badge: "badge-danger",
    title: "",
    subtasks: " u-color-color-danger-600 font-semibold",
    due: "u-color-color-danger-600",
  },
  "To Do": {
    chip: "is-accent",
    icon: "icon-list-checks",
    badge: "badge-neutral",
    title: "",
    subtasks: " font-semibold",
    due: "u-color-text-tertiary",
  },
};

const HIGH = { label: "High", badge: "badge-danger" } as const;
const MEDIUM = { label: "Medium", badge: "badge-warning" } as const;
const LOW = { label: "Low", badge: "badge-neutral" } as const;
const OWEN = { name: "Owen Ng", avatar: "avatar-12" };
const AISHA = { name: "Aisha Rahman", avatar: "avatar-03" };
const JAMES = { name: "James Miller", avatar: "avatar-15" };
const SOFIA = { name: "Sofia Rossi", avatar: "avatar-08" };

export const TASKS: Task[] = [
  {
    id: 1,
    title: "Finalize hardware vendor contract",
    project: "Northwind POS",
    status: "Done",
    tags: [
      { label: "Procurement", badge: "badge-neutral" },
      { label: "Vendor", badge: "badge-neutral" },
    ],
    priority: HIGH,
    subtasks: [6, 6],
    comments: 4,
    attachments: 2,
    assignee: OWEN,
    due: "Jul 18, 2026",
  },
  {
    id: 2,
    title: "Design loyalty tier structure",
    project: "Vantage Loyalty",
    status: "In Progress",
    tags: [
      { label: "Design", badge: "badge-info" },
      { label: "UX", badge: "badge-neutral" },
    ],
    priority: MEDIUM,
    subtasks: [3, 5],
    comments: 7,
    attachments: 1,
    assignee: AISHA,
    due: "Jul 25, 2026",
  },
  {
    id: 3,
    title: "QA regression pass – checkout flow",
    project: "Solace Portal",
    status: "Overdue",
    tags: [
      { label: "QA", badge: "badge-danger" },
      { label: "Release Blocker", badge: "badge-neutral" },
    ],
    priority: HIGH,
    subtasks: [2, 8],
    comments: 11,
    attachments: 3,
    assignee: JAMES,
    due: "Jul 19, 2026",
  },
  {
    id: 4,
    title: "Sync with Aisha on loyalty tiers",
    project: "Vantage Loyalty",
    status: "To Do",
    tags: [{ label: "Meeting", badge: "badge-neutral" }],
    priority: LOW,
    subtasks: [0, 2],
    comments: 1,
    attachments: 0,
    assignee: SOFIA,
    due: "Jul 27, 2026",
  },
  {
    id: 5,
    title: "Vendor contract review",
    project: "Northwind POS",
    status: "To Do",
    tags: [{ label: "Procurement", badge: "badge-neutral" }],
    priority: LOW,
    subtasks: [0, 3],
    comments: 0,
    attachments: 1,
    assignee: OWEN,
    due: "Jul 28, 2026",
  },
  {
    id: 6,
    title: "Draft Q3 renewal proposal",
    project: "Solace Portal",
    status: "In Progress",
    tags: [
      { label: "Sales", badge: "badge-info" },
      { label: "Contract", badge: "badge-neutral" },
    ],
    priority: MEDIUM,
    subtasks: [2, 4],
    comments: 3,
    attachments: 2,
    assignee: JAMES,
    due: "Aug 1, 2026",
  },
];

const options = (values: string[]) => values.map((value) => ({ value, label: value }));
export const STATUS_OPTIONS = options(["All Statuses", "To Do", "In Progress", "Overdue", "Done"]);
export const ASSIGNEE_OPTIONS = options(["Assignee: All", "Owen Ng", "Aisha Rahman", "James Miller"]);
export const PROJECT_FILTER_OPTIONS = options(["All Projects", "Northwind POS", "Vantage Loyalty", "Solace Portal"]);
export const ASSIGNEE_FILTER_OPTIONS = options([
  "All Assignees",
  "Owen Ng",
  "Aisha Rahman",
  "James Miller",
  "Sofia Rossi",
]);

export const TASK_FILTERS = {
  checks: {
    Status: { options: ["To Do", "In Progress", "Overdue", "Done"], initial: ["To Do", "In Progress"] },
    Priority: { options: ["High", "Medium", "Low"], initial: ["High"] },
  },
  selects: {
    project: { options: PROJECT_FILTER_OPTIONS.map((option) => option.value) },
    assignee: { options: ASSIGNEE_FILTER_OPTIONS.map((option) => option.value) },
  },
} satisfies FilterDrawerConfig;

export type TaskAction = "done" | "reassign" | "delete";

export const TASK_ACTIONS: Record<TaskAction, Omit<ActionRequest, "onConfirm"> & { titleBulk: string }> = {
  done: {
    title: "Mark task as done?",
    titleBulk: "Mark selected tasks as done?",
    message: "This will move the task to the Done status.",
    icon: "icon-badge-check",
    bg: "var(--color-success-100)",
    color: "var(--color-success-700)",
    confirmBg: "var(--color-success-600)",
    confirmLabel: "Mark Done",
  },
  reassign: {
    title: "Reassign task?",
    titleBulk: "Reassign selected tasks?",
    message: "Assign this task to another team member.",
    icon: "icon-user-plus",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "Reassign",
  },
  delete: {
    title: "Delete task?",
    titleBulk: "Delete selected tasks?",
    message: "This action cannot be undone. The task will be permanently removed.",
    icon: "icon-trash-2",
    bg: "var(--color-danger-100)",
    color: "var(--color-danger-700)",
    confirmBg: "var(--color-danger-600)",
    confirmLabel: "Delete",
  },
};

// Due dates read "Jul 18, 2026".
export const parseDue = (due: string) => new Date(due);
