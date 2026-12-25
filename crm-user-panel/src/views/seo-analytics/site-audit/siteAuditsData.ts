export type HealthCard = {
  domain: string;
  score: string;
  label: string;
  ring: string;
};

export const HEALTH_CARDS: HealthCard[] = [
  {
    domain: "dreamsadmin.com",
    score: "87",
    label: "Good",
    ring: "bg-[conic-gradient(var(--color-success-500)_0%_87%,var(--surface-sunken)_87%_100%)]",
  },
  {
    domain: "dreamserp.com",
    score: "64",
    label: "Needs Work",
    ring: "bg-[conic-gradient(var(--color-warning-500)_0%_64%,var(--surface-sunken)_64%_100%)]",
  },
  {
    domain: "dreamshotel.com",
    score: "38",
    label: "Critical",
    ring: "bg-[conic-gradient(var(--color-danger-500)_0%_38%,var(--surface-sunken)_38%_100%)]",
  },
];

export type SiteAudit = {
  name: string;
  domain: string;
  pages: string;
  errors: string;
  warnings: string;
  score: string;
  scoreClass: string;
  runDate: string;
};

export const SITE_AUDITS: SiteAudit[] = [
  { name: "Weekly Crawl #48", domain: "dreamsadmin.com", pages: "312", errors: "6", warnings: "24", score: "87", scoreClass: "u-color-color-success-600", runDate: "Jul 21, 2026" },
  { name: "Weekly Crawl #47", domain: "dreamserp.com", pages: "198", errors: "18", warnings: "42", score: "64", scoreClass: "u-color-color-warning-600", runDate: "Jul 20, 2026" },
  { name: "Initial Crawl", domain: "dreamshotel.com", pages: "86", errors: "41", warnings: "67", score: "38", scoreClass: "u-color-color-danger-600", runDate: "Jul 15, 2026" },
  { name: "Weekly Crawl #46", domain: "dreamsadmin.com", pages: "305", errors: "9", warnings: "29", score: "83", scoreClass: "u-color-color-success-600", runDate: "Jul 14, 2026" },
  { name: "Weekly Crawl #45", domain: "dreamserp.com", pages: "190", errors: "22", warnings: "48", score: "59", scoreClass: "u-color-color-warning-600", runDate: "Jul 13, 2026" },
  { name: "Post-Migration Crawl", domain: "dreamshotel.com", pages: "92", errors: "33", warnings: "58", score: "44", scoreClass: "u-color-color-danger-600", runDate: "Jul 8, 2026" },
  { name: "Weekly Crawl #44", domain: "dreamsadmin.com", pages: "298", errors: "11", warnings: "31", score: "81", scoreClass: "u-color-color-success-600", runDate: "Jul 7, 2026" },
  { name: "Weekly Crawl #43", domain: "dreamserp.com", pages: "184", errors: "15", warnings: "39", score: "68", scoreClass: "u-color-color-warning-600", runDate: "Jul 6, 2026" },
  { name: "Weekly Crawl #42", domain: "dreamsadmin.com", pages: "290", errors: "14", warnings: "35", score: "79", scoreClass: "u-color-color-success-600", runDate: "Jun 30, 2026" },
  { name: "Baseline Crawl", domain: "dreamshotel.com", pages: "78", errors: "47", warnings: "71", score: "31", scoreClass: "u-color-color-danger-600", runDate: "Jun 24, 2026" },
];

export const AUDIT_DOMAINS = [
  "dreamsadmin.com",
  "dreamserp.com",
  "dreamshotel.com",
];

export const HEALTH_BANDS = ["Good", "Needs Work", "Critical"];

export const RUN_DATE_WINDOWS = [
  "Any Time",
  "Last 7 Days",
  "Last 30 Days",
  "Last 90 Days",
];

export const healthBandOf = (audit: SiteAudit) => {
  const score = Number(audit.score);
  if (score >= 75) return "Good";
  if (score >= 50) return "Needs Work";
  return "Critical";
};

export const SITE_AUDIT_FILTERS = {
  checks: {
    Domain: { options: AUDIT_DOMAINS, initial: ["dreamsadmin.com", "dreamserp.com"] },
    "Health Score": { options: HEALTH_BANDS, initial: ["Good"] },
  },
  selects: { runDate: { options: RUN_DATE_WINDOWS } },
};

export const CRAWL_DEPTHS = ["Unlimited", "5 levels", "3 levels"];

export const AUDIT_CHECKS = [
  { label: "Broken Links", defaultOn: true },
  { label: "Meta Tags", defaultOn: true },
  { label: "Image Alt Text", defaultOn: true },
  { label: "Page Speed", defaultOn: true },
  { label: "Accessibility", defaultOn: false },
  { label: "Structured Data", defaultOn: false },
];
