export type ReportCategory = "weekly" | "monthly" | "quarterly" | "ondemand";

export interface GeneratedReport {
  name: string;
  category: ReportCategory;
  badge: string;
  type: string;
  date: string;
  insightsCount: string;
  insights: string[];
}

export const REPORT_TABS: { category: ReportCategory | "all"; label: string; icon?: string }[] = [
  { category: "all", label: "All Reports" },
  { category: "weekly", label: "Weekly", icon: "icon-repeat" },
  { category: "monthly", label: "Monthly", icon: "icon-calendar" },
  { category: "quarterly", label: "Quarterly", icon: "icon-target" },
  { category: "ondemand", label: "On-Demand", icon: "icon-zap" },
];

export const generatedReports: GeneratedReport[] = [
  {
    name: "Weekly Business Summary — Jul 21",
    category: "weekly",
    badge: "badge-primary",
    type: "Weekly Digest",
    date: "Jul 21, 2026",
    insightsCount: "14 insights",
    insights: [
      "Checkout conversion rose 4.2% week-over-week after the new payment step shipped.",
      "Mobile traffic now accounts for 61% of sessions, up from 54% last week.",
      "Returning customers drove 38% of revenue, the highest share this quarter.",
    ],
  },
  {
    name: "Checkout Funnel Deep Dive",
    category: "ondemand",
    badge: "badge-info",
    type: "On-Demand",
    date: "Jul 19, 2026",
    insightsCount: "3 insights",
    insights: [
      "18% of drop-off happens at the shipping-address step.",
      "Guest checkout users convert 12% higher than accounts requiring sign-in.",
      "Cart abandonment spikes on mobile Safari specifically.",
    ],
  },
  {
    name: "Monthly Business Summary — June",
    category: "monthly",
    badge: "badge-neutral",
    type: "Monthly Digest",
    date: "Jul 1, 2026",
    insightsCount: "48 insights",
    insights: [
      "Revenue grew 9.6% month-over-month, led by the Electronics category.",
      "Customer acquisition cost decreased 6% following the new referral program.",
      "Support ticket volume dropped 14% after the FAQ redesign.",
    ],
  },
  {
    name: "Weekly Business Summary — Jul 14",
    category: "weekly",
    badge: "badge-primary",
    type: "Weekly Digest",
    date: "Jul 14, 2026",
    insightsCount: "11 insights",
    insights: [
      "New signups up 7% following the homepage banner refresh.",
      "Average order value held steady at $86.40.",
      "Email campaign open rate improved to 34%.",
    ],
  },
  {
    name: "Cart Abandonment Root Cause",
    category: "ondemand",
    badge: "badge-info",
    type: "On-Demand",
    date: "Jul 12, 2026",
    insightsCount: "6 insights",
    insights: [
      "Unexpected shipping costs are the top cited abandonment reason (41%).",
      "Abandonment is 2.3x higher for first-time visitors vs. returning customers.",
      "Recovery emails sent within 1 hour recover 22% of abandoned carts.",
    ],
  },
  {
    name: "Weekly Business Summary — Jul 7",
    category: "weekly",
    badge: "badge-primary",
    type: "Weekly Digest",
    date: "Jul 7, 2026",
    insightsCount: "9 insights",
    insights: [
      "Site-wide conversion rate held at 3.1%.",
      "Loyalty program enrollments up 11% this week.",
      "Return rate remained flat at 4.8%.",
    ],
  },
  {
    name: "Q2 Revenue Performance",
    category: "quarterly",
    badge: "badge-warning",
    type: "Quarterly Digest",
    date: "Jul 2, 2026",
    insightsCount: "32 insights",
    insights: [
      "Q2 revenue exceeded forecast by 6.4%.",
      "Subscription renewals contributed 44% of quarterly revenue.",
      "The Northeast region outperformed all other regions by 18%.",
    ],
  },
  {
    name: "New Customer Segment Discovery",
    category: "ondemand",
    badge: "badge-info",
    type: "On-Demand",
    date: "Jun 28, 2026",
    insightsCount: "5 insights",
    insights: [
      "A new high-value segment of weekend bulk-buyers was identified.",
      "This segment has 2.1x the average order value of typical customers.",
      "Targeted campaigns to this segment are estimated to add $42K/quarter.",
    ],
  },
  {
    name: "Weekly Business Summary — Jun 23",
    category: "weekly",
    badge: "badge-primary",
    type: "Weekly Digest",
    date: "Jun 23, 2026",
    insightsCount: "16 insights",
    insights: [
      "Traffic from organic search rose 5% week-over-week.",
      "Refund rate improved slightly to 2.9%.",
      "Top-selling category remained Home & Kitchen.",
    ],
  },
  {
    name: "Monthly Business Summary — May",
    category: "monthly",
    badge: "badge-neutral",
    type: "Monthly Digest",
    date: "Jun 1, 2026",
    insightsCount: "41 insights",
    insights: [
      "May revenue grew 4.1% over April.",
      "Customer satisfaction score rose to 4.6/5.",
      "Inventory turnover improved across 3 of 5 major categories.",
    ],
  },
];
