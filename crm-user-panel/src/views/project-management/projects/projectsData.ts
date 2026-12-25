export type Project = {
  id: number;
  name: string;
  client: string;
  tile: string;
  status: { label: string; badge: string };
  priority: { label: string; badge: string };
  tasks: string;
  budget: string;
  budgetBar: string;
  lead: string;
  due: string;
};

const IN_PROGRESS = { label: "In Progress", badge: "badge-info" };
const DELAYED = { label: "Delayed", badge: "badge-danger" };
const ON_TRACK = { label: "On Track", badge: "badge-success" };
const COMPLETED = { label: "Completed", badge: "badge-success" };
const HIGH = { label: "High", badge: "badge-danger" };
const MEDIUM = { label: "Medium", badge: "badge-warning" };
const LOW = { label: "Low", badge: "badge-neutral" };

export const PROJECTS: Project[] = [
  {
    id: 1,
    name: "Northwind POS Rollout",
    client: "Northwind Corp",
    tile: "bg-primary",
    status: IN_PROGRESS,
    priority: HIGH,
    tasks: "18/24 tasks",
    budget: "$84K / $120K",
    budgetBar: "w-[70%] bg-[var(--color-primary-500)]",
    lead: "Aisha Rahman",
    due: "Aug 12, 2026",
  },
  {
    id: 2,
    name: "Vantage Loyalty Platform",
    client: "Vantage Retail",
    tile: "bg-warning",
    status: DELAYED,
    priority: MEDIUM,
    tasks: "9/26 tasks",
    budget: "$61K / $95K",
    budgetBar: "w-[64%] bg-[var(--color-danger-500)]",
    lead: "Owen Ng",
    due: "Sep 3, 2026",
  },
  {
    id: 3,
    name: "Solace Portal Migration",
    client: "Solace Health",
    tile: "bg-success",
    status: ON_TRACK,
    priority: LOW,
    tasks: "21/28 tasks",
    budget: "$58K / $80K",
    budgetBar: "w-[73%] bg-[var(--color-success-500)]",
    lead: "Aisha Rahman",
    due: "Jul 25, 2026",
  },
  {
    id: 4,
    name: "BrightPath Onboarding Suite",
    client: "BrightPath Inc",
    tile: "bg-warning",
    status: IN_PROGRESS,
    priority: MEDIUM,
    tasks: "14/25 tasks",
    budget: "$47K / $90K",
    budgetBar: "w-[52%] bg-[var(--color-primary-500)]",
    lead: "Marco Diaz",
    due: "Aug 30, 2026",
  },
  {
    id: 5,
    name: "Orbit Logistics Fleet App",
    client: "Orbit Logistics",
    tile: "bg-danger",
    status: IN_PROGRESS,
    priority: HIGH,
    tasks: "12/30 tasks",
    budget: "$102K / $180K",
    budgetBar: "w-[57%] bg-[var(--color-primary-500)]",
    lead: "Priya Sharma",
    due: "Oct 14, 2026",
  },
  {
    id: 6,
    name: "Cascade Manufacturing ERP",
    client: "Cascade Manufacturing",
    tile: "bg-danger",
    status: IN_PROGRESS,
    priority: HIGH,
    tasks: "27/40 tasks",
    budget: "$210K / $320K",
    budgetBar: "w-[66%] bg-[var(--color-primary-500)]",
    lead: "James Miller",
    due: "Aug 5, 2026",
  },
  {
    id: 7,
    name: "Northwind Corp Data Warehouse",
    client: "Northwind Corp",
    tile: "bg-gray-500",
    status: COMPLETED,
    priority: LOW,
    tasks: "32/32 tasks",
    budget: "$145K / $150K",
    budgetBar: "w-[97%] bg-[var(--color-success-500)]",
    lead: "Tom Baxter",
    due: "Jul 18, 2026",
  },
  {
    id: 8,
    name: "Vantage Retail Mobile App",
    client: "Vantage Retail",
    tile: "bg-warning",
    status: DELAYED,
    priority: MEDIUM,
    tasks: "7/28 tasks",
    budget: "$38K / $110K",
    budgetBar: "w-[35%] bg-[var(--color-danger-500)]",
    lead: "Linda Park",
    due: "Nov 2, 2026",
  },
  {
    id: 9,
    name: "Solace Health Patient Portal",
    client: "Solace Health",
    tile: "bg-gray-500",
    status: IN_PROGRESS,
    priority: LOW,
    tasks: "16/34 tasks",
    budget: "$72K / $140K",
    budgetBar: "w-[51%] bg-[var(--color-primary-500)]",
    lead: "Owen Ng",
    due: "Aug 21, 2026",
  },
  {
    id: 10,
    name: "BrightPath Analytics Dashboard",
    client: "BrightPath Inc",
    tile: "bg-warning",
    status: COMPLETED,
    priority: MEDIUM,
    tasks: "22/22 tasks",
    budget: "$65K / $65K",
    budgetBar: "w-[100%] bg-[var(--color-success-500)]",
    lead: "Marco Diaz",
    due: "Jul 10, 2026",
  },
  {
    id: 11,
    name: "Harbor Freight Yard Tracker",
    client: "Harbor Freight Supply",
    tile: "bg-primary",
    status: IN_PROGRESS,
    priority: MEDIUM,
    tasks: "19/32 tasks",
    budget: "$88K / $150K",
    budgetBar: "w-[59%] bg-[var(--color-primary-500)]",
    lead: "James Miller",
    due: "Sep 22, 2026",
  },
  {
    id: 12,
    name: "Lumio Home Goods Storefront",
    client: "Lumio Home Goods",
    tile: "bg-success",
    status: ON_TRACK,
    priority: LOW,
    tasks: "25/30 tasks",
    budget: "$54K / $70K",
    budgetBar: "w-[77%] bg-[var(--color-success-500)]",
    lead: "Linda Park",
    due: "Oct 5, 2026",
  },
];
