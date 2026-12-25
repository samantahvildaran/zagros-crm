export type DealStage = "New" | "Qualified" | "Proposal" | "Negotiation" | "Won" | "Lost";
export type DealSource = "Referral" | "Website" | "Cold Outreach" | "Partner";
export type DealType = "New Business" | "Renewal" | "Upsell" | "Enterprise";

export type Deal = {
  id: string;
  name: string;
  company: string;
  value: number;
  stage: DealStage;
  probability: number;
  // Expected close (Won / Lost: the close date), "2026-08-04"; null when not set.
  close: string | null;
  owner: string;
  avatar: string;
  // Lost deals: the reason shown on the card and in the list's stage badge.
  reason?: string;
  // The stage a lost deal came from, for Reopen.
  reopenStage?: DealStage;
  // Not shown; the filter drawer's Lead Source and Deal Type filter by them.
  source: DealSource;
  types: DealType[];
};

// Column dot / progress bar colour, the card's extra classes and the list's stage badge.
export const DEAL_STAGES: {
  stage: DealStage;
  color: string;
  // The card's probability text colour.
  probText: string;
  card: string;
  badge: string;
  badgeIcon: string;
}[] = [
  {
    stage: "New",
    color: "u-background-color-neutral-400",
    probText: "u-color-text-tertiary",
    card: "",
    badge: "badge-neutral",
    badgeIcon: "icon-inbox",
  },
  {
    stage: "Qualified",
    color: "bg-[var(--color-info-500)]",
    probText: "text-[var(--color-info-600)]",
    card: "",
    badge: "badge-info",
    badgeIcon: "icon-search-check",
  },
  {
    stage: "Proposal",
    color: "bg-[var(--color-accent-500)]",
    probText: "text-[var(--color-accent-600)]",
    card: "",
    badge: "badge-accent",
    badgeIcon: "icon-file-text",
  },
  {
    stage: "Negotiation",
    color: "bg-[var(--color-warning-500)]",
    probText: "u-color-color-warning-600",
    card: " u-border-color-color-warning-200",
    badge: "badge-warning",
    badgeIcon: "icon-handshake",
  },
  {
    stage: "Won",
    color: "bg-[var(--color-success-500)]",
    probText: "u-color-text-tertiary",
    card: " u-border-color-color-success-200",
    badge: "badge-success",
    badgeIcon: "icon-check",
  },
  {
    stage: "Lost",
    color: "bg-[var(--color-danger-500)]",
    probText: "u-color-text-tertiary",
    card: " !opacity-70",
    badge: "badge-danger",
    badgeIcon: "icon-x",
  },
];
export const STAGE_NAMES = DEAL_STAGES.map((stage) => stage.stage);
export const OPEN_STAGES: DealStage[] = ["New", "Qualified", "Proposal", "Negotiation", "Won"];

export const OWNER_AVATAR: Record<string, string> = {
  "Marco Diaz": "avatar-12",
  "Priya Sharma": "avatar-03",
  "Wei Chen": "avatar-21",
  "Sofia Rossi": "avatar-08",
  "Emily Watson": "avatar-05",
};
export const OWNERS = Object.keys(OWNER_AVATAR);

export const DEALS: Deal[] = [
  {
    id: "deal-01",
    name: "Northwind – POS Rollout",
    company: "Northwind Corp",
    value: 42000,
    stage: "New",
    probability: 20,
    close: "2026-08-04",
    owner: "Marco Diaz",
    avatar: "avatar-12",
    source: "Referral",
    types: ["New Business"],
  },
  {
    id: "deal-02",
    name: "Vantage – Annual License",
    company: "Vantage Retail",
    value: 18400,
    stage: "New",
    probability: 15,
    close: "2026-08-11",
    owner: "Priya Sharma",
    avatar: "avatar-03",
    source: "Website",
    types: ["Renewal"],
  },
  {
    id: "deal-03",
    name: "Harbor – Trial Signup",
    company: "Harbor Freight",
    value: 9200,
    stage: "New",
    probability: 10,
    close: "2026-08-18",
    owner: "Sofia Rossi",
    avatar: "avatar-08",
    source: "Website",
    types: ["New Business"],
  },
  {
    id: "deal-04",
    name: "Orbit – Fleet Contract",
    company: "Orbit Logistics",
    value: 96000,
    stage: "Qualified",
    probability: 35,
    close: "2026-08-06",
    owner: "Wei Chen",
    avatar: "avatar-21",
    source: "Cold Outreach",
    types: ["Enterprise"],
  },
  {
    id: "deal-05",
    name: "BrightPath – Onboarding",
    company: "BrightPath Inc",
    value: 27800,
    stage: "Qualified",
    probability: 30,
    close: "2026-08-09",
    owner: "Marco Diaz",
    avatar: "avatar-12",
    source: "Partner",
    types: ["New Business"],
  },
  {
    id: "deal-06",
    name: "Meridian – Multi-site Rollout",
    company: "Meridian Group",
    value: 314000,
    stage: "Qualified",
    probability: 35,
    close: "2026-08-22",
    owner: "Wei Chen",
    avatar: "avatar-19",
    source: "Referral",
    types: ["New Business", "Enterprise"],
  },
  {
    id: "deal-07",
    name: "Solace – Platform Migration",
    company: "Solace Health",
    value: 184000,
    stage: "Proposal",
    probability: 60,
    close: "2026-07-31",
    owner: "Emily Watson",
    avatar: "avatar-05",
    source: "Partner",
    types: ["Enterprise"],
  },
  {
    id: "deal-08",
    name: "Aster – Support Renewal",
    company: "Aster Health",
    value: 65000,
    stage: "Proposal",
    probability: 40,
    close: "2026-08-02",
    owner: "Priya Sharma",
    avatar: "avatar-24",
    source: "Referral",
    types: ["Renewal"],
  },
  {
    id: "deal-09",
    name: "Falcon – Enterprise Deal",
    company: "Falcon Freight",
    value: 212000,
    stage: "Negotiation",
    probability: 75,
    close: "2026-07-29",
    owner: "Marco Diaz",
    avatar: "avatar-15",
    source: "Cold Outreach",
    types: ["Enterprise"],
  },
  {
    id: "deal-10",
    name: "Cascade – Renewal + Upsell",
    company: "Cascade Retail",
    value: 135000,
    stage: "Negotiation",
    probability: 70,
    close: "2026-08-01",
    owner: "Sofia Rossi",
    avatar: "avatar-27",
    source: "Website",
    types: ["Renewal", "Upsell"],
  },
  {
    id: "deal-11",
    name: "Zenith – Full Suite",
    company: "Zenith Retail",
    value: 96400,
    stage: "Won",
    probability: 100,
    close: "2026-07-15",
    owner: "Wei Chen",
    avatar: "avatar-21",
    source: "Partner",
    types: ["Upsell"],
  },
  {
    id: "deal-12",
    name: "Porter – Standard Plan",
    company: "Porter & Co",
    value: 45600,
    stage: "Won",
    probability: 100,
    close: "2026-07-10",
    owner: "Emily Watson",
    avatar: "avatar-25",
    source: "Website",
    types: ["New Business"],
  },
  {
    id: "deal-13",
    name: "Dune – Trial License",
    company: "Dune Analytics",
    value: 96000,
    stage: "Lost",
    probability: 0,
    close: "2026-07-08",
    owner: "Priya Sharma",
    avatar: "avatar-16",
    reason: "Budget cut",
    source: "Cold Outreach",
    types: ["New Business"],
  },
  {
    id: "deal-14",
    name: "Ridgeline – Pilot Program",
    company: "Ridgeline Co",
    value: 41000,
    stage: "Lost",
    probability: 0,
    close: "2026-07-05",
    owner: "Sofia Rossi",
    avatar: "avatar-08",
    reason: "Went with competitor",
    source: "Referral",
    types: ["New Business"],
  },
];

export const DEAL_FILTERS = {
  checks: { Stage: { options: STAGE_NAMES, initial: ["New", "Won"] } },
  selects: {
    owner: { options: ["All Owners", ...OWNERS] },
    source: { options: ["All Sources", "Referral", "Website", "Cold Outreach", "Partner"] },
  },
  ranges: { value: { min: 0, max: 325000, prefix: "$" } },
  tags: { options: ["New Business", "Renewal", "Upsell", "Enterprise"], initial: ["New Business"] },
};

export const TOOLBAR_OWNERS = ["Owner: All", ...OWNERS];
// The Add Deal form's stages and owners ("Qualification" is Qualified, "Closed Won" is Won).
export const ADD_DEAL_STAGES: Record<string, DealStage> = {
  Qualification: "Qualified",
  Proposal: "Proposal",
  Negotiation: "Negotiation",
  "Closed Won": "Won",
};
export const ADD_DEAL_OWNERS = ["Marco Diaz", "Priya Sharma"];
// A new deal's probability per stage.
export const STAGE_PROBABILITY: Record<DealStage, number> = {
  New: 10,
  Qualified: 30,
  Proposal: 50,
  Negotiation: 70,
  Won: 100,
  Lost: 0,
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const parts = (iso: string) => iso.split("-").map(Number);
// "Aug 04" on the cards, "Aug 04, 2026" in the list.
export const formatCardDate = (iso: string | null) => {
  if (!iso) return "—";
  const [, month, day] = parts(iso);
  return `${MONTHS[month - 1]} ${String(day).padStart(2, "0")}`;
};
export const formatListDate = (iso: string | null) => (iso ? `${formatCardDate(iso)}, ${parts(iso)[0]}` : "—");
export const isoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
export const toDate = (iso: string | null) => {
  if (!iso) return null;
  const [year, month, day] = parts(iso);
  return new Date(year, month - 1, day);
};

export const formatMoney = (value: number) => `$${value.toLocaleString("en-US")}`;
// The column totals: "$69.6K", "$249K", "$1.84M".
export const formatStageTotal = (value: number) => {
  if (value === 0) return "$0";
  if (value >= 1_000_000) return `$${Number((value / 1_000_000).toFixed(2))}M`;
  return `$${Number((value / 1000).toFixed(1))}K`;
};
export const dealSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
// "Northwind Corp — Enterprise Plan" → "Northwind Corp".
export const companyFromName = (name: string) => name.split(/\s+[–—-]\s+/)[0];
