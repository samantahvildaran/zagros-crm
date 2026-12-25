import { useState } from "react";
import { useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import InsightDetailModal from "./insightDetailModal";
import InsightsFilterDrawer from "./insightsFilterDrawer";
import { INSIGHT_FILTERS } from "./insightsFilters";
import { insights } from "./insightsData";
import type { Insight } from "./insightsData";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const InsightsList = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [insight, setInsight] = useState<Insight | null>(null);
  const filters = useFilterDrawer(INSIGHT_FILTERS);

  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[19px]">بینش‌های هوش مصنوعی</h1>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">
        Automated observations across your data
      </p>
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <Link to={all_routes.savedInsights} className="btn btn-outline !text-[12.5px]">
        <i className="icon-bookmark text-[13px]" />
        Saved
      </Link>
      <Link
        to={all_routes.generatedReports}
        className="btn btn-outline !text-[12.5px]"
      >
        <i className="icon-file-text text-[13px]" />
        گزارش‌ها
      </Link>
      <Link
        to={all_routes.aiRecommendations}
        className="btn btn-primary !text-[12.5px]"
      >
        <i className="icon-wand-sparkles text-[13px]" />
        Recommendations
      </Link>
    </div>
  </div>
  <div className="surface-card p-3">
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="relative flex-1 min-w-[200px]">
        <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
        <input
          type="text"
          placeholder="Search insights…"
          className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
        />
      </div>
      <Select
        inputId="aiinsight_insightsList_1"
        options={[
          { value: "All Types", label: "All Types" },
          { value: "High Impact", label: "High Impact" },
          { value: "Opportunity", label: "Opportunity" },
          { value: "Medium Impact", label: "Medium Impact" },
          { value: "Trend", label: "Trend" },
        ]}
        defaultValue="All Types"
      />
      <button
        type="button"
        className="btn btn-outline !text-[12.5px]"
        onClick={() => setFilterOpen(true)}
      >
        <i className="icon-sliders-horizontal text-[13px]" />
        فیلترها
        <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
          {filters.appliedCount || filters.chips.length}
        </span>
      </button>
    </div>
  </div>
  <div
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
  >
    <button
      type="button"
      onClick={() => setInsight(insights[0])}
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-danger-500"
    >
      <span className="flex items-start justify-between gap-2">
        <span className="icon-chip is-danger size-9 shrink-0">
          <i className="icon-trending-down text-[16px]" />
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-semibold u-color-text-tertiary">
            94% conf.
          </span>
          <span className="badge-soft badge-danger">اثرگذاری بالا</span>
        </span>
      </span>
      <span className="block text-[13px] font-semibold mt-3 leading-snug">
        Mobile checkout abandonment spike
      </span>
      <span className="block text-[11.5px] mt-1.5 u-color-text-tertiary line-clamp-2">
        Checkout abandonment rose 14% this week, concentrated on mobile Safari —
        likely linked to the new payment step.
      </span>
      <span className="flex flex-wrap items-center gap-1.5 mt-3">
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          14%{" "}
          <span className="font-normal u-color-text-tertiary">abandonment</span>
        </span>
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          $18.2K{" "}
          <span className="font-normal u-color-text-tertiary">at risk</span>
        </span>
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
        <span className="badge-soft badge-neutral !text-[10px]">فروش</span>
        <span className="text-[11px] u-color-text-tertiary">2 hours ago</span>
      </span>
    </button>
    <button
      type="button"
      onClick={() => setInsight(insights[1])}
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-success-500"
    >
      <span className="flex items-start justify-between gap-2">
        <span className="icon-chip is-success size-9 shrink-0">
          <i className="icon-trending-up text-[16px]" />
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-semibold u-color-text-tertiary">
            88% conf.
          </span>
          <span className="badge-soft badge-success">فرصت</span>
        </span>
      </span>
      <span className="block text-[13px] font-semibold mt-3 leading-snug">
        Email campaign outperforming benchmark by 3.2x
      </span>
      <span className="block text-[11.5px] mt-1.5 u-color-text-tertiary line-clamp-2">
        The 'Summer Refresh' campaign is converting well above average, driven
        by a strong subject line and segment targeting.
      </span>
      <span className="flex flex-wrap items-center gap-1.5 mt-3">
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          24.6%{" "}
          <span className="font-normal u-color-text-tertiary">open rate</span>
        </span>
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          +$9.4K{" "}
          <span className="font-normal u-color-text-tertiary">revenue</span>
        </span>
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
        <span className="badge-soft badge-neutral !text-[10px]">فروش</span>
        <span className="text-[11px] u-color-text-tertiary">5 hours ago</span>
      </span>
    </button>
    <button
      type="button"
      onClick={() => setInsight(insights[2])}
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-warning-500"
    >
      <span className="flex items-start justify-between gap-2">
        <span className="icon-chip is-warning size-9 shrink-0">
          <i className="icon-triangle-alert text-[16px]" />
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-semibold u-color-text-tertiary">
            91% conf.
          </span>
          <span className="badge-soft badge-warning">Medium Impact</span>
        </span>
      </span>
      <span className="block text-[13px] font-semibold mt-3 leading-snug">
        Inventory for SKU-4471 projected to run out in 6 days
      </span>
      <span className="block text-[11.5px] mt-1.5 u-color-text-tertiary line-clamp-2">
        Based on the last 14 days of sell-through velocity, this SKU will be out
        of stock by Aug 2.
      </span>
      <span className="flex flex-wrap items-center gap-1.5 mt-3">
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          42/day{" "}
          <span className="font-normal u-color-text-tertiary">
            sell-through
          </span>
        </span>
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          252{" "}
          <span className="font-normal u-color-text-tertiary">units left</span>
        </span>
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
        <span className="badge-soft badge-neutral !text-[10px]">موجودی</span>
        <span className="text-[11px] u-color-text-tertiary">دیروز</span>
      </span>
    </button>
    <button
      type="button"
      onClick={() => setInsight(insights[3])}
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-info-500"
    >
      <span className="flex items-start justify-between gap-2">
        <span className="icon-chip is-info size-9 shrink-0">
          <i className="icon-users text-[16px]" />
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-semibold u-color-text-tertiary">
            83% conf.
          </span>
          <span className="badge-soft badge-info">روند</span>
        </span>
      </span>
      <span className="block text-[13px] font-semibold mt-3 leading-snug">
        New customer segment forming around bundle purchases
      </span>
      <span className="block text-[11.5px] mt-1.5 u-color-text-tertiary line-clamp-2">
        A cluster of ~1,200 customers is emerging who exclusively buy multi-item
        bundles rather than single products.
      </span>
      <span className="flex flex-wrap items-center gap-1.5 mt-3">
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          1,204{" "}
          <span className="font-normal u-color-text-tertiary">customers</span>
        </span>
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          $86{" "}
          <span className="font-normal u-color-text-tertiary">avg. order</span>
        </span>
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
        <span className="badge-soft badge-neutral !text-[10px]">مشتریان</span>
        <span className="text-[11px] u-color-text-tertiary">2 days ago</span>
      </span>
    </button>
    <button
      type="button"
      onClick={() => setInsight(insights[4])}
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-danger-500"
    >
      <span className="flex items-start justify-between gap-2">
        <span className="icon-chip is-danger size-9 shrink-0">
          <i className="icon-clock-alert text-[16px]" />
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-semibold u-color-text-tertiary">
            95% conf.
          </span>
          <span className="badge-soft badge-danger">اثرگذاری بالا</span>
        </span>
      </span>
      <span className="block text-[13px] font-semibold mt-3 leading-snug">
        Average support response time up 40% this month
      </span>
      <span className="block text-[11.5px] mt-1.5 u-color-text-tertiary line-clamp-2">
        First-response time has climbed from 2h 10m to 3h 02m, correlating with
        a 22% rise in ticket volume.
      </span>
      <span className="flex flex-wrap items-center gap-1.5 mt-3">
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          +22%{" "}
          <span className="font-normal u-color-text-tertiary">tickets</span>
        </span>
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          -6pts <span className="font-normal u-color-text-tertiary">CSAT</span>
        </span>
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
        <span className="badge-soft badge-neutral !text-[10px]">پشتیبانی</span>
        <span className="text-[11px] u-color-text-tertiary">3 days ago</span>
      </span>
    </button>
    <button
      type="button"
      onClick={() => setInsight(insights[5])}
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-success-500"
    >
      <span className="flex items-start justify-between gap-2">
        <span className="icon-chip is-success size-9 shrink-0">
          <i className="icon-target text-[16px]" />
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-semibold u-color-text-tertiary">
            90% conf.
          </span>
          <span className="badge-soft badge-success">فرصت</span>
        </span>
      </span>
      <span className="block text-[13px] font-semibold mt-3 leading-snug">
        Cross-sell potential detected between Templates and Add-ons
      </span>
      <span className="block text-[11.5px] mt-1.5 u-color-text-tertiary line-clamp-2">
        Customers who buy Templates are 4.6x more likely to purchase Add-ons
        within 14 days than the general base.
      </span>
      <span className="flex flex-wrap items-center gap-1.5 mt-3">
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          4.6x{" "}
          <span className="font-normal u-color-text-tertiary">affinity</span>
        </span>
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          +$12K{" "}
          <span className="font-normal u-color-text-tertiary">upside</span>
        </span>
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
        <span className="badge-soft badge-neutral !text-[10px]">فروش</span>
        <span className="text-[11px] u-color-text-tertiary">4 days ago</span>
      </span>
    </button>
    <button
      type="button"
      onClick={() => setInsight(insights[6])}
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-info-500"
    >
      <span className="flex items-start justify-between gap-2">
        <span className="icon-chip is-info size-9 shrink-0">
          <i className="icon-globe text-[16px]" />
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-semibold u-color-text-tertiary">
            87% conf.
          </span>
          <span className="badge-soft badge-info">روند</span>
        </span>
      </span>
      <span className="block text-[13px] font-semibold mt-3 leading-snug">
        APAC traffic share grew from 12% to 19% this quarter
      </span>
      <span className="block text-[11.5px] mt-1.5 u-color-text-tertiary line-clamp-2">
        Session share from APAC has grown steadily, led by Singapore and India,
        without matching localized content.
      </span>
      <span className="flex flex-wrap items-center gap-1.5 mt-3">
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          +7pts <span className="font-normal u-color-text-tertiary">share</span>
        </span>
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          0{" "}
          <span className="font-normal u-color-text-tertiary">
            localized pages
          </span>
        </span>
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
        <span className="badge-soft badge-neutral !text-[10px]">مشتریان</span>
        <span className="text-[11px] u-color-text-tertiary">5 days ago</span>
      </span>
    </button>
    <button
      type="button"
      onClick={() => setInsight(insights[7])}
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-warning-500"
    >
      <span className="flex items-start justify-between gap-2">
        <span className="icon-chip is-warning size-9 shrink-0">
          <i className="icon-credit-card text-[16px]" />
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-semibold u-color-text-tertiary">
            92% conf.
          </span>
          <span className="badge-soft badge-warning">Medium Impact</span>
        </span>
      </span>
      <span className="block text-[13px] font-semibold mt-3 leading-snug">
        Failed payment retries up 22% for annual plans
      </span>
      <span className="block text-[11.5px] mt-1.5 u-color-text-tertiary line-clamp-2">
        Annual-plan renewals are seeing more card-decline retries than usual,
        mostly on expired cards.
      </span>
      <span className="flex flex-wrap items-center gap-1.5 mt-3">
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          58%{" "}
          <span className="font-normal u-color-text-tertiary">
            expired card
          </span>
        </span>
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          $21.4K{" "}
          <span className="font-normal u-color-text-tertiary">at risk</span>
        </span>
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
        <span className="badge-soft badge-neutral !text-[10px]">فروش</span>
        <span className="text-[11px] u-color-text-tertiary">6 days ago</span>
      </span>
    </button>
    <button
      type="button"
      onClick={() => setInsight(insights[8])}
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-danger-500"
    >
      <span className="flex items-start justify-between gap-2">
        <span className="icon-chip is-danger size-9 shrink-0">
          <i className="icon-user-minus text-[16px]" />
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-semibold u-color-text-tertiary">
            96% conf.
          </span>
          <span className="badge-soft badge-danger">اثرگذاری بالا</span>
        </span>
      </span>
      <span className="block text-[13px] font-semibold mt-3 leading-snug">
        Churn risk rising among free-trial users past day 10
      </span>
      <span className="block text-[11.5px] mt-1.5 u-color-text-tertiary line-clamp-2">
        Trial users who haven't completed onboarding by day 10 are converting to
        paid at half the normal rate.
      </span>
      <span className="flex flex-wrap items-center gap-1.5 mt-3">
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          -50%{" "}
          <span className="font-normal u-color-text-tertiary">conversion</span>
        </span>
        <span className="rounded-md px-2 py-1 text-[11px] font-semibold u-background-surface-sunken">
          340 <span className="font-normal u-color-text-tertiary">at risk</span>
        </span>
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
        <span className="badge-soft badge-neutral !text-[10px]">مشتریان</span>
        <span className="text-[11px] u-color-text-tertiary">1 week ago</span>
      </span>
    </button>
  </div>
</main>
      <InsightsFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        resultCount={insights.length}
      />
      <InsightDetailModal
        insight={insight}
        onClose={() => setInsight(null)}
      />
</>
  )
}

export default InsightsList