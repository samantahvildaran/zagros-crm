import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const InsightDetails = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
{/* ============ Hero ============ */}
<div className="surface-card !p-0 overflow-hidden animate-rise-in">
<div className="grid grid-cols-1 lg:grid-cols-12">
<div className="lg:col-span-8 p-5 lg:p-6 u-background-linear-gradient-135deg-color-primary-700-color-pr">
<div className="flex flex-wrap items-start justify-between gap-4">
<div className="flex items-center gap-3.5">
<Link to={all_routes.insightsList} className="header-icon-btn !text-white/70 hover:!text-white hover:!bg-white/10" aria-label="بازگشت">
<i className="icon-arrow-left text-[16px]" />
</Link>
{" "}
<span className="grid place-items-center size-12 rounded-xl shrink-0 u-background-rgb-255-255-255-0-12">
<i className="icon-trending-down text-[20px] u-color-fff" />
</span>
<div>
<div className="flex items-center gap-2 flex-wrap">
<h1 className="font-display font-bold text-[19px] u-color-fff">
Mobile Checkout Abandonment Spike
</h1>
<span className="badge-soft badge-danger !bg-white/15 !text-white">
<i className="icon-flame text-[9px]" />
اثرگذاری بالا
</span>
</div>
<p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-72">
Generated 2 hours ago · Category: Conversion · Source: Checkout Funnel Monitor
</p>
</div>
</div>
</div>
<div className="flex flex-wrap items-center gap-2 mt-5">
<button type="button" className="btn btn-glass !text-[12.5px]">
<i className="icon-bookmark text-[13px]" />
ذخیره
</button>
{" "}
<button type="button" className="btn btn-glass !text-[12.5px]">
<i className="icon-share-2 text-[13px]" />
اشتراک‌گذاری
</button>
{" "}
<Link to={all_routes.aiRecommendations} className="btn !text-[12.5px] u-background-fff_color-color-primary-700">
<i className="icon-wand-sparkles text-[13px]" />
View Recommendations
</Link>
</div>
</div>
<div className="lg:col-span-4 grid grid-cols-2 gap-2.5 p-4 lg:p-5">
<div className="rounded-xl p-3 badge-solid-danger !justify-start !items-start flex-col">
<span className="grid place-items-center size-7 rounded-lg u-background-rgb-255-255-255-0-12 mb-2">
<i className="icon-flame text-[13px]" />
</span>
<p className="text-[10px] opacity-90">
Impact Score
</p>
<p className="text-[16px] font-display font-bold">
87 / 100
</p>
</div>
<div className="rounded-xl p-3 u-background-color-primary-100_color-color-primary-700 flex flex-col">
<span className="grid place-items-center size-7 rounded-lg u-background-rgb-255-255-255-0-12 mb-2">
<i className="icon-sparkles text-[13px]" />
</span>
<p className="text-[10px] opacity-80">
AI Confidence
</p>
<p className="text-[16px] font-display font-bold">
91%
</p>
<div className="h-1 rounded-full overflow-hidden bg-white/25 mt-1.5">
<div className="h-full rounded-full bg-current w-[91%]" />
</div>
</div>
<div className="rounded-xl p-3 u-background-surface-sunken flex flex-col">
<span className="icon-chip is-neutral size-7 mb-2">
<i className="icon-trending-down text-[13px]" />
</span>
<p className="text-[10px] u-color-text-tertiary">
Abandonment Rate
</p>
<p className="text-[16px] font-display font-bold">
68.4%
</p>
</div>
<div className="rounded-xl p-3 u-background-surface-sunken flex flex-col">
<span className="icon-chip is-neutral size-7 mb-2">
<i className="icon-users text-[13px]" />
</span>
<p className="text-[10px] u-color-text-tertiary">
Affected Sessions
</p>
<p className="text-[16px] font-display font-bold">
4,820
</p>
</div>
<div className="rounded-xl p-3 u-background-surface-sunken flex flex-col">
<span className="icon-chip is-neutral size-7 mb-2">
<i className="icon-banknote text-[13px]" />
</span>
<p className="text-[10px] u-color-text-tertiary">
Revenue Impact
</p>
<p className="text-[16px] font-display font-bold u-color-color-danger-600">
-$18,400
</p>
</div>
<div className="rounded-xl p-3 u-background-surface-sunken flex flex-col">
<span className="icon-chip is-neutral size-7 mb-2">
<i className="icon-calendar text-[13px]" />
</span>
<p className="text-[10px] u-color-text-tertiary">
Days Active
</p>
<p className="text-[16px] font-display font-bold">
6 days
</p>
</div>
</div>
</div>
</div>
<div className="ai-callout p-5">
<div className="flex items-start gap-3">
<span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-primary-100_color-color-primary-700">
<i className="icon-sparkles text-[16px]" />
</span>
<div>
<p className="text-[13px] font-semibold">
خلاصه هوش مصنوعی
</p>
<p className="text-[12.5px] mt-1 u-color-text-secondary">
Checkout abandonment rose 14% this week, concentrated almost entirely on mobile Safari (+38% relative increase). The spike began the same day the new payment verification step shipped, suggesting a friction point in that flow on iOS devices.
</p>
</div>
</div>
</div>
<div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
<div className="xl:col-span-8 space-y-4">
{/* Trend chart */}
<div className="surface-card p-5">
<div className="flex items-center justify-between mb-4">
<h2 className="font-display font-bold text-[14px]">
Abandonment Rate — Last 14 Days
</h2>
<span className="badge-soft badge-danger">
<i className="icon-trending-up text-[9px]" />
+14% WoW
</span>
</div>
<svg width="100%" height="180" viewBox="0 0 700 180" preserveAspectRatio="none">
<line x1="0" y1="20" x2="700" y2="20" className="[stroke:var(--border-subtle)] [stroke-width:1]" />
<line x1="0" y1="80" x2="700" y2="80" className="[stroke:var(--border-subtle)] [stroke-width:1]" />
<line x1="0" y1="140" x2="700" y2="140" className="[stroke:var(--border-subtle)] [stroke-width:1]" />
<polyline points="0,120 100,118 200,122 300,60 400,50 500,45 600,40 700,42" className="[stroke:var(--color-danger-500)] [stroke-width:2.5] [fill:none]" />
<line x1="300" y1="10" x2="300" y2="170" className="[stroke:var(--color-warning-500)] [stroke-width:1.5] [stroke-dasharray:4_3]" />
<text x="305" y="24" className="text-[10px] [fill:var(--color-warning-600)]">
Payment step shipped
</text>
</svg>
<div className="flex items-center justify-between text-[11px] mt-2 u-color-text-tertiary">
<span>
Jul 8
</span>
<span>
Jul 21
</span>
</div>
</div>
{/* Contributing factors */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Contributing Factors
</h2>
<div className="space-y-3.5">
<div>
<div className="flex items-center justify-between text-[12.5px] mb-1.5">
<span className="font-semibold">
iOS payment verification friction
</span>
<span className="font-semibold u-color-color-danger-600">
62% weight
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full u-background-color-danger-500 w-[62%]" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12.5px] mb-1.5">
<span className="font-semibold">
3D Secure redirect timeout
</span>
<span className="font-semibold u-color-color-warning-600">
21% weight
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full u-background-color-warning-500 w-[21%]" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12.5px] mb-1.5">
<span className="font-semibold">
Slower page load on Safari 17.4
</span>
<span className="font-semibold u-color-text-secondary">
11% weight
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full u-background-color-info-500 w-[11%]" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12.5px] mb-1.5">
<span className="font-semibold">
Other / unattributed
</span>
<span className="font-semibold u-color-text-tertiary">
6% weight
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full u-background-color-neutral-400 w-[6%]" />
</div>
</div>
</div>
</div>
{/* Related metrics */}
<div className="surface-card !p-0 overflow-hidden">
<div className="p-5 pb-3">
<h2 className="font-display font-bold text-[14px]">
Related Metrics
</h2>
</div>
<div className="divide-y divide-[var(--border-subtle)]">
<div className="flex items-center gap-3 px-5 py-3.5">
<span className="icon-chip is-danger size-9 shrink-0">
<i className="icon-smartphone text-[14px]" />
</span>
<div className="min-w-0 flex-1">
<p className="text-[12.5px] font-semibold">
Mobile Safari conversion rate
</p>
<p className="text-[11px] u-color-text-tertiary">
14-day rolling average
</p>
</div>
<p className="text-[13px] font-semibold shrink-0 u-color-color-danger-600">
1.9% ↓ 1.4pt
</p>
</div>
<div className="flex items-center gap-3 px-5 py-3.5">
<span className="icon-chip is-warning size-9 shrink-0">
<i className="icon-timer text-[14px]" />
</span>
<div className="min-w-0 flex-1">
<p className="text-[12.5px] font-semibold">
Avg. checkout completion time
</p>
<p className="text-[11px] u-color-text-tertiary">
Mobile Safari only
</p>
</div>
<p className="text-[13px] font-semibold shrink-0 u-color-color-warning-600">
48s ↑ 22s
</p>
</div>
<div className="flex items-center gap-3 px-5 py-3.5">
<span className="icon-chip is-neutral size-9 shrink-0">
<i className="icon-headset text-[14px]" />
</span>
<div className="min-w-0 flex-1">
<p className="text-[12.5px] font-semibold">
Support tickets mentioning "payment error"
</p>
<p className="text-[11px] u-color-text-tertiary">
Last 7 days
</p>
</div>
<p className="text-[13px] font-semibold shrink-0">
37 tickets
</p>
</div>
</div>
</div>
{/* Recommended actions */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Recommended Actions
</h2>
<div className="space-y-3">
<div className="flex items-start gap-3 p-3 rounded-lg u-background-surface-sunken">
<span className="icon-chip is-danger size-8 shrink-0">
<i className="icon-bug text-[14px]" />
</span>
<div className="min-w-0 flex-1">
<p className="text-[12.5px] font-semibold">
Roll back or hot-patch iOS payment verification step
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
Highest leverage fix · est. recovers ~62% of lost sessions
</p>
</div>
<button type="button" className="btn btn-outline !text-[11px] !py-1.5 shrink-0">
اختصاص
</button>
</div>
<div className="flex items-start gap-3 p-3 rounded-lg u-background-surface-sunken">
<span className="icon-chip is-warning size-8 shrink-0">
<i className="icon-shield-check text-[14px]" />
</span>
<div className="min-w-0 flex-1">
<p className="text-[12.5px] font-semibold">
Add fallback for slow 3D Secure redirects
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
Reduces timeout-related drop-off
</p>
</div>
<button type="button" className="btn btn-outline !text-[11px] !py-1.5 shrink-0">
اختصاص
</button>
</div>
<div className="flex items-start gap-3 p-3 rounded-lg u-background-surface-sunken">
<span className="icon-chip is-info size-8 shrink-0">
<i className="icon-mail text-[14px]" />
</span>
<div className="min-w-0 flex-1">
<p className="text-[12.5px] font-semibold">
Send win-back email to abandoned mobile sessions
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
Short-term recovery while fix ships
</p>
</div>
<button type="button" className="btn btn-outline !text-[11px] !py-1.5 shrink-0">
اختصاص
</button>
</div>
</div>
</div>
{/* Historical occurrences */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Similar Past Insights
</h2>
<div className="space-y-0">
<div className="flex gap-3">
<div className="flex flex-col items-center">
<span className="icon-chip is-success size-8 shrink-0">
<i className="icon-check text-[13px]" />
</span>
{" "}
<span className="w-px flex-1 my-1 u-background-border-subtle" />
</div>
<div className="pb-4">
<p className="text-[12.5px] font-medium">
Desktop checkout latency spike — resolved after CDN config fix
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
Feb 4, 2026 · Recovered 91% of lost conversion
</p>
</div>
</div>
<div className="flex gap-3">
<div className="flex flex-col items-center">
<span className="icon-chip is-success size-8 shrink-0">
<i className="icon-check text-[13px]" />
</span>
</div>
<div>
<p className="text-[12.5px] font-medium">
Android form validation bug — resolved via app patch 4.2.1
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
Nov 18, 2025 · Recovered 84% of lost conversion
</p>
</div>
</div>
</div>
</div>
</div>
{/* Right rail */}
<div className="xl:col-span-4 space-y-4">
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3.5">
Affected Segment
</h2>
<div className="space-y-2.5">
<div className="flex items-center justify-between text-[12.5px]">
<span className="u-color-text-tertiary">
دستگاه
</span>
<span className="font-semibold">
Mobile Safari
</span>
</div>
<div className="flex items-center justify-between text-[12.5px]">
<span className="u-color-text-tertiary">
OS version
</span>
<span className="font-semibold">
iOS 17.4+
</span>
</div>
<div className="flex items-center justify-between text-[12.5px]">
<span className="u-color-text-tertiary">
Affected sessions
</span>
<span className="font-semibold">
4,820
</span>
</div>
<div className="flex items-center justify-between text-[12.5px]">
<span className="u-color-text-tertiary">
منطقه
</span>
<span className="font-semibold">
US, UK, CA
</span>
</div>
<div className="flex items-center justify-between text-[12.5px]">
<span className="u-color-text-tertiary">
Est. revenue impact
</span>
<span className="font-semibold u-color-color-danger-600">
-$18,400
</span>
</div>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3.5">
Insight Metadata
</h2>
<div className="space-y-2.5 text-[12.5px]">
<div className="flex items-center justify-between">
<span className="u-color-text-tertiary">
Detected
</span>
<span className="font-semibold">
Jul 21, 2026, 08:12 AM
</span>
</div>
<div className="flex items-center justify-between">
<span className="u-color-text-tertiary">
Model
</span>
<span className="font-semibold">
Anomaly Detector v3
</span>
</div>
<div className="flex items-center justify-between">
<span className="u-color-text-tertiary">
دسته‌بندی
</span>
<span className="font-semibold">
تبدیل
</span>
</div>
<div className="flex items-center justify-between">
<span className="u-color-text-tertiary">
وضعیت
</span>
<span className="badge-soft badge-danger">
Unresolved
</span>
</div>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3.5">
Related Insights
</h2>
<div className="space-y-2.5">
<Link to={all_routes.insightDetails} className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
<span className="icon-chip is-warning size-8 shrink-0">
<i className="icon-clock-alert text-[13px]" />
</span>
{" "}
<span className="min-w-0 flex-1">
<span className="block text-[12px] font-semibold truncate">
3D Secure timeout rate up 9%
</span>
<span className="block text-[10.5px] u-color-text-tertiary">
Medium impact
</span>
</span>
</Link>
{" "}
<Link to={all_routes.insightDetails} className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-[var(--surface-sunken)]">
<span className="icon-chip is-info size-8 shrink-0">
<i className="icon-message-square text-[13px]" />
</span>
{" "}
<span className="min-w-0 flex-1">
<span className="block text-[12px] font-semibold truncate">
Support ticket volume trending up
</span>
<span className="block text-[10.5px] u-color-text-tertiary">
Low impact
</span>
</span>
</Link>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3.5">
Was this helpful?
</h2>
<div className="flex items-center gap-2">
<button type="button" className="btn btn-outline !text-[12px] !py-1.5 flex-1">
<i className="icon-thumbs-up text-[12px]" />
بله
</button>
{" "}
<button type="button" className="btn btn-outline !text-[12px] !py-1.5 flex-1">
<i className="icon-thumbs-down text-[12px]" />
خیر
</button>
</div>
</div>
</div>
</div>
</main>

    </>
  );
};

export default InsightDetails;
