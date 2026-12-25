export const COMPARISON_CARDS = [
  {
    label: "Total Revenue",
    icon: "icon-trending-up",
    chip: "bg-[var(--color-success-50)]",
    iconClass: "text-[var(--color-success-600)]",
    last: "$318.6K",
    current: "$358.4K",
    badge: "badge-success",
    delta: "+12.5% vs last period",
  },
  {
    label: "Orders",
    icon: "icon-trending-up",
    chip: "bg-[var(--color-primary-50)]",
    iconClass: "text-[var(--color-primary-600)]",
    last: "4,392",
    current: "4,825",
    badge: "badge-success",
    delta: "+9.9% vs last period",
  },
  {
    label: "Avg. Order Value",
    icon: "icon-trending-down",
    chip: "bg-[var(--color-danger-50)]",
    iconClass: "text-[var(--color-danger-600)]",
    last: "$142.90",
    current: "$138.60",
    badge: "badge-danger",
    delta: "-3.0% vs last period",
  },
  {
    label: "Repeat Purchase Rate",
    icon: "icon-repeat",
    chip: "bg-[var(--color-accent-50)]",
    iconClass: "text-[var(--color-accent-600)]",
    last: "31.2%",
    current: "34.8%",
    badge: "badge-success",
    delta: "+3.6 pts vs last period",
  },
];

export const DATA_SOURCES = [
  "Sales Summary",
  "Support Tickets",
  "Inventory",
  "User Activity",
  "Financial Transactions",
];

export const REPORT_FIELDS = [
  { label: "Order Date", defaultOn: true },
  { label: "Channel", defaultOn: true },
  { label: "Revenue", defaultOn: true },
  { label: "Region", defaultOn: false },
  { label: "Customer Segment", defaultOn: false },
  { label: "Sales Rep", defaultOn: false },
  { label: "Discount Applied", defaultOn: false },
];

export const FILTER_FIELDS = ["Channel", "Region", "Revenue"];
export const FILTER_OPERATORS = ["is", "is not", ">"];

export const VISUALIZATIONS = [
  { label: "Table", icon: "icon-table" },
  { label: "Bar", icon: "icon-bar-chart-3" },
  { label: "Line", icon: "icon-line-chart" },
  { label: "Pie", icon: "icon-pie-chart" },
];

export const SCHEDULES = [
  "Weekly, Monday 8:00 AM",
  "Daily, 6:00 AM",
  "Monthly, 1st at 8:00 AM",
];

export const PREVIEW_ROWS = [
  { channel: "Web", orders: "1,842", revenue: "$212,400", aov: "$115.30" },
  { channel: "Mobile", orders: "1,204", revenue: "$148,600", aov: "$123.40" },
  { channel: "POS", orders: "412", revenue: "$68,200", aov: "$165.50" },
  { channel: "Marketplace", orders: "384", revenue: "$57,000", aov: "$148.40" },
  { channel: "Social Commerce", orders: "296", revenue: "$41,300", aov: "$139.50" },
  { channel: "Affiliate", orders: "218", revenue: "$29,800", aov: "$136.70" },
  { channel: "Wholesale", orders: "162", revenue: "$52,600", aov: "$324.70" },
  { channel: "Call Center", orders: "134", revenue: "$18,900", aov: "$141.00" },
  { channel: "Kiosk", orders: "97", revenue: "$12,400", aov: "$127.80" },
  { channel: "Partner Portal", orders: "76", revenue: "$15,200", aov: "$200.00" },
];

export const CHANNEL_CONTRIBUTION = [
  { label: "Web", detail: "$212,400 · 59.3%", width: "w-[59.3%]", bar: "bg-[var(--color-primary-600)]" },
  { label: "Mobile", detail: "$148,600 · 41.5%", width: "w-[41.5%]", bar: "bg-[var(--color-info-500)]" },
  { label: "POS", detail: "$68,200 · 19.0%", width: "w-[19%]", bar: "bg-[var(--color-accent-500)]" },
  { label: "Marketplace", detail: "$57,000 · 15.9%", width: "w-[15.9%]", bar: "bg-[var(--color-warning-500)]" },
];

export const SAVED_TEMPLATES = [
  { name: "Monthly Sales by Region", meta: "Last run 2026-07-20 · Weekly schedule" },
  { name: "Weekly Support Ticket Summary", meta: "Last run 2026-07-21 · Weekly schedule" },
  { name: "Quarterly Revenue Breakdown", meta: "Last run 2026-07-15 · Not scheduled" },
  { name: "Inventory Aging Report", meta: "Last run 2026-07-18 · Daily schedule" },
];
