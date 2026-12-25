import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import { useChartPalette } from "../../hooks/useChartPalette";
import {
  forecastOptions,
  forecastSeries,
  serpTrendOptions,
  serpTrendSeries,
  spotlightOptions,
  spotlightSeries,
  weeklyRankRangeOptions,
  weeklyRankRangeSeries,
} from "./charts/seoAnalyticsCharts";
import SeoAnalyticsDashboardModal, { type SeoKeyword } from "./modal/seoAnalyticsDashboardModal";

// Keyword Rankings rows, in table order.
const keywords: SeoKeyword[] = [
  {
    keyword: "enterprise workflow automation software",
    volume: "22,200",
    rank: 3,
    change: 11,
    url: "/features",
    cpc: "$14.80",
  },
  {
    keyword: "iot fleet management platform",
    volume: "7,900",
    rank: 2,
    change: 7,
    url: "/platform",
    cpc: "$9.40",
  },
  {
    keyword: "cloud analytics dashboard software",
    volume: "3,600",
    rank: 29,
    change: -8,
    url: "/analytics",
    cpc: "$11.20",
  },
  {
    keyword: "enterprise saas onboarding checklist",
    volume: "1,500",
    rank: 15,
    change: 16,
    url: "/blog/onboarding",
    cpc: "$3.10",
  },
  {
    keyword: "rest api integration best practices",
    volume: "5,100",
    rank: 5,
    change: 0,
    url: "/docs/api",
    cpc: "$6.70",
  },
  {
    keyword: "best crm software for startups 2026",
    volume: "10,900",
    rank: 21,
    change: 19,
    url: "/crm",
    cpc: "$22.50",
  },
  {
    keyword: "what is edge computing used for",
    volume: "16,200",
    rank: 6,
    change: -3,
    url: "/blog/edge-computing",
    cpc: "$4.30",
  },
  {
    keyword: "headless cms vs traditional cms",
    volume: "2,800",
    rank: 9,
    change: 4,
    url: "/blog/cms",
    cpc: "$5.90",
  },
];

// The checklist shows 6 of the 10 tasks (the badge counts all 10).
const SEO_TASK_TOTAL = 10;
const initialSeoTasks = [
  {
    id: 0,
    label: "Fix 404s on /blog archive pages",
    done: true,
  },
  {
    id: 1,
    label: "Add alt text to product images",
    done: true,
  },
  {
    id: 2,
    label: "Submit updated sitemap.xml",
    done: true,
  },
  {
    id: 3,
    label: "Compress hero images on /platform",
    done: true,
  },
  {
    id: 4,
    label: "Consolidate duplicate title tags",
    done: true,
  },
  {
    id: 5,
    label: "Migrate to HTTPS on legacy subdomain",
    done: true,
  },
];

const SeoAnalyticsDashboard = () => {
  const palette = useChartPalette();
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [selectedKeyword, setSelectedKeyword] = useState<{ keyword: SeoKeyword; index: number } | null>(null);
  const [seoTasks, setSeoTasks] = useState(initialSeoTasks);
  const completedTasks = seoTasks.filter((task) => task.done).length;

  const toggleTask = (id: number) =>
    setSeoTasks((tasks) => tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));

  return (
    <>
      <Breadcrumb title="تحلیل سئو" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Header ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-[21px]">Enterprise SEO Intelligence Command Center</h1>
              <span className="badge-soft badge-success">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping u-background-color-success-500" />
                  <span className="relative inline-flex rounded-full size-1.5 u-background-color-success-500" />
                </span>
                Live · yourbrand.com
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setCopilotOpen(true)}>
              <i className="icon-sparkle text-[13px]" />
              Generate AI SEO Report
            </button>
          </div>
        </div>
        {/* ============ Row 0: What's New — feature spotlight ============ */}
        <article className="rounded-2xl relative overflow-hidden animate-rise-in u-background-radial-gradient-120-160-at-0-0-1e1b4b-0f172a-55_b">
          <div className="absolute inset-0 pointer-events-none opacity-30 u-background-image-radial-gradient-circle-at-1px-1px-rgba-255" />
          <div className="absolute -right-16 -top-24 rounded-full pointer-events-none u-width-320px_height-320px_background-color-mix-in-oklab-color" />
          <div className="absolute -left-10 -bottom-24 rounded-full pointer-events-none u-width-260px_height-260px_background-color-mix-in-oklab-color" />
          <button
            type="button"
            className="absolute top-4 right-4 grid place-items-center rounded-lg z-10 transition w-[28px] h-[28px] text-[rgba(255,255,255,0.5)] bg-[rgba(255,255,255,0.06)]"
            aria-label="بستن"
          >
            <i className="icon-x text-[13px]" />
          </button>
          <div className="relative flex flex-wrap items-center gap-8 p-6 lg:p-8">
            <div className="flex-1 min-w-[280px]">
              <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-bold tracking-wide bg-[linear-gradient(135deg,var(--color-accent-400),var(--color-primary-400))] text-[#0F172A]">
                <i className="icon-sparkle text-[11px]" />
                NEW · JUST SHIPPED
              </span>
              <h2 className="font-display font-extrabold text-[24px] lg:text-[28px] mt-3 leading-tight u-color-fff">
                Meet the AI Ranking Predictor
              </h2>
              <p className="text-[13px] mt-2 leading-relaxed max-w-lg text-[rgba(255,255,255,0.62)]">
                Forecast keyword position shifts up to 30 days out before you publish — trained on your last 12 months
                of ranking, crawl &amp; backlink data.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium u-background-rgba-255-255-255-0-07_color-rgba-255-255-255-0-85">
                  <i className="icon-check text-[11px] u-color-color-success-400-4ade80" />
                  30-day forecast window
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium u-background-rgba-255-255-255-0-07_color-rgba-255-255-255-0-85">
                  <i className="icon-check text-[11px] u-color-color-success-400-4ade80" />
                  Trained on your own data
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium u-background-rgba-255-255-255-0-07_color-rgba-255-255-255-0-85">
                  <i className="icon-check text-[11px] u-color-color-success-400-4ade80" />
                  Auto-refreshes weekly
                </span>
              </div>
              <div className="flex items-center gap-3 mt-6">
                <button
                  type="button"
                  className="btn !text-[13px] font-semibold u-background-linear-gradient-135deg-color-accent-500-color-pri"
                >
                  <i className="icon-sparkle text-[13px]" />
                  Try the Predictor
                </button>
                <Link
                  to="#"
                  className="text-[12.5px] font-semibold inline-flex items-center gap-1 text-[rgba(255,255,255,0.7)]"
                >
                  See what's new
                  <i className="icon-arrow-right text-[11px]" />
                </Link>
              </div>
            </div>
            <div className="rounded-xl p-4 shrink-0 w-full lg:w-[300px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] backdrop-blur-[8px]">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] font-semibold text-[rgba(255,255,255,0.8)]">
                  "enterprise workflow automation"
                </p>
                <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-[color-mix(in_oklab,var(--color-success-500)_25%,transparent)] text-[var(--color-success-400,#4ADE80)]">
                  +11 predicted
                </span>
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-[20px] font-display font-extrabold text-[rgba(255,255,255,0.4)] line-through">
                  14
                </span>
                <i className="icon-arrow-right text-[11px] mb-1 u-color-rgba-255-255-255-0-4" />
                <span className="text-[24px] font-display font-extrabold text-[#4ADE80]">3</span>
                <span className="text-[10px] mb-1 u-color-rgba-255-255-255-0-5">/features · 22.2K vol.</span>
              </div>
              <div className="u-height-60px">
                <Chart type="line" height={60} options={spotlightOptions} series={spotlightSeries} />
              </div>
              <div className="flex items-center justify-between mt-2 text-[10px] u-color-rgba-255-255-255-0-45">
                <span>امروز</span>
                <span>+30 days (predicted)</span>
              </div>
            </div>
          </div>
        </article>
        {/* ============ Row 1: Greeting + KPI quad + Score breakdown + Weekly ranking movement ============ */}
        <div className="grid grid-cols-12 gap-4">
          {/* Greeting + quick stats, unified profile card */}
          <article className="col-span-12 lg:col-span-3 rounded-2xl relative overflow-hidden animate-rise-in u-background-surface-raised_border-1px-solid-border-subtle_box">
            <div className="relative p-4 pb-3.5 bg-[radial-gradient(140%_160%_at_0%_0%,#1E1B4B,#0F172A_60%)]">
              <div className="absolute inset-0 pointer-events-none opacity-25 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.5)_1px,transparent_0)] [background-size:12px_12px]" />
              <div className="relative flex items-center gap-3">
                <span className="grid place-items-center rounded-full font-display font-extrabold text-[16px] shrink-0 w-[42px] h-[42px] bg-[rgba(255,255,255,0.18)] text-[#fff] border-[1.5px] border-[rgba(255,255,255,0.4)]">
                  D
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-wide uppercase u-color-rgba-255-255-255-0-75">
                    Good day,
                  </p>
                  <h3 className="font-display font-extrabold text-[17px] leading-none mt-0.5 u-color-fff">David!</h3>
                </div>
              </div>
              <div className="relative flex items-center gap-3 mt-3 text-[10px] u-color-rgba-255-255-255-0-75">
                <span className="inline-flex items-center gap-1">
                  <i className="icon-calendar text-[10px]" />
                  Jul 25, 2026
                </span>
                <span className="inline-flex items-center gap-1">
                  <i className="icon-refresh-cw text-[10px]" />
                  Crawled 2h ago
                </span>
              </div>
            </div>
            <div className="p-4">
              <ol className="relative ms-1">
                <li className="pb-4 ps-4 relative u-border-left-2px-solid-border-subtle">
                  <span className="absolute -start-[7px] top-0 rounded-full w-[14px] h-[14px] bg-[var(--color-info-500)]" />
                  <p className="text-[10.5px] u-color-text-tertiary">Keywords Tracked</p>
                  <div className="flex items-center gap-2">
                    <p className="font-display font-extrabold text-[17px] leading-none mt-0.5 counter-up">21,940</p>
                    <span className="text-[10px] font-semibold u-color-color-success-600">+1,286</span>
                  </div>
                </li>
                <li className="pb-4 ps-4 relative u-border-left-2px-solid-border-subtle">
                  <span className="absolute -start-[7px] top-0 rounded-full w-[14px] h-[14px] bg-[var(--color-primary-500)]" />
                  <p className="text-[10.5px] u-color-text-tertiary">Organic Sessions</p>
                  <div className="flex items-center gap-2">
                    <p className="font-display font-extrabold text-[17px] leading-none mt-0.5 counter-up">186.4K</p>
                    <span className="text-[10px] font-semibold u-color-color-success-600">+18.4%</span>
                  </div>
                </li>
                <li className="pb-4 ps-4 relative u-border-left-2px-solid-border-subtle">
                  <span className="absolute -start-[7px] top-0 rounded-full w-[14px] h-[14px] bg-[var(--color-accent-500)]" />
                  <p className="text-[10.5px] u-color-text-tertiary">دامنه‌های ارجاع‌دهنده</p>
                  <div className="flex items-center gap-2">
                    <p className="font-display font-extrabold text-[17px] leading-none mt-0.5 counter-up">4,206</p>
                    <span className="text-[10px] font-semibold u-color-color-success-600">+214</span>
                  </div>
                </li>
                <li className="ps-4 relative">
                  <span className="absolute -start-[7px] top-0 rounded-full w-[14px] h-[14px] bg-[var(--color-success-500)]" />
                  <p className="text-[10.5px] u-color-text-tertiary">SEO Score</p>
                  <div className="flex items-center gap-2">
                    <p className="font-display font-extrabold text-[17px] leading-none mt-0.5 counter-up">98</p>
                    <span className="badge-soft badge-success !text-[9px]">عالی</span>
                  </div>
                </li>
              </ol>
            </div>
            <div className="ai-callout relative mx-4 mb-4 rounded-xl p-2.5">
              <p className="text-[11px] leading-snug font-medium">
                <i className="icon-sparkle text-[10px]" /> All metrics trending up — no urgent action needed today.
              </p>
            </div>
          </article>
          {/* SEO Health Breakdown — score meter + pillar chips */}
          <div className="surface-card col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-1">
              <h2 className="font-display font-bold text-[15px]">SEO Health Breakdown</h2>
              <span className="badge-soft badge-success !text-[10px]">
                <i className="icon-star text-[9px]" />
                Excellent
              </span>
            </div>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">Composite score across all tracked signals</p>
            <div className="flex items-end gap-2 mb-3">
              <span className="font-display font-extrabold text-[44px] leading-none counter-up">98</span>
              <span className="text-[13px] mb-1 u-color-text-tertiary">/ 100</span>
              <span className="badge-soft badge-success mb-1.5 ml-auto">
                <i className="icon-arrow-up-right text-[9px]" />
                +6.3 MoM
              </span>
            </div>
            <div className="relative h-3 rounded-full overflow-hidden seo-serp-track opacity-[0.28]" />
            <div className="relative -mt-3 h-3 rounded-full w-[98%] seo-serp-track-fill">
              <span className="absolute top-1/2 rounded-full right-[-3px] -translate-y-1/2 w-[14px] h-[14px] bg-[var(--surface-raised)] border-[3px] border-[var(--text-primary)] shadow-[var(--shadow-md)]" />
            </div>
            <div className="flex items-center justify-between text-[9.5px] mt-1.5 u-color-text-tertiary">
              <span>0</span>
              <span>50</span>
              <span>75</span>
              <span>100</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mt-5 flex-1">
              <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-1.5 text-[10.5px] u-color-text-tertiary">
                  <span className="size-1.5 rounded-full shrink-0 u-background-color-info-500" />
                  Keywords
                </span>
                <p className="font-display font-extrabold text-[19px] mt-1.5 leading-none counter-up">95</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-1.5 text-[10.5px] u-color-text-tertiary">
                  <span className="size-1.5 rounded-full shrink-0 u-background-color-accent-500" />
                  Content
                </span>
                <p className="font-display font-extrabold text-[19px] mt-1.5 leading-none counter-up">88</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-1.5 text-[10.5px] u-color-text-tertiary">
                  <span className="size-1.5 rounded-full shrink-0 u-background-color-warning-500" />
                  بک‌لینک‌ها
                </span>
                <p className="font-display font-extrabold text-[19px] mt-1.5 leading-none counter-up">74</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
                <span className="flex items-center gap-1.5 text-[10.5px] u-color-text-tertiary">
                  <span className="size-1.5 rounded-full shrink-0 u-background-color-success-500" />
                  Technical
                </span>
                <p className="font-display font-extrabold text-[19px] mt-1.5 leading-none counter-up">92</p>
              </div>
            </div>
          </div>
          {/* Weekly Ranking Movement */}
          <div className="surface-card col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-2">
              <h2 className="font-display font-bold text-[15px]">Weekly Ranking Movement</h2>
              <button type="button" className="header-icon-btn" aria-label="گزینه‌های بیشتر">
                <i className="icon-dots-vertical text-[13px]" />
              </button>
            </div>
            <p className="text-[11.5px] mb-2 u-color-text-tertiary">Best → worst SERP position reached per day</p>
            {/* No fixed-height wrapper: the chart renders taller than u-height-280px. */}
            <Chart
              type="rangeBar"
              height={280}
              options={weeklyRankRangeOptions(palette)}
              series={weeklyRankRangeSeries}
            />
          </div>
        </div>
        {/* ============ Row 2: AI SEO Intelligence Center ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-8 rounded-2xl p-5 lg:p-6 animate-rise-in u-background-linear-gradient-150deg-color-mix-in-oklab-color-p">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="grid place-items-center size-9 rounded-lg badge-solid-accent">
                <i className="icon-sparkle text-[16px]" />
              </span>
              <div>
                <h2 className="font-display font-bold text-[15px]">AI SEO Intelligence Center</h2>
                <p className="text-[11px] u-color-text-tertiary">
                  Recommendations synthesized from ranking, crawl, backlink &amp; competitor signals
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="rounded-xl p-3 is-interactive u-background-surface-raised_border-1px-solid-border-subtle">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="badge-soft badge-success !text-[9.5px]">اثرگذاری بالا</span>
                  <span className="text-[10.5px] u-color-text-tertiary">Est. +8% traffic</span>
                </div>
                <p className="text-[12px] font-medium leading-snug">
                  Add FAQ &amp; HowTo schema to <strong>/platform</strong> — 4 competitors currently own Featured
                  Snippets on overlapping queries.
                </p>
              </div>
              <div className="rounded-xl p-3 is-interactive u-background-surface-raised_border-1px-solid-border-subtle">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="badge-soft badge-warning !text-[9.5px]">نیازمند اقدام</span>
                  <span className="text-[10.5px] u-color-text-tertiary">CLS 0.21</span>
                </div>
                <p className="text-[12px] font-medium leading-snug">
                  Fix render-blocking CSS on <strong>/platform</strong> hero — layout shift is suppressing 5 keywords
                  from Top 5.
                </p>
              </div>
              <div className="rounded-xl p-3 is-interactive u-background-surface-raised_border-1px-solid-border-subtle">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="badge-soft badge-info !text-[9.5px]">فرصت</span>
                  <span className="text-[10.5px] u-color-text-tertiary">Vol. 2,400</span>
                </div>
                <p className="text-[12px] font-medium leading-snug">
                  Publish a "yourbrand vs competitor-a" comparison page — low competition, high commercial intent.
                </p>
              </div>
              <div className="rounded-xl p-3 is-interactive u-background-surface-raised_border-1px-solid-border-subtle">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="badge-soft badge-danger !text-[9.5px]">ریسک</span>
                  <span className="text-[10.5px] u-color-text-tertiary">18 links</span>
                </div>
                <p className="text-[12px] font-medium leading-snug">
                  Disavow 18 toxic backlinks from low-quality directory networks flagged this audit.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary w-full !text-[12px] mt-4"
              onClick={() => setCopilotOpen(true)}
            >
              <i className="icon-sparkle text-[13px]" />
              Open Full AI Copilot
            </button>
          </div>
          {/* AI Forecast callout */}
          <div className="glass-panel rounded-2xl col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in flex flex-col">
            <h2 className="font-display font-bold text-[15px] mb-1">90-Day Growth Forecast</h2>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">
              AI-projected organic sessions if current recommendations are actioned
            </p>
            {/* No fixed-height wrapper: the chart renders taller than u-height-140px. */}
            <Chart type="area" height={140} options={forecastOptions(palette)} series={forecastSeries} />
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">Projected Sessions</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">248K/mo</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">اطمینان</p>
                <p className="font-display font-bold text-[16px] mt-0.5 text-[color:var(--color-success-600)]">زیاد</p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Row 3: Organic Traffic Intelligence + Search Intent ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-8 rounded-2xl p-5 lg:p-6 relative overflow-hidden animate-rise-in u-background-surface-raised_border-1px-solid-border-subtle_box">
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(70%_100%_at_100%_0%,color-mix(in_oklab,var(--color-primary-500)_6%,transparent),transparent_60%)]" />
            <div className="relative flex items-center gap-3 mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Organic Traffic Intelligence</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Sessions by channel, last 6 months</p>
              </div>
            </div>
            <div className="relative flex items-center gap-4 mb-3 text-[11px] font-semibold u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full shrink-0 bg-[#3B82F6]" />
                Organic
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full shrink-0 bg-[#8B5CF6]" />
                Direct
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full shrink-0 u-background-187f65" />
                Referral
              </span>
            </div>
            <div className="relative space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold w-8 shrink-0 u-color-text-tertiary">فوریه</span>
                <div className="flex-1 flex items-center gap-0.5 h-4">
                  <div className="h-full rounded-l w-[52.6%] bg-[#3B82F6]" title="Organic 98.0K" />
                  <div className="h-full w-[18.3%] bg-[#8B5CF6]" title="Direct 34.0K" />
                  <div className="h-full rounded-r w-[11.3%] bg-[#187F65]" title="Referral 21.0K" />
                </div>
                <span className="text-[11px] font-semibold w-14 text-right shrink-0">153.0K</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold w-8 shrink-0 u-color-text-tertiary">مارس</span>
                <div className="flex-1 flex items-center gap-0.5 h-4">
                  <div className="h-full rounded-l w-[58.2%] bg-[#3B82F6]" title="Organic 112.0K" />
                  <div className="h-full w-[18.2%] bg-[#8B5CF6]" title="Direct 35.0K" />
                  <div className="h-full rounded-r u-width-11-7_background-187f65" title="Referral 22.5K" />
                </div>
                <span className="text-[11px] font-semibold w-14 text-right shrink-0">169.5K</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold w-8 shrink-0 u-color-text-tertiary">آوریل</span>
                <div className="flex-1 flex items-center gap-0.5 h-4">
                  <div className="h-full rounded-l w-[61.4%] bg-[#3B82F6]" title="Organic 121.0K" />
                  <div className="h-full w-[16.7%] bg-[#8B5CF6]" title="Direct 33.0K" />
                  <div className="h-full rounded-r w-[12.2%] bg-[#187F65]" title="Referral 24.0K" />
                </div>
                <span className="text-[11px] font-semibold w-14 text-right shrink-0">178.0K</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold w-8 shrink-0 u-color-text-tertiary">مه</span>
                <div className="flex-1 flex items-center gap-0.5 h-4">
                  <div className="h-full rounded-l w-[63.9%] bg-[#3B82F6]" title="Organic 138.0K" />
                  <div className="h-full w-[17.1%] bg-[#8B5CF6]" title="Direct 37.0K" />
                  <div className="h-full rounded-r u-width-11-7_background-187f65" title="Referral 25.2K" />
                </div>
                <span className="text-[11px] font-semibold w-14 text-right shrink-0">200.2K</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold w-8 shrink-0 u-color-text-tertiary">ژوئن</span>
                <div className="flex-1 flex items-center gap-0.5 h-4">
                  <div className="h-full rounded-l w-[65.9%] bg-[#3B82F6]" title="Organic 156.0K" />
                  <div className="h-full w-[16.5%] bg-[#8B5CF6]" title="Direct 39.0K" />
                  <div className="h-full rounded-r u-width-11-7_background-187f65" title="Referral 27.8K" />
                </div>
                <span className="text-[11px] font-semibold w-14 text-right shrink-0">222.8K</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold w-8 shrink-0">ژوئیه</span>
                <div className="flex-1 flex items-center gap-0.5 h-4">
                  <div className="h-full rounded-l w-[72.5%] bg-[#3B82F6]" title="Organic 186.4K" />
                  <div className="h-full w-[16.0%] bg-[#8B5CF6]" title="Direct 41.2K" />
                  <div className="h-full rounded-r w-[11.5%] bg-[#187F65]" title="Referral 29.6K" />
                </div>
                <span className="text-[11px] font-bold w-14 text-right shrink-0">257.2K</span>
              </div>
            </div>
            <div className="ai-callout rounded-xl p-3 mt-5 relative">
              <p className="text-[11.5px] leading-snug font-medium">
                <i className="icon-sparkle text-[10px]" /> Organic now drives <strong>72.5%</strong> of sessions, up
                from 64% in Feb — content and backlink investments are compounding faster than paid-adjacent channels.
              </p>
            </div>
          </div>
          {/* Search Intent Analysis — funnel */}
          <div className="col-span-12 lg:col-span-4 rounded-2xl p-5 lg:p-6 relative overflow-hidden animate-rise-in u-background-surface-raised_border-1px-solid-border-subtle_box">
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(70%_90%_at_0%_0%,color-mix(in_oklab,var(--color-accent-500)_6%,transparent),transparent_60%)]" />
            <div className="relative flex items-center gap-3 mb-5">
              <div>
                <h2 className="font-display font-bold text-[15px]">Search Intent Funnel</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">21,940 keywords ranked by intent</p>
              </div>
            </div>
            <div className="relative flex flex-col items-center gap-1.5">
              <div className="rounded-lg py-2.5 flex items-center justify-center gap-2 text-[12px] font-semibold w-[100%] bg-[color-mix(in_oklab,#187F65_16%,transparent)] text-[#187F65]">
                Informational <span className="font-bold">41% · 8,995</span>
              </div>
              <i className="icon-chevron-down text-[11px] u-color-text-tertiary" />
              <div className="rounded-lg py-2.5 flex items-center justify-center gap-2 text-[12px] font-semibold w-[85%] bg-[color-mix(in_oklab,#3B82F6_16%,transparent)] text-[#3B82F6]">
                Commercial <span className="font-bold">26% · 5,704</span>
              </div>
              <i className="icon-chevron-down text-[11px] u-color-text-tertiary" />
              <div className="rounded-lg py-2.5 flex items-center justify-center gap-2 text-[12px] font-semibold w-[55%] bg-[color-mix(in_oklab,#D97706_16%,transparent)] text-[#D97706]">
                Navigational <span className="font-bold">9% · 1,975</span>
              </div>
            </div>
            <div className="ai-callout rounded-xl p-3 mt-5 relative">
              <p className="text-[11.5px] leading-snug font-medium">
                <i className="icon-sparkle text-[10px]" /> Commercial intent grew <strong>+4pts</strong> WoW — your
                strongest conversion-ready segment.
              </p>
            </div>
          </div>
        </div>
        {/* ============ Row 5: SERP Visibility + Technical SEO Health + Core Web Vitals ============ */}
        <div className="grid grid-cols-12 gap-4">
          {/* SERP Visibility chip list */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">SERP Visibility</h2>
            <div className="flex flex-wrap gap-2">
              <span className="badge-soft badge-success">
                <i className="icon-star text-[10px]" />
                Featured Snippet · 103
              </span>
              <span className="badge-soft badge-info">
                <i className="icon-help-circle text-[10px]" />
                People Also Ask · 368
              </span>
              <span className="badge-soft badge-accent">
                <i className="icon-image text-[10px]" />
                Image Pack · 71
              </span>
              <span className="badge-soft badge-warning">
                <i className="icon-video text-[10px]" />
                Video Result · 29
              </span>
              <span className="badge-soft badge-primary">
                <i className="icon-map-pin text-[10px]" />
                Local Pack · 12
              </span>
              <span className="badge-soft badge-neutral">
                <i className="icon-shopping-bag text-[10px]" />
                Sitelinks · 168
              </span>
              <span className="badge-soft badge-neutral">
                <i className="icon-newspaper text-[10px]" />
                Top Stories · 6
              </span>
            </div>
            <h3 className="text-[12px] font-bold uppercase tracking-wide mt-5 mb-2 u-color-text-tertiary">
              Feature Placement Trend
            </h3>
            {/* No fixed-height wrapper: the chart renders taller than u-height-90px. */}
            <Chart type="area" height={90} options={serpTrendOptions(palette)} series={serpTrendSeries} />
          </div>
          {/* Technical SEO Health */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Technical SEO Health</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Latest crawl · 14,860 pages scanned</p>
              </div>
              <span className="badge-soft badge-warning !text-[10px]">37 issues</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-danger-500-14-transparen-2">
                  <i className="icon-alert-triangle text-[15px] u-color-color-danger-500" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium">Broken internal links</p>
                  <div className="h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-58_background-color-danger-500" />
                  </div>
                </div>
                <span className="text-[12px] font-semibold shrink-0">21</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-warning-500-14-transpare">
                  <i className="icon-file-text text-[15px] u-color-color-warning-500" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium">Missing meta descriptions</p>
                  <div className="h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-70_background-color-warning-500" />
                  </div>
                </div>
                <span className="text-[12px] font-semibold shrink-0">26</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-info-500-14-transparent">
                  <i className="icon-image text-[15px] u-color-color-info-500" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium">Images missing alt text</p>
                  <div className="h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-46_background-color-info-500" />
                  </div>
                </div>
                <span className="text-[12px] font-semibold shrink-0">17</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[color-mix(in_oklab,var(--color-accent-500)_14%,transparent)]">
                  <i className="icon-copy text-[15px] u-color-color-accent-500" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium">Duplicate title tags</p>
                  <div className="h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full w-[32%] bg-[var(--color-accent-500)]" />
                  </div>
                </div>
                <span className="text-[12px] font-semibold shrink-0">12</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-success-500-14-transpare-2">
                  <i className="icon-clock text-[15px] u-color-color-success-500" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium">Slow page load (&gt;3s)</p>
                  <div className="h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full w-[24%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
                <span className="text-[12px] font-semibold shrink-0">9</span>
              </div>
            </div>
          </div>
          {/* Core Web Vitals */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Core Web Vitals</h2>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="mx-auto rounded-full grid place-items-center w-[58px] h-[58px] bg-[conic-gradient(var(--color-success-500)_0%_92%,var(--surface-sunken)_92%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-46px_height-46px_background-surface-raised">
                    <span className="text-[11px] font-bold">1.8s</span>
                  </div>
                </div>
                <p className="text-[10px] mt-1.5 font-semibold u-color-text-secondary">LCP</p>
                <span className="badge-soft badge-success mt-1 !text-[9px]">خوب</span>
              </div>
              <div>
                <div className="mx-auto rounded-full grid place-items-center w-[58px] h-[58px] bg-[conic-gradient(var(--color-success-500)_0%_96%,var(--surface-sunken)_96%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-46px_height-46px_background-surface-raised">
                    <span className="text-[11px] font-bold">38ms</span>
                  </div>
                </div>
                <p className="text-[10px] mt-1.5 font-semibold u-color-text-secondary">INP</p>
                <span className="badge-soft badge-success mt-1 !text-[9px]">خوب</span>
              </div>
              <div>
                <div className="mx-auto rounded-full grid place-items-center w-[58px] h-[58px] bg-[conic-gradient(var(--color-warning-500)_0%_61%,var(--surface-sunken)_61%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-46px_height-46px_background-surface-raised">
                    <span className="text-[11px] font-bold">0.21</span>
                  </div>
                </div>
                <p className="text-[10px] mt-1.5 font-semibold u-color-text-secondary">CLS</p>
                <span className="badge-soft badge-warning mt-1 !text-[9px]">Needs Work</span>
              </div>
            </div>
            <div className="my-4 u-border-top-1px-solid-border-subtle" />
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="mx-auto rounded-full grid place-items-center w-[58px] h-[58px] bg-[conic-gradient(var(--color-success-500)_0%_89%,var(--surface-sunken)_89%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-46px_height-46px_background-surface-raised">
                    <span className="text-[11px] font-bold">0.9s</span>
                  </div>
                </div>
                <p className="text-[10px] mt-1.5 font-semibold u-color-text-secondary">FCP</p>
                <span className="badge-soft badge-success mt-1 !text-[9px]">خوب</span>
              </div>
              <div>
                <div className="mx-auto rounded-full grid place-items-center w-[58px] h-[58px] bg-[conic-gradient(var(--color-warning-500)_0%_58%,var(--surface-sunken)_58%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-46px_height-46px_background-surface-raised">
                    <span className="text-[11px] font-bold">620ms</span>
                  </div>
                </div>
                <p className="text-[10px] mt-1.5 font-semibold u-color-text-secondary">TTFB</p>
                <span className="badge-soft badge-warning mt-1 !text-[9px]">Needs Work</span>
              </div>
              <div>
                <div className="mx-auto rounded-full grid place-items-center w-[58px] h-[58px] bg-[conic-gradient(var(--color-success-500)_0%_94%,var(--surface-sunken)_94%_100%)]">
                  <div className="rounded-full grid place-items-center u-width-46px_height-46px_background-surface-raised">
                    <span className="text-[11px] font-bold">1.4s</span>
                  </div>
                </div>
                <p className="text-[10px] mt-1.5 font-semibold u-color-text-secondary">Speed Index</p>
                <span className="badge-soft badge-success mt-1 !text-[9px]">خوب</span>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Row 6: Backlink Intelligence + Competitor Intelligence ============ */}
        <div className="grid grid-cols-12 gap-4">
          {/* Backlink Intelligence */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Backlink Intelligence</h2>
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Total Backlinks</p>
                <p className="font-display font-bold text-[16px] mt-0.5 counter-up">58,240</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">New</p>
                <p className="font-display font-bold text-[16px] mt-0.5 text-[color:var(--color-success-600)] counter-up">
                  +2,140
                </p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-surface-sunken">
                <p className="text-[10px] u-color-text-tertiary">Lost</p>
                <p className="font-display font-bold text-[16px] mt-0.5 text-[color:var(--color-danger-500)] counter-up">
                  -318
                </p>
              </div>
            </div>
            <div className="relative h-20 rounded-lg overflow-hidden u-background-surface-sunken">
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                <polygon
                  points="0,32 20,28 40,24 60,18 80,12 100,6 100,20 80,24 60,28 40,32 20,34 0,36"
                  fill="var(--color-accent-500)"
                  opacity="0.15"
                />
                <polyline
                  points="0,32 20,28 40,24 60,18 80,12 100,6"
                  fill="none"
                  stroke="var(--color-accent-500)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="text-[10.5px] mt-1.5 mb-4 u-color-text-tertiary">
              Referring domains trend, last 6 months — 4,206 total
            </p>
            <h3 className="text-[12px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">
              Anchor Text Distribution
            </h3>
            <ul className="space-y-2.5">
              <li className="flex items-center justify-between text-[12px] py-1">
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="size-2 rounded-full shrink-0 u-background-color-primary-500" />
                  Branded
                </span>
                <span className="u-color-text-tertiary">44%</span>
              </li>
              <li className="flex items-center justify-between text-[12px] py-1">
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="size-2 rounded-full shrink-0 u-background-color-accent-500" />
                  Exact match
                </span>
                <span className="u-color-text-tertiary">19%</span>
              </li>
              <li className="flex items-center justify-between text-[12px] py-1">
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="size-2 rounded-full shrink-0 u-background-color-info-500" />
                  Generic ("click here")
                </span>
                <span className="u-color-text-tertiary">16%</span>
              </li>
            </ul>
          </div>
          {/* Competitor Intelligence */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Competitor Intelligence</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">yourbrand.com vs. top organic competitors</p>
              </div>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[560px]">
                <thead>
                  <tr>
                    <th scope="col">دامنه</th>
                    <th scope="col">نمایش</th>
                    <th scope="col">Keywords</th>
                    <th scope="col">Est. Traffic</th>
                    <th scope="col">DR</th>
                    <th scope="col">بک‌لینک‌ها</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-[color-mix(in_oklab,var(--color-primary-500)_6%,transparent)]">
                    <td className="font-semibold flex items-center gap-2">
                      <span className="size-2 rounded-full shrink-0 u-background-color-primary-600" />
                      yourbrand.com
                    </td>
                    <td className="font-semibold">88.4%</td>
                    <td>21,940</td>
                    <td>186K/mo</td>
                    <td>68</td>
                    <td>58.2K</td>
                  </tr>
                  <tr>
                    <td className="font-medium flex items-center gap-2">
                      <span className="size-2 rounded-full shrink-0 u-background-color-danger-500" />
                      competitor-a.com
                    </td>
                    <td>92.1%</td>
                    <td>29,410</td>
                    <td>241K/mo</td>
                    <td>76</td>
                    <td>91.6K</td>
                  </tr>
                  <tr>
                    <td className="font-medium flex items-center gap-2">
                      <span className="size-2 rounded-full shrink-0 u-background-color-warning-500" />
                      competitor-b.io
                    </td>
                    <td>64.7%</td>
                    <td>14,280</td>
                    <td>103K/mo</td>
                    <td>58</td>
                    <td>34.9K</td>
                  </tr>
                  <tr>
                    <td className="font-medium flex items-center gap-2">
                      <span className="size-2 rounded-full shrink-0 u-background-color-info-500" />
                      rivalstack.co
                    </td>
                    <td>53.9%</td>
                    <td>11,020</td>
                    <td>78K/mo</td>
                    <td>51</td>
                    <td>22.4K</td>
                  </tr>
                  <tr>
                    <td className="font-medium flex items-center gap-2">
                      <span className="size-2 rounded-full shrink-0 u-background-color-accent-500" />
                      northstack.dev
                    </td>
                    <td>41.2%</td>
                    <td>8,140</td>
                    <td>52K/mo</td>
                    <td>44</td>
                    <td>16.1K</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="ai-callout rounded-xl p-3 mt-4">
              <p className="text-[12px] leading-snug font-medium">
                <i className="icon-sparkle text-[11px]" /> You trail <strong>competitor-a.com</strong> by 3.7pts
                visibility and 91.6K vs your 58.2K backlinks — but lead <strong>3 of 5</strong> rivals on Domain Rating
                growth this quarter.
              </p>
            </div>
          </div>
        </div>
        {/* ============ Row 7: Content Performance + AI SEO Alerts ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[15px]">Content Performance</h2>
              <Link to="#" className="text-[11.5px] font-semibold u-color-color-primary-600">
                View all pages
              </Link>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[560px]">
                <thead>
                  <tr>
                    <th scope="col">Page</th>
                    <th scope="col">Sessions</th>
                    <th scope="col">نرخ پرش</th>
                    <th scope="col">Avg. Time</th>
                    <th scope="col">Conversions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-medium">/features</td>
                    <td className="font-semibold">31,640</td>
                    <td className="u-color-color-success-600">27.8%</td>
                    <td>3m 34s</td>
                    <td>1,108</td>
                  </tr>
                  <tr>
                    <td className="font-medium">/pricing</td>
                    <td className="font-semibold">24,910</td>
                    <td className="u-color-color-success-600">25.1%</td>
                    <td>2m 58s</td>
                    <td>1,562</td>
                  </tr>
                  <tr>
                    <td className="font-medium">/blog/edge-computing</td>
                    <td className="font-semibold">18,220</td>
                    <td className="u-color-color-warning-600-var-color-warning-500">49.6%</td>
                    <td>2m 10s</td>
                    <td>124</td>
                  </tr>
                  <tr>
                    <td className="font-medium">/platform</td>
                    <td className="font-semibold">15,380</td>
                    <td className="u-color-color-danger-500">58.4%</td>
                    <td>1m 26s</td>
                    <td>73</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* AI SEO Alerts */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[15px]">AI SEO Alerts</h2>
              <span className="badge-soft badge-danger">
                <span className="relative flex size-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-danger-500" />
                  <span className="relative inline-flex rounded-full size-1.5 u-background-color-danger-500" />
                </span>
                2 critical
              </span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5 p-2.5 u-background-color-mix-in-oklab-color-danger-500-8-surface-sun">
                <span className="relative flex size-2 mt-1 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-danger-500" />
                  <span className="relative inline-flex rounded-full size-2 u-background-color-danger-500" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold">Manual action warning — thin content</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Flagged 2 hours ago · 4 URLs affected</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5 p-2.5 u-background-color-mix-in-oklab-color-danger-500-8-surface-sun">
                <span className="relative flex size-2 mt-1 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-danger-500" />
                  <span className="relative inline-flex rounded-full size-2 u-background-color-danger-500" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold">Mobile usability errors spiked</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Flagged 5 hours ago · 29 pages</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5 p-2.5 u-background-color-mix-in-oklab-color-warning-500-8-surface-su">
                <span className="relative flex size-2 mt-1 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-warning-500" />
                  <span className="relative inline-flex rounded-full size-2 u-background-color-warning-500" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold">Coverage drop — 54 pages excluded</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Flagged yesterday · noindex detected</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Row 8: SEO Activity Timeline + SEO Tasks + Content Opportunities ============ */}
        <div className="grid grid-cols-12 gap-4">
          {/* SEO Activity Timeline */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">SEO Activity Timeline</h2>
            <ol className="relative ms-2 space-y-5 border-s u-border-color-border-subtle">
              <li className="ps-4 relative">
                <span className="absolute -start-[5px] top-1 size-2.5 rounded-full u-background-color-success-500" />
                <p className="text-[11px] u-color-text-tertiary">Jul 23, 2026 · 07:20</p>
                <p className="text-[12.5px] font-semibold mt-0.5">
                  "enterprise workflow automation software" jumped 14 → 3
                </p>
              </li>
              <li className="ps-4 relative">
                <span className="absolute -start-[5px] top-1 size-2.5 rounded-full u-background-color-danger-500" />
                <p className="text-[11px] u-color-text-tertiary">Jul 22, 2026 · 19:12</p>
                <p className="text-[12.5px] font-semibold mt-0.5">
                  "cloud analytics dashboard software" dropped 21 → 29
                </p>
              </li>
              <li className="ps-4 relative">
                <span className="absolute -start-[5px] top-1 size-2.5 rounded-full u-background-color-success-500" />
                <p className="text-[11px] u-color-text-tertiary">Jul 21, 2026 · 10:44</p>
                <p className="text-[12.5px] font-semibold mt-0.5">
                  Featured Snippet won for "iot fleet management platform"
                </p>
              </li>
              <li className="ps-4 relative">
                <span className="absolute -start-[5px] top-1 size-2.5 rounded-full u-background-color-warning-500" />
                <p className="text-[11px] u-color-text-tertiary">Jul 19, 2026 · 16:05</p>
                <p className="text-[12.5px] font-semibold mt-0.5">
                  "rest api integration best practices" volatile — swinging 3-8
                </p>
              </li>
            </ol>
          </div>
          {/* SEO Tasks checklist */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">SEO Tasks</h2>
              <span className="badge-soft badge-info">
                {completedTasks} / {SEO_TASK_TOTAL} done
              </span>
            </div>
            <ul className="space-y-2.5 text-[12.5px]">
              {seoTasks.map((task) => (
                <li key={task.id} className="flex items-center gap-2.5 py-2">
                  <input
                    id={`seo-task-${task.id}`}
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                    className="rounded u-accent-color-color-primary-600"
                  />
                  <label
                    htmlFor={`seo-task-${task.id}`}
                    className={task.done ? "line-through u-color-text-tertiary" : undefined}
                  >
                    {task.label}
                  </label>
                </li>
              ))}
            </ul>
          </div>
          {/* Content Opportunities */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px]">Content Opportunities</h2>
              <span className="badge-soft badge-success !text-[10px]">Opportunity Score</span>
            </div>
            <ul className="space-y-3 flex-1">
              <li className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="grid place-items-center rounded-full font-display font-extrabold text-[11px] shrink-0 w-[22px] h-[22px] bg-[color-mix(in_oklab,var(--color-success-500)_18%,transparent)] text-[var(--color-success-600)]">
                    1
                  </span>
                  <p className="text-[12.5px] font-semibold truncate flex-1">"headless cms comparison 2026"</p>
                  <span className="text-[11px] font-bold shrink-0 u-color-color-success-600">92</span>
                </div>
                <div className="h-1.5 overflow-hidden mb-2 u-background-surface-raised">
                  <div className="h-full u-width-92_background-color-success-500" />
                </div>
                <p className="text-[10px] u-color-text-tertiary">Vol. 3,800 · Difficulty 22 · Content Gap</p>
              </li>
              <li className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="grid place-items-center rounded-full font-display font-extrabold text-[11px] shrink-0 w-[22px] h-[22px] bg-[color-mix(in_oklab,var(--color-info-500)_18%,transparent)] text-[var(--color-info-600,var(--color-info-500))]">
                    2
                  </span>
                  <p className="text-[12.5px] font-semibold truncate flex-1">"saas pricing models explained"</p>
                  <span className="text-[11px] font-bold shrink-0 u-color-color-info-500">81</span>
                </div>
                <div className="h-1.5 overflow-hidden mb-2 u-background-surface-raised">
                  <div className="h-full u-width-81_background-color-info-500" />
                </div>
                <p className="text-[10px] u-color-text-tertiary">Vol. 2,900 · Difficulty 29 · Content Gap</p>
              </li>
              <li className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="grid place-items-center rounded-full font-display font-extrabold text-[11px] shrink-0 w-[22px] h-[22px] bg-[color-mix(in_oklab,var(--color-accent-500)_18%,transparent)] text-[var(--color-accent-500)]">
                    3
                  </span>
                  <p className="text-[12.5px] font-semibold truncate flex-1">"api rate limiting strategies"</p>
                  <span className="text-[11px] font-bold shrink-0 u-color-color-accent-500">76</span>
                </div>
                <div className="h-1.5 overflow-hidden mb-2 u-background-surface-raised">
                  <div className="h-full w-[76%] bg-[var(--color-accent-500)]" />
                </div>
                <p className="text-[10px] u-color-text-tertiary">Vol. 2,100 · Difficulty 16 · Content Gap</p>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Row 9: Keyword Intelligence Hub ============ */}
        <div className="grid grid-cols-12 gap-4">
          <div className="surface-card is-interactive col-span-12 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Keyword Intelligence Hub</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Volume, difficulty, intent &amp; 7-day rank movement
                </p>
              </div>
              <span className="badge-soft badge-info">21,940 tracked</span>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[760px]">
                <thead>
                  <tr>
                    <th scope="col">کلمه کلیدی</th>
                    <th scope="col">حجم</th>
                    <th scope="col">سختی</th>
                    <th scope="col">Intent</th>
                    <th scope="col">رتبه</th>
                    <th scope="col">Δ 7d</th>
                    <th scope="col">نشانی</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View keyword ${keywords[0].keyword}`}
                    onClick={() => setSelectedKeyword({ keyword: keywords[0], index: 0 })}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedKeyword({ keyword: keywords[0], index: 0 });
                      }
                    }}
                  >
                    <td className="font-semibold">enterprise workflow automation software</td>
                    <td>22,200</td>
                    <td>
                      <span className="badge-soft badge-warning !text-[10px]">62</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-info !text-[10px]">تجاری</span>
                    </td>
                    <td className="font-semibold">3</td>
                    <td>
                      <span className="font-semibold u-color-color-success-600">
                        <i className="icon-arrow-up text-[10px]" /> 11
                      </span>
                    </td>
                    <td className="truncate max-w-[140px] u-color-text-tertiary">/features</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View keyword ${keywords[1].keyword}`}
                    onClick={() => setSelectedKeyword({ keyword: keywords[1], index: 1 })}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedKeyword({ keyword: keywords[1], index: 1 });
                      }
                    }}
                  >
                    <td className="font-semibold">iot fleet management platform</td>
                    <td>7,900</td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">38</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-info !text-[10px]">تجاری</span>
                    </td>
                    <td className="font-semibold">2</td>
                    <td>
                      <span className="font-semibold u-color-color-success-600">
                        <i className="icon-arrow-up text-[10px]" /> 7
                      </span>
                    </td>
                    <td className="truncate max-w-[140px] u-color-text-tertiary">/platform</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View keyword ${keywords[2].keyword}`}
                    onClick={() => setSelectedKeyword({ keyword: keywords[2], index: 2 })}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedKeyword({ keyword: keywords[2], index: 2 });
                      }
                    }}
                  >
                    <td className="font-semibold">cloud analytics dashboard software</td>
                    <td>3,600</td>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px]">74</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-accent !text-[10px]">Transactional</span>
                    </td>
                    <td className="font-semibold">29</td>
                    <td>
                      <span className="font-semibold u-color-color-danger-500">
                        <i className="icon-arrow-down text-[10px]" /> 8
                      </span>
                    </td>
                    <td className="truncate max-w-[140px] u-color-text-tertiary">/analytics</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View keyword ${keywords[3].keyword}`}
                    onClick={() => setSelectedKeyword({ keyword: keywords[3], index: 3 })}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedKeyword({ keyword: keywords[3], index: 3 });
                      }
                    }}
                  >
                    <td className="font-semibold">enterprise saas onboarding checklist</td>
                    <td>1,500</td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">21</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-primary !text-[10px]">اطلاعاتی</span>
                    </td>
                    <td className="font-semibold">15</td>
                    <td>
                      <span className="font-semibold u-color-color-success-600">
                        <i className="icon-arrow-up text-[10px]" /> 16
                      </span>
                    </td>
                    <td className="truncate max-w-[140px] u-color-text-tertiary">/blog/onboarding</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View keyword ${keywords[4].keyword}`}
                    onClick={() => setSelectedKeyword({ keyword: keywords[4], index: 4 })}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedKeyword({ keyword: keywords[4], index: 4 });
                      }
                    }}
                  >
                    <td className="font-semibold">rest api integration best practices</td>
                    <td>5,100</td>
                    <td>
                      <span className="badge-soft badge-warning !text-[10px]">55</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-primary !text-[10px]">اطلاعاتی</span>
                    </td>
                    <td className="font-semibold">5</td>
                    <td>
                      <span className="font-semibold u-color-text-tertiary">
                        <i className="icon-minus text-[10px]" /> 0
                      </span>
                    </td>
                    <td className="truncate max-w-[140px] u-color-text-tertiary">/docs/api</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View keyword ${keywords[5].keyword}`}
                    onClick={() => setSelectedKeyword({ keyword: keywords[5], index: 5 })}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedKeyword({ keyword: keywords[5], index: 5 });
                      }
                    }}
                  >
                    <td className="font-semibold">best crm software for startups 2026</td>
                    <td>10,900</td>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px]">81</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-accent !text-[10px]">Transactional</span>
                    </td>
                    <td className="font-semibold">21</td>
                    <td>
                      <span className="font-semibold u-color-color-success-600">
                        <i className="icon-arrow-up text-[10px]" /> 19
                      </span>
                    </td>
                    <td className="truncate max-w-[140px] u-color-text-tertiary">/crm</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View keyword ${keywords[6].keyword}`}
                    onClick={() => setSelectedKeyword({ keyword: keywords[6], index: 6 })}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedKeyword({ keyword: keywords[6], index: 6 });
                      }
                    }}
                  >
                    <td className="font-semibold">what is edge computing used for</td>
                    <td>16,200</td>
                    <td>
                      <span className="badge-soft badge-warning !text-[10px]">48</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-primary !text-[10px]">اطلاعاتی</span>
                    </td>
                    <td className="font-semibold">6</td>
                    <td>
                      <span className="font-semibold u-color-color-danger-500">
                        <i className="icon-arrow-down text-[10px]" /> 3
                      </span>
                    </td>
                    <td className="truncate max-w-[140px] u-color-text-tertiary">/blog/edge-computing</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View keyword ${keywords[7].keyword}`}
                    onClick={() => setSelectedKeyword({ keyword: keywords[7], index: 7 })}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedKeyword({ keyword: keywords[7], index: 7 });
                      }
                    }}
                  >
                    <td className="font-semibold">headless cms vs traditional cms</td>
                    <td>2,800</td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">27</span>
                    </td>
                    <td>
                      <span className="badge-soft badge-info !text-[10px]">تجاری</span>
                    </td>
                    <td className="font-semibold">9</td>
                    <td>
                      <span className="font-semibold u-color-color-success-600">
                        <i className="icon-arrow-up text-[10px]" /> 4
                      </span>
                    </td>
                    <td className="truncate max-w-[140px] u-color-text-tertiary">/blog/cms</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
      <SeoAnalyticsDashboardModal
        copilotOpen={copilotOpen}
        onCopilotClose={() => setCopilotOpen(false)}
        keyword={selectedKeyword}
        onKeywordClose={() => setSelectedKeyword(null)}
      />
    </>
  );
};

export default SeoAnalyticsDashboard;
