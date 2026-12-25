export const TRAFFIC_KPIS = [
  {
    label: "Sessions",
    value: "128.4K",
    delta: "+12.4% vs prior",
    deltaClass: "u-color-color-success-600",
    icon: "icon-activity",
    chip: "bg-[color-mix(in_oklab,var(--color-primary-500)_14%,transparent)] text-[var(--color-primary-600)]",
  },
  {
    label: "Users",
    value: "92.1K",
    delta: "+8.1% vs prior",
    deltaClass: "u-color-color-success-600",
    icon: "icon-users",
    chip: "bg-[color-mix(in_oklab,var(--color-info-500)_14%,transparent)] text-[var(--color-info-600,_var(--color-info-500))]",
  },
  {
    label: "Bounce Rate",
    value: "42.8%",
    delta: "+2.1% vs prior",
    deltaClass: "u-color-color-danger-600",
    icon: "icon-arrow-up-right",
    chip: "bg-[color-mix(in_oklab,var(--color-danger-500)_14%,transparent)] text-[var(--color-danger-600)]",
  },
  {
    label: "Avg. Session",
    value: "3m 24s",
    delta: "+0.4% vs prior",
    deltaClass: "u-color-color-success-600",
    icon: "icon-clock",
    chip: "bg-[color-mix(in_oklab,var(--color-accent-500)_14%,transparent)] text-[var(--color-accent-600)]",
  },
];

export const TIME_RANGES = ["7D", "30D", "90D"];

export const TOP_ACTIVE_PAGES = [
  { page: "/pricing", visitors: "64" },
  { page: "/", visitors: "51" },
  { page: "/blog/tailwind-ui-kits", visitors: "33" },
  { page: "/templates/admin-dashboard", visitors: "22" },
];

export type LandingPage = {
  page: string;
  sessions: string;
  bounceRate: string;
  avgTime: string;
};

export const LANDING_PAGES: LandingPage[] = [
  { page: "/", sessions: "18,420", bounceRate: "38.2%", avgTime: "2m 14s" },
  { page: "/pricing", sessions: "9,840", bounceRate: "44.6%", avgTime: "1m 48s" },
  { page: "/features", sessions: "7,210", bounceRate: "41.0%", avgTime: "2m 02s" },
  { page: "/blog/tailwind-ui-kits", sessions: "5,680", bounceRate: "52.4%", avgTime: "3m 10s" },
  { page: "/templates/admin-dashboard", sessions: "4,320", bounceRate: "36.8%", avgTime: "2m 40s" },
];

export type OverviewReferrer = {
  source: string;
  sessions: string;
  bounceRate: string;
  conversions: string;
};

export const OVERVIEW_REFERRERS: OverviewReferrer[] = [
  { source: "google.com", sessions: "48,200", bounceRate: "38.2%", conversions: "1,840" },
  { source: "twitter.com", sessions: "12,840", bounceRate: "44.6%", conversions: "312" },
  { source: "producthunt.com", sessions: "8,120", bounceRate: "29.1%", conversions: "486" },
  { source: "linkedin.com", sessions: "5,930", bounceRate: "33.4%", conversions: "204" },
  { source: "newsletter.dreamsadmin.com", sessions: "3,410", bounceRate: "21.8%", conversions: "288" },
];

export const SOURCE_CHANNELS = [
  {
    name: "Organic Search",
    sessions: "54,280 sessions",
    share: "42.3% of total traffic",
    chip: "is-success",
    icon: "icon-search",
    width: "w-[42%]",
    bar: "bg-[var(--color-success-500)]",
  },
  {
    name: "Social",
    sessions: "21,040 sessions",
    share: "16.4% of total traffic",
    chip: "is-info",
    icon: "icon-share-2",
    width: "w-[16%]",
    bar: "bg-[var(--color-info-500)]",
  },
  {
    name: "Referral",
    sessions: "14,860 sessions",
    share: "11.6% of total traffic",
    chip: "is-warning",
    icon: "icon-globe",
    width: "w-[12%]",
    bar: "bg-[var(--color-warning-500)]",
  },
];

export const TOP_REFERRERS = [
  { source: "google.com", sessions: "48,200", bounceRate: "38.2%" },
  { source: "twitter.com", sessions: "12,840", bounceRate: "44.6%" },
  { source: "producthunt.com", sessions: "8,120", bounceRate: "29.1%" },
];

export const SYNC_DESTINATIONS = [
  "Mailchimp",
  "Meta Ads",
  "Google Ads",
  "Twilio SMS",
];

export const EXPORT_FORMATS = ["CSV", "XLSX", "JSON"];

export const SEGMENT_STATS = [
  { chip: "is-primary", icon: "icon-users", value: "18,420", valueClass: "", label: "Audience Size" },
  { chip: "is-success", icon: "icon-trending-up", value: "+12.4%", valueClass: "u-color-color-success-600", label: "Growth (30d)" },
  { chip: "is-info", icon: "icon-activity", value: "38.6%", valueClass: "", label: "Engagement Rate" },
  { chip: "is-accent", icon: "icon-wallet", value: "$142", valueClass: "", label: "Avg. LTV" },
  { chip: "is-neutral", icon: "icon-radio", value: "4", valueClass: "u-color-color-primary-600", label: "Active Channels" },
];

export const SEGMENT_CONDITIONS = [
  { icon: "icon-smartphone", field: "Device Category", operator: "equals", value: "Mobile", tag: "Device" },
  { icon: "icon-repeat", field: "Visitor Type", operator: "equals", value: "Returning", tag: "Behavior" },
  { icon: "icon-clock", field: "Sessions in last 30 days", operator: "greater than", value: "2", tag: "Engagement" },
  { icon: "icon-shopping-cart", field: "Purchased", operator: "in the last", value: "90 days", tag: "Commerce" },
];

export type DemographicGroup = {
  title: string;
  bar: string;
  rows: { label: string; share: string; width: string }[];
};

export const DEMOGRAPHICS: DemographicGroup[] = [
  {
    title: "Age Range",
    bar: "u-background-color-primary-500",
    rows: [
      { label: "18–24", share: "22%", width: "w-[22%]" },
      { label: "25–34", share: "38%", width: "w-[38%]" },
      { label: "35–44", share: "24%", width: "w-[24%]" },
      { label: "45+", share: "16%", width: "w-[16%]" },
    ],
  },
  {
    title: "Gender",
    bar: "u-background-color-accent-400",
    rows: [
      { label: "Female", share: "54%", width: "w-[54%]" },
      { label: "Male", share: "42%", width: "w-[42%]" },
      { label: "Undisclosed", share: "4%", width: "w-[4%]" },
    ],
  },
  {
    title: "Top Geography",
    bar: "u-background-color-primary-500",
    rows: [
      { label: "United States", share: "42%", width: "w-[42%]" },
      { label: "United Kingdom", share: "18%", width: "w-[18%]" },
      { label: "India", share: "14%", width: "w-[14%]" },
    ],
  },
  {
    title: "Device",
    bar: "u-background-color-success-500",
    rows: [
      { label: "Mobile", share: "100%", width: "w-[100%]" },
      { label: "iOS", share: "61%", width: "w-[61%]" },
      { label: "Android", share: "39%", width: "w-[39%]" },
    ],
  },
];

export const CONNECTED_CAMPAIGNS = [
  { chip: "is-info", icon: "icon-mail", name: "Win-Back — Mobile Loyalty Push", meta: "Email · Sent to 18,420 · Opened 46.2%", badge: "badge-success", status: "Live" },
  { chip: "is-primary", icon: "icon-target", name: "Retarget — App Install Boost", meta: "Meta Ads · Reach 12,880 · CTR 2.8%", badge: "badge-success", status: "Live" },
  { chip: "is-neutral", icon: "icon-search", name: "Search Remarketing — Q3", meta: "Google Ads · Reach 9,140 · CTR 1.9%", badge: "badge-warning", status: "Paused" },
];

export const SAMPLE_MEMBERS = [
  { name: "Priya Sharma", avatar: "assets/img/avatar/avatar-03.jpg", meta: "6 sessions · Last active 2 hours ago", ltv: "$186 LTV" },
  { name: "Jonas Keller", avatar: "assets/img/avatar/avatar-05.jpg", meta: "4 sessions · Last active 6 hours ago", ltv: "$94 LTV" },
  { name: "Marcus Lee", avatar: "assets/img/avatar/avatar-08.jpg", meta: "9 sessions · Last active 1 day ago", ltv: "$212 LTV" },
  { name: "Amelia Hart", avatar: "assets/img/avatar/avatar-12.jpg", meta: "3 sessions · Last active 3 days ago", ltv: "$61 LTV" },
];

export const INTEGRATION_DESTINATIONS = [
  { icon: "icon-mail", name: "Mailchimp", meta: "18,402 synced · hourly", badge: "badge-success", status: "Synced" },
  { icon: "icon-target", name: "Meta Ads", meta: "18,420 synced · hourly", badge: "badge-success", status: "Synced" },
  { icon: "icon-search", name: "Google Ads", meta: "Last synced 3 hours ago", badge: "badge-warning", status: "Pending" },
  { icon: "icon-message-circle", name: "Twilio SMS", meta: "Not connected", badge: "badge-neutral", status: "Off" },
];

export const GROWTH_TREND = [
  { label: "30 days ago", value: "16,390", valueClass: "" },
  { label: "7 days ago", value: "17,860", valueClass: "" },
  { label: "Today", value: "18,420", valueClass: "u-color-color-success-600" },
];
