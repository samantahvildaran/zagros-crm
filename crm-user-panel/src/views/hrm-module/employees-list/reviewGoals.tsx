import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ReviewGoals = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-3">
<div className="flex items-center gap-3">
<Link to={all_routes.reviewDetails} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Goals & OKRs
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Jordan Blake · 2026 Mid-Year Cycle
</p>
</div>
</div>
<Link to={all_routes.goalAdd} className="btn btn-primary !text-[12.5px]">
<i className="icon-plus text-[13px]" />
Add Goal
</Link>
</div>
<div className="space-y-3">
<div className="surface-card p-4">
<div className="flex items-center justify-between">
<p className="text-[13px] font-semibold">
Lead design system migration to completion
</p>
<span className="badge-soft badge-success">
طبق برنامه
</span>
</div>
<div className="w-full h-1.5 rounded-full overflow-hidden mt-3 u-background-surface-sunken">
<div className="h-full rounded-full u-width-82_background-color-success-500" />
</div>
<p className="text-[11px] mt-1.5 u-color-text-tertiary">
82% complete · Due Aug 30, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-center justify-between">
<p className="text-[13px] font-semibold">
Mentor 2 junior engineers
</p>
<span className="badge-soft badge-warning">
در معرض خطر
</span>
</div>
<div className="w-full h-1.5 rounded-full overflow-hidden mt-3 u-background-surface-sunken">
<div className="h-full rounded-full u-width-40_background-color-warning-500" />
</div>
<p className="text-[11px] mt-1.5 u-color-text-tertiary">
40% complete · Due Sep 15, 2026
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-center justify-between">
<p className="text-[13px] font-semibold">
Reduce frontend bundle size by 20%
</p>
<span className="badge-soft badge-success">
تکمیل‌شده
</span>
</div>
<div className="w-full h-1.5 rounded-full overflow-hidden mt-3 u-background-surface-sunken">
<div className="h-full rounded-full u-width-100_background-color-success-500" />
</div>
<p className="text-[11px] mt-1.5 u-color-text-tertiary">
100% complete · Completed Jun 18, 2026
</p>
</div>
</div>
</main>

    </>
  );
};

export default ReviewGoals;
