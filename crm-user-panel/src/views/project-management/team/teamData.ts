import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";
import type { ActionRequest } from "../../../components/modal/ActionModal";

export type MemberStatus = "Available" | "In Meeting" | "Offline";

export type Member = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  department: string;
  status: MemberStatus;
  email: string;
  phone: string;
  location: string;
  joined: string;
  skillBadge: string;
  skills: string[];
  workload: string;
  workloadBar: string;
  projects: number;
  rating: number;
};

export const MEMBERS: Member[] = [
  {
    id: 1,
    name: "Aisha Rahman",
    role: "Project Manager",
    avatar: "avatar-03",
    department: "Engineering",
    status: "Available",
    email: "aisha.rahman@example.com",
    phone: "+1 (415) 555-0132",
    location: "San Francisco, US",
    joined: "Joined Mar 2021",
    skillBadge: "badge-primary",
    skills: ["Agile", "Roadmapping", "Stakeholders"],
    workload: "78%",
    workloadBar: "w-[78%] bg-[var(--color-primary-500)]",
    projects: 4,
    rating: 4.8,
  },
  {
    id: 2,
    name: "Owen Ng",
    role: "Product Designer",
    avatar: "avatar-12",
    department: "Design",
    status: "In Meeting",
    email: "owen.ng@example.com",
    phone: "+44 20 7946 0812",
    location: "London, UK",
    joined: "Joined Jul 2022",
    skillBadge: "badge-accent",
    skills: ["Figma", "Design Systems", "Prototyping"],
    workload: "91%",
    workloadBar: "w-[91%] bg-[var(--color-warning-500)]",
    projects: 3,
    rating: 4.5,
  },
  {
    id: 3,
    name: "James Miller",
    role: "QA Engineer",
    avatar: "avatar-15",
    department: "Engineering",
    status: "Offline",
    email: "james.miller@example.com",
    phone: "+1 (312) 555-0187",
    location: "Chicago, US",
    joined: "Joined Jan 2020",
    skillBadge: "badge-info",
    skills: ["Automation", "Selenium", "API Testing"],
    workload: "42%",
    workloadBar: "w-[42%] bg-[var(--color-success-500)]",
    projects: 5,
    rating: 4.2,
  },
  {
    id: 4,
    name: "Sofia Rossi",
    role: "Sales Executive",
    avatar: "avatar-08",
    department: "Sales",
    status: "Available",
    email: "sofia.rossi@example.com",
    phone: "+39 06 4550 1123",
    location: "Milan, Italy",
    joined: "Joined Sep 2023",
    skillBadge: "badge-success",
    skills: ["Negotiation", "CRM", "Client Relations"],
    workload: "97%",
    workloadBar: "w-[97%] bg-[var(--color-danger-500)]",
    projects: 2,
    rating: 4.6,
  },
  {
    id: 5,
    name: "Priya Nair",
    role: "Marketing Specialist",
    avatar: "avatar-05",
    department: "Marketing",
    status: "Available",
    email: "priya.nair@example.com",
    phone: "+91 98200 11234",
    location: "Mumbai, India",
    joined: "Joined May 2022",
    skillBadge: "badge-info",
    skills: ["SEO", "Campaigns", "Analytics"],
    workload: "63%",
    workloadBar: "w-[63%] bg-[var(--color-info-500)]",
    projects: 3,
    rating: 4.3,
  },
  {
    id: 6,
    name: "Marco Diaz",
    role: "DevOps Engineer",
    avatar: "avatar-19",
    department: "Engineering",
    status: "In Meeting",
    email: "marco.diaz@example.com",
    phone: "+34 91 123 4567",
    location: "Madrid, Spain",
    joined: "Joined Feb 2021",
    skillBadge: "badge-primary",
    skills: ["Kubernetes", "CI/CD", "AWS"],
    workload: "85%",
    workloadBar: "w-[85%] bg-[var(--color-warning-500)]",
    projects: 6,
    rating: 4.7,
  },
  {
    id: 7,
    name: "Emily Watson",
    role: "HR Manager",
    avatar: "avatar-22",
    department: "Operations",
    status: "Available",
    email: "emily.watson@example.com",
    phone: "+1 (206) 555-0198",
    location: "Seattle, US",
    joined: "Joined Oct 2019",
    skillBadge: "badge-success",
    skills: ["Onboarding", "Payroll", "Compliance"],
    workload: "55%",
    workloadBar: "w-[55%] bg-[var(--color-success-500)]",
    projects: 4,
    rating: 4.9,
  },
  {
    id: 8,
    name: "Wei Chen",
    role: "Backend Developer",
    avatar: "avatar-27",
    department: "Engineering",
    status: "Offline",
    email: "wei.chen@example.com",
    phone: "+86 21 6055 8123",
    location: "Shanghai, China",
    joined: "Joined Nov 2020",
    skillBadge: "badge-accent",
    skills: ["Node.js", "PostgreSQL", "Redis"],
    workload: "48%",
    workloadBar: "w-[48%] bg-[var(--color-success-500)]",
    projects: 5,
    rating: 4.4,
  },
  {
    id: 9,
    name: "Liam O'Connor",
    role: "Sales Manager",
    avatar: "avatar-04",
    department: "Sales",
    status: "Available",
    email: "liam.oconnor@example.com",
    phone: "+353 1 555 0176",
    location: "Dublin, Ireland",
    joined: "Joined Apr 2020",
    skillBadge: "badge-primary",
    skills: ["Forecasting", "Enterprise Sales", "Coaching"],
    workload: "72%",
    workloadBar: "w-[72%] bg-[var(--color-primary-500)]",
    projects: 7,
    rating: 4.5,
  },
  {
    id: 10,
    name: "Hana Kobayashi",
    role: "UX Researcher",
    avatar: "avatar-09",
    department: "Design",
    status: "In Meeting",
    email: "hana.kobayashi@example.com",
    phone: "+81 3 4567 8901",
    location: "Tokyo, Japan",
    joined: "Joined Jun 2023",
    skillBadge: "badge-accent",
    skills: ["User Interviews", "Usability Testing", "Personas"],
    workload: "68%",
    workloadBar: "w-[68%] bg-[var(--color-warning-500)]",
    projects: 3,
    rating: 4.6,
  },
  {
    id: 11,
    name: "Carlos Mendes",
    role: "Support Lead",
    avatar: "avatar-14",
    department: "Support",
    status: "Available",
    email: "carlos.mendes@example.com",
    phone: "+55 11 4002 8922",
    location: "Sao Paulo, Brazil",
    joined: "Joined Aug 2021",
    skillBadge: "badge-info",
    skills: ["Zendesk", "SLA Management", "Escalations"],
    workload: "59%",
    workloadBar: "w-[59%] bg-[var(--color-success-500)]",
    projects: 4,
    rating: 4.5,
  },
  {
    id: 12,
    name: "Fatima Al-Sayed",
    role: "Marketing Manager",
    avatar: "avatar-20",
    department: "Marketing",
    status: "Offline",
    email: "fatima.alsayed@example.com",
    phone: "+971 4 250 1234",
    location: "Dubai, UAE",
    joined: "Joined Jan 2022",
    skillBadge: "badge-primary",
    skills: ["Brand Strategy", "Content", "Events"],
    workload: "38%",
    workloadBar: "w-[38%] bg-[var(--color-neutral-400)]",
    projects: 2,
    rating: 4.1,
  },
];

export const STATUS_BADGE: Record<MemberStatus, string> = {
  Available: "badge-success",
  "In Meeting": "badge-warning",
  Offline: "badge-neutral",
};

const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const DEPARTMENTS = ["All Departments", "Engineering", "Design", "Sales", "Marketing", "Support", "Operations"];
export const DEPARTMENT_OPTIONS = options(DEPARTMENTS);
export const STATUS_OPTIONS = options(["All Statuses", "Available", "In Meeting", "Offline"]);

export const TEAM_FILTERS = {
  checks: {
    Status: { options: ["Available", "In Meeting", "Offline"], initial: ["Available", "In Meeting"] },
  },
  selects: {
    department: { options: DEPARTMENTS },
  },
  rating: { options: ["4.5+", "4+", "3+"], initial: "4.5+" },
} satisfies FilterDrawerConfig;

export const REMOVE_MEMBER: Omit<ActionRequest, "onConfirm"> = {
  title: "Remove member?",
  message: "This action cannot be undone. The member will be permanently removed from the team.",
  icon: "icon-trash-2",
  bg: "var(--color-danger-100)",
  color: "var(--color-danger-700)",
  confirmBg: "var(--color-danger-600)",
  confirmLabel: "Remove",
};

export const shareLink = (name: string) =>
  `https://app.meridian.io/team/${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
