export interface InsightMetric {
  value: string;
  label: string;
}

export interface Insight {
  icon: string;
  // Icon chip tint.
  bg: string;
  fg: string;
  badge: string;
  badgeClass: string;
  title: string;
  time: string;
  summary: string;
  metrics: InsightMetric[];
  recommendation: string;
  factors: string[];
}

export const insights: Insight[] = [
  {
    icon: "icon-trending-down",
    bg: "var(--color-danger-50)",
    fg: "var(--color-danger-600)",
    badge: "High Impact",
    badgeClass: "badge-danger",
    title: "Mobile checkout abandonment spike",
    time: "Generated 2 hours ago",
    summary: "Checkout abandonment rose 14% this week, concentrated on mobile Safari. Likely linked to the new payment step added Jul 18.",
    metrics: [
      { value: "14%", label: "Abandonment ↑" },
      { value: "68%", label: "Of drop-offs on iOS" },
      { value: "$18.2K", label: "Est. revenue at risk" },
    ],
    recommendation: "Roll back or A/B test the new payment confirmation step for mobile Safari users to confirm it's the root cause.",
    factors: [
      "New payment step added Jul 18",
      "82% of affected sessions on iOS Safari",
      "Cart-to-payment time increased by 40s",
    ],
  },
  {
    icon: "icon-trending-up",
    bg: "var(--color-success-50)",
    fg: "var(--color-success-600)",
    badge: "Opportunity",
    badgeClass: "badge-success",
    title: "Email campaign outperforming benchmark by 3.2x",
    time: "Generated 5 hours ago",
    summary: "The 'Summer Refresh' campaign is converting at 3.2x your account's average, driven by a strong subject line and segment targeting.",
    metrics: [
      { value: "3.2x", label: "Vs. avg. CTR" },
      { value: "24.6%", label: "Open rate" },
      { value: "+$9.4K", label: "Attributed revenue" },
    ],
    recommendation: "Clone this campaign's subject line and segment logic into your next two scheduled sends.",
    factors: [
      "Segment: purchased in last 90 days",
      "Subject line uses personalization tokens",
      "Sent Tuesday 10am local time",
    ],
  },
  {
    icon: "icon-triangle-alert",
    bg: "var(--color-warning-50)",
    fg: "var(--color-warning-600)",
    badge: "Medium Impact",
    badgeClass: "badge-warning",
    title: "Inventory for SKU-4471 projected to run out in 6 days",
    time: "Generated yesterday",
    summary: "Based on the last 14 days of sell-through velocity, SKU-4471 (Wireless Charging Pad) will be out of stock by Aug 2.",
    metrics: [
      { value: "6 days", label: "To stockout" },
      { value: "42/day", label: "Avg. sell-through" },
      { value: "252", label: "Units remaining" },
    ],
    recommendation: "Raise a purchase order with your primary supplier now — lead time is typically 5 days.",
    factors: [
      "Sell-through up 18% after featured placement",
      "No reorder currently scheduled",
      "Supplier lead time: 5 days",
    ],
  },
  {
    icon: "icon-users",
    bg: "var(--color-info-50)",
    fg: "var(--color-info-600)",
    badge: "Trend",
    badgeClass: "badge-info",
    title: "New customer segment forming around bundle purchases",
    time: "Generated 2 days ago",
    summary: "A cluster of ~1,200 customers is emerging who exclusively buy multi-item bundles rather than single products.",
    metrics: [
      { value: "1,204", label: "Customers in segment" },
      { value: "+31%", label: "Vs. last month" },
      { value: "$86", label: "Avg. order value" },
    ],
    recommendation: "Create a dedicated bundle-focused email flow and landing page to nurture this segment.",
    factors: [
      "Bundle AOV is 2.1x single-item AOV",
      "62% are repeat purchasers",
      "Concentrated in Home & Kitchen category",
    ],
  },
  {
    icon: "icon-clock-alert",
    bg: "var(--color-danger-50)",
    fg: "var(--color-danger-600)",
    badge: "High Impact",
    badgeClass: "badge-danger",
    title: "Average support response time up 40% this month",
    time: "Generated 3 days ago",
    summary: "First-response time has climbed from 2h 10m to 3h 02m, correlating with a 22% rise in ticket volume.",
    metrics: [
      { value: "+40%", label: "Response time" },
      { value: "+22%", label: "Ticket volume" },
      { value: "-6pts", label: "CSAT" },
    ],
    recommendation: "Add temporary coverage during 2–6pm peak hours or enable auto-triage for common ticket types.",
    factors: [
      "Ticket volume peaks 2–6pm daily",
      "Two agents on leave this week",
      "No auto-triage rules active",
    ],
  },
  {
    icon: "icon-target",
    bg: "var(--color-success-50)",
    fg: "var(--color-success-600)",
    badge: "Opportunity",
    badgeClass: "badge-success",
    title: "Cross-sell potential detected between Templates and Add-ons",
    time: "Generated 4 days ago",
    summary: "Customers who buy Templates are 4.6x more likely to purchase Add-ons within 14 days than the general customer base.",
    metrics: [
      { value: "4.6x", label: "Higher affinity" },
      { value: "14 days", label: "Purchase window" },
      { value: "+$12K", label: "Potential upside" },
    ],
    recommendation: "Add an Add-ons recommendation block to the Templates purchase-confirmation email.",
    factors: [
      "Pattern consistent across last 3 months",
      "Strongest among first-time buyers",
      "No current cross-sell prompt exists",
    ],
  },
  {
    icon: "icon-globe",
    bg: "var(--color-info-50)",
    fg: "var(--color-info-600)",
    badge: "Trend",
    badgeClass: "badge-info",
    title: "APAC traffic share grew from 12% to 19% this quarter",
    time: "Generated 5 days ago",
    summary: "Session share from APAC regions has grown steadily, led by Singapore and India, without a matching increase in localized content.",
    metrics: [
      { value: "+7pts", label: "Share growth" },
      { value: "Singapore", label: "Top region" },
      { value: "0", label: "Localized pages" },
    ],
    recommendation: "Prioritize a localization pass for top landing pages and evaluate APAC-specific pricing.",
    factors: [
      "No ad spend increase in the region",
      "Mostly organic and referral sessions",
      "Mobile share 2.3x higher than other regions",
    ],
  },
  {
    icon: "icon-credit-card",
    bg: "var(--color-warning-50)",
    fg: "var(--color-warning-600)",
    badge: "Medium Impact",
    badgeClass: "badge-warning",
    title: "Failed payment retries up 22% for annual plans",
    time: "Generated 6 days ago",
    summary: "Annual-plan renewals are seeing more card-decline retries than usual, mostly on expired cards.",
    metrics: [
      { value: "+22%", label: "Retry rate" },
      { value: "58%", label: "Expired card" },
      { value: "$21.4K", label: "At-risk renewals" },
    ],
    recommendation: "Trigger a card-update reminder email 7 days before annual renewal dates.",
    factors: [
      "Spike began after last billing cycle",
      "Concentrated among 2023 signups",
      "No pre-renewal reminder currently sent",
    ],
  },
  {
    icon: "icon-user-minus",
    bg: "var(--color-danger-50)",
    fg: "var(--color-danger-600)",
    badge: "High Impact",
    badgeClass: "badge-danger",
    title: "Churn risk rising among free-trial users past day 10",
    time: "Generated 1 week ago",
    summary: "Trial users who haven't completed onboarding by day 10 are converting to paid at half the normal rate.",
    metrics: [
      { value: "-50%", label: "Conversion rate" },
      { value: "Day 10", label: "Risk threshold" },
      { value: "340", label: "Users at risk" },
    ],
    recommendation: "Send a targeted onboarding-completion nudge to trial users who reach day 8 without finishing setup.",
    factors: [
      "Onboarding completion is the strongest conversion predictor",
      "No nudge currently exists for day 8–10",
      "Affects 340 active trials this cycle",
    ],
  },
];
