export type ActivityType = "Call" | "Meeting" | "Task" | "Email" | "Note";
export type Priority = "High" | "Medium" | "Low";

export type Activity = {
  id: number;
  type: ActivityType;
  title: string;
  detail: string;
  when: string;
  chip: string;
  icon: string;
  badge: { label: string; className: string };
  // The Owner and Priority filters match these; where the timeline shows a status badge
  // or no owner, the value isn't shown.
  owner: string;
  priority: Priority;
  today: boolean;
};

export const ACTIVITIES: Activity[] = [
  {
    id: 1,
    type: "Call",
    title: "Call with Renee Foster",
    detail: "Discuss renewal terms · Northwind Corp",
    when: "Today, 10:00 AM · Marco Diaz",
    chip: "is-primary",
    icon: "icon-phone",
    badge: { label: "High", className: "badge-danger" },
    owner: "Marco Diaz",
    priority: "High",
    today: true,
  },
  {
    id: 2,
    type: "Meeting",
    title: "Product Demo · Vantage Retail",
    detail: "Meeting with procurement team",
    when: "Today, 1:30 PM · Priya Sharma",
    chip: "is-info",
    icon: "icon-video",
    badge: { label: "Medium", className: "badge-warning" },
    owner: "Priya Sharma",
    priority: "Medium",
    today: true,
  },
  {
    id: 3,
    type: "Task",
    title: "Send proposal · Solace Health",
    detail: "Task assigned to Marco Diaz",
    when: "Due yesterday",
    chip: "is-accent",
    icon: "icon-list-todo",
    badge: { label: "Overdue", className: "badge-danger" },
    owner: "Marco Diaz",
    priority: "High",
    today: false,
  },
  {
    id: 4,
    type: "Email",
    title: "Follow-up email sent",
    detail: "Tom Baxter · Vantage Retail",
    when: "Yesterday, 4:12 PM",
    chip: "is-success",
    icon: "icon-mail",
    badge: { label: "Completed", className: "badge-success" },
    owner: "Priya Sharma",
    priority: "Medium",
    today: false,
  },
  {
    id: 5,
    type: "Note",
    title: "Note added",
    detail: "Nora Whitfield prefers email over calls",
    when: "3 days ago",
    chip: "is-neutral",
    icon: "icon-pencil-line",
    badge: { label: "Completed", className: "badge-success" },
    owner: "Marco Diaz",
    priority: "Low",
    today: false,
  },
  {
    id: 6,
    type: "Call",
    title: "Call with Carlos Mendez",
    detail: "Contract renewal walkthrough · BrightPath Inc",
    when: "4 days ago · Priya Sharma",
    chip: "is-primary",
    icon: "icon-phone",
    badge: { label: "Completed", className: "badge-success" },
    owner: "Priya Sharma",
    priority: "Medium",
    today: false,
  },
  {
    id: 7,
    type: "Email",
    title: "Quote sent · Orbit Logistics",
    detail: "Fleet contract pricing proposal",
    when: "5 days ago · Marco Diaz",
    chip: "is-info",
    icon: "icon-mail",
    badge: { label: "Awaiting Reply", className: "badge-warning" },
    owner: "Marco Diaz",
    priority: "High",
    today: false,
  },
  {
    id: 8,
    type: "Task",
    title: "Onboarding checklist · Solace Health",
    detail: "Task assigned to Priya Sharma",
    when: "1 week ago",
    chip: "is-accent",
    icon: "icon-list-todo",
    badge: { label: "Completed", className: "badge-success" },
    owner: "Priya Sharma",
    priority: "Low",
    today: false,
  },
];

const option = (value: string) => ({ value, label: value });

// The Type filter's plural labels map to an activity type.
export const TYPE_FILTERS: Record<string, ActivityType | null> = {
  "All Types": null,
  Calls: "Call",
  Meetings: "Meeting",
  Tasks: "Task",
  Emails: "Email",
};
export const TYPE_OPTIONS = Object.keys(TYPE_FILTERS).map(option);
export const OWNER_OPTIONS = ["All Owners", "Marco Diaz", "Priya Sharma"].map(option);
export const PRIORITY_OPTIONS = ["All Priorities", "High", "Medium", "Low"].map(option);
