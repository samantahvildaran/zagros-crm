export type Backlink = {
  source: string;
  target: string;
  anchor: string;
  type: string;
  typeBadge: string;
  rating: string;
  firstSeen: string;
};

export const BACKLINKS: Backlink[] = [
  {
    source: "techcrunch.com",
    target: "/templates/admin-dashboard",
    anchor: "\"best admin templates\"",
    type: "Dofollow",
    typeBadge: "badge-success",
    rating: "91",
    firstSeen: "Feb 12, 2026",
  },
  {
    source: "smashingmagazine.com",
    target: "/blog/tailwind-ui-kits",
    anchor: "\"Radasoft\"",
    type: "Dofollow",
    typeBadge: "badge-success",
    rating: "87",
    firstSeen: "Mar 4, 2026",
  },
  {
    source: "producthunt.com",
    target: "/",
    anchor: "\"dreamsadmin.com\"",
    type: "Nofollow",
    typeBadge: "badge-neutral",
    rating: "78",
    firstSeen: "Apr 22, 2026",
  },
  {
    source: "medium.com",
    target: "/blog/free-ui-kits",
    anchor: "\"admin dashboard template\"",
    type: "Dofollow",
    typeBadge: "badge-success",
    rating: "83",
    firstSeen: "May 3, 2026",
  },
  {
    source: "hackernoon.com",
    target: "/reviews/tailwind-templates",
    anchor: "\"Radasoft UI Kit\"",
    type: "Nofollow",
    typeBadge: "badge-neutral",
    rating: "71",
    firstSeen: "May 18, 2026",
  },
  {
    source: "dev.to",
    target: "/posts/best-admin-panels-2026",
    anchor: "\"dreamsadmin\"",
    type: "Dofollow",
    typeBadge: "badge-success",
    rating: "68",
    firstSeen: "Jun 2, 2026",
  },
  {
    source: "reddit.com",
    target: "/r/webdev/comments/admin_templates",
    anchor: "\"this looks great\"",
    type: "Nofollow",
    typeBadge: "badge-neutral",
    rating: "92",
    firstSeen: "Jun 15, 2026",
  },
  {
    source: "css-tricks.com",
    target: "/roundups/tailwind-admin-panels",
    anchor: "\"Radasoft Template\"",
    type: "Dofollow",
    typeBadge: "badge-success",
    rating: "79",
    firstSeen: "Jun 29, 2026",
  },
  {
    source: "indiehackers.com",
    target: "/product/dreams-admin",
    anchor: "\"check this out\"",
    type: "Nofollow",
    typeBadge: "badge-neutral",
    rating: "64",
    firstSeen: "Jul 8, 2026",
  },
  {
    source: "webdesignerdepot.com",
    target: "/inspiration/dashboard-uis",
    anchor: "\"best admin dashboards\"",
    type: "Dofollow",
    typeBadge: "badge-success",
    rating: "74",
    firstSeen: "Jul 17, 2026",
  },
];

export const LINK_TYPES = ["Dofollow", "Nofollow"];
export const LINK_STATUSES = ["Active", "Lost"];
export const FIRST_SEEN_WINDOWS = [
  "Any Time",
  "Last 7 Days",
  "Last 30 Days",
  "Last 90 Days",
];

export const ratingOf = (backlink: Backlink) => Number(backlink.rating) || 0;

export const BACKLINK_FILTERS = {
  checks: {
    "Link Type": { options: LINK_TYPES, initial: ["Dofollow"] },
    "Link Status": { options: LINK_STATUSES, initial: ["Active"] },
  },
  selects: { firstSeen: { options: FIRST_SEEN_WINDOWS } },
  ranges: { rating: { min: 0, max: 100 } },
  tags: { options: [], initial: [] },
};

export type BacklinkCard = {
  source: string;
  rating: string;
  // Tint of the "DR" chip.
  chip: string;
  type: string;
  typeBadge: string;
  anchor: string;
  target: string;
};

export const BACKLINK_CARDS: BacklinkCard[] = [
  {
    source: "techcrunch.com",
    rating: "91",
    chip: "bg-success-soft",
    type: "Dofollow",
    typeBadge: "badge-success",
    anchor: '"best admin templates"',
    target: "/templates/admin-dashboard",
  },
  {
    source: "smashingmagazine.com",
    rating: "87",
    chip: "bg-success-soft",
    type: "Dofollow",
    typeBadge: "badge-success",
    anchor: '"Radasoft"',
    target: "/blog/tailwind-ui-kits",
  },
  {
    source: "producthunt.com",
    rating: "78",
    chip: "bg-warning-soft",
    type: "Nofollow",
    typeBadge: "badge-neutral",
    anchor: '"dreamsadmin.com"',
    target: "/",
  },
  {
    source: "designmodo.com",
    rating: "64",
    chip: "bg-warning-soft",
    type: "Dofollow",
    typeBadge: "badge-success",
    anchor: '"UI kit roundup"',
    target: "/resources",
  },
  {
    source: "spammy-directory.net",
    rating: "12",
    chip: "bg-danger-soft",
    type: "Toxic",
    typeBadge: "badge-danger",
    anchor: '"click here"',
    target: "/",
  },
  {
    source: "hacker-news.ycombinator.com",
    rating: "93",
    chip: "bg-success-soft",
    type: "Dofollow",
    typeBadge: "badge-success",
    anchor: '"Show HN"',
    target: "/",
  },
];

export const DOMAIN_RATING_BANDS = [
  { label: "DR 80–100", count: "64", width: "w-[22%]", bar: "bg-[var(--color-success-500)]" },
  { label: "DR 50–79", count: "218", width: "w-[58%]", bar: "bg-[var(--color-primary-500)]" },
  { label: "DR 20–49", count: "246", width: "w-[64%]", bar: "bg-[var(--color-warning-500)]" },
  { label: "DR 0–19", count: "84", width: "w-[26%]", bar: "bg-[var(--color-danger-500)]" },
];

export const TLD_BREAKDOWN = [
  { label: ".com", count: "418" },
  { label: ".org", count: "96" },
  { label: ".io", count: "62" },
  { label: "Other", count: "36" },
];

export type ReferringDomain = {
  domain: string;
  rating: string;
  backlinks: string;
  firstSeen: string;
};

export const REFERRING_DOMAINS: ReferringDomain[] = [
  { domain: "techcrunch.com", rating: "91", backlinks: "3", firstSeen: "Feb 12, 2026" },
  { domain: "smashingmagazine.com", rating: "87", backlinks: "1", firstSeen: "Mar 4, 2026" },
  { domain: "hacker-news.ycombinator.com", rating: "93", backlinks: "1", firstSeen: "Jan 30, 2026" },
  { domain: "designmodo.com", rating: "64", backlinks: "2", firstSeen: "May 8, 2026" },
  { domain: "producthunt.com", rating: "78", backlinks: "1", firstSeen: "Apr 22, 2026" },
];

export const ANCHOR_KPIS = [
  {
    chip: "icon-chip is-primary size-9",
    icon: "icon-link",
    trendIcon: "icon-trending-up",
    trendClass: "text-[var(--color-success-600)]",
    trend: "4.8%",
    value: "2,842",
    caption: "Total Backlinks · +130 this month",
  },
  {
    chip: "icon-chip is-info size-9",
    icon: "icon-tag",
    trendIcon: "icon-trending-up",
    trendClass: "text-[var(--color-success-600)]",
    trend: "2.1%",
    value: "186",
    caption: "Unique Anchor Texts · 12 new",
  },
  {
    chip: "icon-chip is-success size-9",
    icon: "icon-badge-check",
    trendIcon: "icon-trending-up",
    trendClass: "text-[var(--color-success-600)]",
    trend: "1.4%",
    value: "29.6%",
    caption: "Branded Share · healthy range",
  },
  {
    chip: "grid place-items-center size-9 rounded-lg bg-[var(--color-warning-100)] text-[var(--color-warning-700)]",
    icon: "icon-triangle-alert",
    trendIcon: "icon-trending-down",
    trendClass: "text-[var(--color-danger-600)]",
    trend: "0.6%",
    value: "10.5%",
    caption: "Generic / “Click Here” · improving",
  },
];

export const ANCHOR_CLOUD = [
  { text: "Radasoft", className: "font-bold text-[26px] text-[var(--color-primary-600)]" },
  { text: "admin dashboard template", className: "font-semibold text-[20px] text-[var(--color-primary-500)]" },
  { text: "dreamsadmin.com", className: "font-medium text-[16px] text-[var(--text-secondary)]" },
  { text: "best admin templates", className: "font-medium text-[14px] text-[var(--text-tertiary)]" },
  { text: "click here", className: "font-medium u-font-size-13px_color-text-tertiary" },
  { text: "UI kit roundup", className: "font-medium text-[15px] text-[var(--text-secondary)]" },
  { text: "this admin panel", className: "font-medium u-font-size-12px_color-text-tertiary" },
  { text: "react tailwind template", className: "font-medium u-font-size-13px_color-text-tertiary" },
  { text: "source", className: "font-medium text-[11px] text-[var(--text-tertiary)]" },
  { text: "learn more", className: "font-medium u-font-size-12px_color-text-tertiary" },
];

export const FASTEST_GROWING_ANCHORS = [
  { text: "admin dashboard template", delta: "+38 links", up: true },
  { text: "react tailwind template", delta: "+24 links", up: true },
  { text: "UI kit roundup", delta: "+17 links", up: true },
  { text: "click here", delta: "-6 links", up: false },
];

export const ANCHOR_TYPE_DISTRIBUTION = [
  { label: "Branded", dot: "bg-[var(--color-primary-600)]", links: "842 links", share: "29.6%" },
  { label: "Exact / Partial Match", dot: "bg-[var(--color-info-500)]", links: "700 links", share: "24.6%" },
  { label: "URL / Naked Link", dot: "bg-[var(--color-neutral-400)]", links: "611 links", share: "21.5%" },
  { label: "Generic", dot: "bg-[var(--color-warning-500)]", links: "298 links", share: "10.5%" },
  { label: "Other", dot: "bg-[var(--color-accent-500)]", links: "391 links", share: "13.8%" },
];

export type AnchorRow = {
  anchor: string;
  type: string;
  typeBadge: string;
  backlinks: string;
  share: string;
};

export const ANCHOR_ROWS: AnchorRow[] = [
  { anchor: "Radasoft", type: "Branded", typeBadge: "badge-primary", backlinks: "842", share: "29.6%" },
  { anchor: "admin dashboard template", type: "Exact Match", typeBadge: "badge-info", backlinks: "486", share: "17.1%" },
  { anchor: "dreamsadmin.com", type: "URL", typeBadge: "badge-neutral", backlinks: "612", share: "21.5%" },
  { anchor: "click here", type: "Generic", typeBadge: "badge-warning", backlinks: "298", share: "10.5%" },
  { anchor: "best admin templates", type: "Partial Match", typeBadge: "badge-info", backlinks: "214", share: "7.5%" },
  { anchor: "source", type: "Generic", typeBadge: "badge-warning", backlinks: "168", share: "5.9%" },
  { anchor: "UI kit roundup", type: "Naked Link", typeBadge: "badge-neutral", backlinks: "124", share: "4.4%" },
  { anchor: "react tailwind template", type: "Partial Match", typeBadge: "badge-info", backlinks: "96", share: "3.4%" },
  { anchor: "this admin panel", type: "Generic", typeBadge: "badge-warning", backlinks: "78", share: "2.7%" },
  { anchor: "learn more", type: "Generic", typeBadge: "badge-warning", backlinks: "62", share: "2.2%" },
  { anchor: "dreamsadmin.com/pricing", type: "URL", typeBadge: "badge-neutral", backlinks: "54", share: "1.9%" },
];
