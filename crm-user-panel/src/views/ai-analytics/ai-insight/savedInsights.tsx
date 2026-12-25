import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const SavedInsights = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-3">
<div className="flex items-center gap-3">
<Link to={all_routes.insightsList} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Saved Insights
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Bookmarked for later reference
</p>
</div>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-success size-9">
<i className="icon-trending-up text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
Email campaign outperforming benchmark by 3.2x
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 21, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-info size-9">
<i className="icon-users text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
New customer segment forming around bundle purchases
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 19, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-success size-9">
<i className="icon-target text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
Cross-sell potential between Templates and Add-ons
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 17, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-danger size-9">
<i className="icon-trending-down text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
Checkout drop-off rising on mobile devices
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 15, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-warning size-9">
<i className="icon-clock text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
Support response time creeping above SLA on weekends
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 13, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-info size-9">
<i className="icon-globe text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
APAC region showing fastest month-over-month growth
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 11, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-success size-9">
<i className="icon-badge-percent text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
Discount codes driving higher repeat purchase rate
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 9, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-danger size-9">
<i className="icon-user-x text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
Trial-to-paid conversion dipping for enterprise tier
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 7, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-info size-9">
<i className="icon-package text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
Bundle SKUs outselling individual product listings
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 5, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-success size-9">
<i className="icon-mail-check text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
Re-engagement emails recovering 14% of dormant users
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 3, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-warning size-9">
<i className="icon-alert-triangle text-[16px]" />
</span>
{" "}
<button type="button" className="header-icon-btn !size-7" aria-label="حذف نشان">
<i className="icon-bookmark-x text-[13px]" />
</button>
</div>
<Link to={all_routes.insightDetails} className="text-[13px] font-semibold mt-3 block hover:underline">
API error rate spiking during peak traffic hours
</Link>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Saved Jul 1, 2026
</p>
</div>
</div>
</main>

    </>
  );
};

export default SavedInsights;
