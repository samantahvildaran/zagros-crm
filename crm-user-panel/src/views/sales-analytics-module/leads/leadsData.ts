import type { KanbanColumn } from "../../../hooks/useKanban";

export type LeadStage = "Not Contacted" | "Contacted" | "Closed" | "Lost";

export type Lead = {
  id: string;
  name: string;
  // Avatar file (assets/img/avatar/<avatar>.jpg); leads added on the page show initials.
  avatar?: string;
  value: number;
  // Full cards list the contact details and the View / Share / Delete footer; compact cards show the value
  // only.
  contact?: { email?: string; phone?: string; location?: string };
  // Not shown on the card; the toolbar and the filter drawer filter by them.
  source: "Organic" | "Referral" | "Paid Ads" | "Event";
  owner: string;
  priority: "Hot" | "Warm" | "Cold";
};

export const LEAD_STAGES: { stage: LeadStage; color: string }[] = [
  { stage: "Not Contacted", color: "u-background-color-info-500" },
  { stage: "Contacted", color: "u-background-color-warning-500" },
  { stage: "Closed", color: "u-background-color-success-500" },
  { stage: "Lost", color: "u-background-color-danger-500" },
];

// The drawer's Lead Status options, one per column.
export const STAGE_STATUS: Record<LeadStage, string> = {
  "Not Contacted": "New",
  Contacted: "Contacted",
  Closed: "Qualified",
  Lost: "Unqualified",
};

const lead = (
  id: string,
  name: string,
  value: number,
  source: Lead["source"],
  owner: string,
  priority: Lead["priority"],
  contact?: Lead["contact"],
): Lead => ({ id, name, avatar: `avatar-${id.slice(-2)}`, value, source, owner, priority, contact });

export const LEAD_COLUMNS: KanbanColumn<Lead>[] = [
  {
    stage: "Not Contacted",
    cards: [
      lead("lead-01", "Linda Park", 9600, "Organic", "Marco Diaz", "Warm", {
        email: "linda.park@example.com",
        phone: "+1 17392-84021",
        location: "Chicago, United States",
      }),
      lead("lead-02", "Wizosk Kim", 18000, "Referral", "Priya Sharma", "Cold"),
      lead("lead-03", "Derek Simmons", 14200, "Paid Ads", "Unassigned", "Warm", {
        email: "derek.simmons@example.com",
        phone: "+1 15582-40917",
        location: "Denver, United States",
      }),
      lead("lead-04", "Ava Thornton", 22500, "Event", "Wei Chen", "Hot", {
        email: "ava.thornton@example.com",
        phone: "+1 13390-72244",
        location: "Austin, United States",
      }),
    ],
  },
  {
    stage: "Contacted",
    cards: [
      lead("lead-05", "Renee Foster", 18400, "Referral", "Marco Diaz", "Hot", {
        email: "renee.foster@example.com",
        phone: "+1 12445-47878",
        location: "New York, United States",
      }),
      lead("lead-06", "Carlos Mendez", 27800, "Organic", "Sofia Rossi", "Hot", {
        email: "carlos.mendez@example.com",
        phone: "+1 17839-93617",
        location: "Dallas, United States",
      }),
      lead("lead-07", "Priya Anand", 12600, "Paid Ads", "Priya Sharma", "Warm"),
      lead("lead-08", "Julian Cross", 31000, "Event", "James Miller", "Hot", {
        email: "julian.cross@example.com",
        phone: "+1 16620-58813",
        location: "Seattle, United States",
      }),
    ],
  },
  {
    stage: "Closed",
    cards: [
      lead("lead-09", "Tom Baxter", 42000, "Referral", "Marco Diaz", "Hot", {
        email: "tom.baxter@example.com",
        phone: "+1 89351-90346",
        location: "Chester, United States",
      }),
      lead("lead-10", "Walter Reyes", 9000, "Organic", "Priya Sharma", "Cold"),
      lead("lead-11", "Marcus Webb", 28500, "Paid Ads", "Wei Chen", "Warm", {
        email: "marcus.webb@example.com",
        phone: "+1 14471-20956",
        location: "Miami, United States",
      }),
      lead("lead-12", "Lena Brooks", 15750, "Organic", "Unassigned", "Warm"),
    ],
  },
  {
    stage: "Lost",
    cards: [
      lead("lead-13", "Nora Whitfield", 5200, "Event", "Sofia Rossi", "Cold", {
        email: "nora.whitfield@example.com",
        phone: "+1 17173-58201",
        location: "Manchester, United Kingdom",
      }),
      lead("lead-14", "Derek Ortiz", 11400, "Paid Ads", "James Miller", "Cold"),
      lead("lead-15", "Sofia Reyes", 7800, "Referral", "Unassigned", "Cold", {
        email: "sofia.reyes@example.com",
        phone: "+1 18847-63302",
        location: "Phoenix, United States",
      }),
    ],
  },
];

export const LEAD_FILTERS = {
  checks: {
    Status: { options: ["New", "Contacted", "Qualified", "Unqualified"], initial: ["New", "Unqualified"] },
  },
  selects: {
    source: { options: ["All Sources", "Organic", "Referral", "Paid Ads", "Event"] },
    owner: {
      options: ["All Owners", "Marco Diaz", "Priya Sharma", "Wei Chen", "Sofia Rossi", "James Miller", "Unassigned"],
    },
  },
  ranges: { value: { min: 0, max: 50000, prefix: "$", initial: [0, 32500] as [number, number] } },
  tags: { options: ["Hot", "Warm", "Cold"], initial: ["Hot"] },
};

export const TOOLBAR_SOURCES = LEAD_FILTERS.selects.source.options;
export const TOOLBAR_OWNERS = ["All Owners", "Marco Diaz", "Priya Sharma", "Unassigned"];
// The Add Lead form's options ("Organic Search" is the Organic source).
export const ADD_LEAD_SOURCES = ["Organic Search", "Paid Ads", "Referral", "Event"];
export const ADD_LEAD_OWNERS = ["Marco Diaz", "Priya Sharma", "Unassigned"];

export const formatLeadValue = (value: number) => `$${value.toLocaleString("en-US")}`;
export const leadSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
