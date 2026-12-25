import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ReviewEdit = () => {
  return (
    <>
<main className="p-4 lg:p-6 max-w-full mx-auto w-full">
<div className="flex items-center gap-3 mb-4">
<Link to={all_routes.reviewsList} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Fill Performance Review
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Priya Nair · 2026 Mid-Year Cycle
</p>
</div>
</div>
<form className="space-y-4">
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Competency Ratings
</h2>
<div className="space-y-4">
<div>
<label className="text-[12.5px] font-semibold">
Technical Skills
</label>
<div className="flex items-center gap-1 mt-1.5">
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-border-default" />
</div>
</div>
<div>
<label className="text-[12.5px] font-semibold">
Communication
</label>
<div className="flex items-center gap-1 mt-1.5">
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-border-default" />
{" "}
<i className="icon-star text-[20px] u-color-border-default" />
</div>
</div>
<div>
<label className="text-[12.5px] font-semibold">
Reliability
</label>
<div className="flex items-center gap-1 mt-1.5">
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-color-warning-500" />
{" "}
<i className="icon-star text-[20px] u-color-color-warning-500" />
</div>
</div>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Manager Feedback
</h2>
<textarea rows={5} placeholder="Summarize performance, strengths, and areas for growth…" className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle" />
</div>
</form>
</main>
<div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
<div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
<Link to={all_routes.reviewsList} className="btn btn-outline !text-[12.5px]">
ذخیره پیش‌نویس
</Link>
{" "}
<button type="button" className="btn btn-primary !text-[12.5px]">
<i className="icon-check text-[13px]" />
Submit Review
</button>
</div>
</div>
    </>
  );
};

export default ReviewEdit;
