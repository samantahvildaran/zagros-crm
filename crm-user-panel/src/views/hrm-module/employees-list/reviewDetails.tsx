import { useState } from "react";
import {
  ReviewEditModal,
  ReviewGoalsModal,
  ReviewHistoryModal,
} from "./reviewDetailsModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";

const ReviewDetails = () => {
  const [goalsOpen, setGoalsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-start justify-between gap-4">
<div className="flex items-center gap-3">
<Link to={all_routes.reviewsList} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
{" "}
<ImageWithBasePath src="assets/img/avatar/avatar-03.jpg" className="size-11 rounded-full" alt="Jordan Blake profile photo" />
<div>
<div className="flex items-center gap-2">
<h1 className="font-display font-bold text-[19px]">
Jordan Blake
</h1>
<span className="badge-soft badge-success">
تکمیل‌شده
</span>
</div>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
2026 Mid-Year Review · Reviewed by Alex Turner
</p>
</div>
</div>
<div className="flex flex-wrap items-center gap-2">
<button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setGoalsOpen(true)}>
<i className="icon-target text-[13px]" />
Goals
</button>
{" "}
<button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setHistoryOpen(true)}>
<i className="icon-history text-[13px]" />
تاریخچه
</button>
{" "}
<button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setEditOpen(true)}>
<i className="icon-edit text-[13px]" />
ویرایش
</button>
</div>
</div>
<div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
<div className="xl:col-span-4">
<div className="surface-card p-5 h-full flex flex-col items-center justify-center text-center">
<div className="relative size-28 grid place-items-center rounded-full u-background-conic-gradient-color-success-500-0-92-surface-sun">
<span className="grid place-items-center size-20 rounded-full font-bold text-[22px] u-background-surface-base">
4.6
</span>
</div>
<p className="text-[13px] font-semibold mt-4">
Exceeds Expectations
</p>
<p className="text-[11.5px] mt-1 u-color-text-tertiary">
Overall rating out of 5.0
</p>
</div>
</div>
<div className="xl:col-span-8">
<div className="surface-card p-5 h-full">
<h2 className="font-display font-bold text-[14px] mb-4">
Competency Ratings
</h2>
<div className="space-y-3.5">
<div>
<div className="flex items-center justify-between text-[12.5px] mb-1">
<span>
Technical Skills
</span>
<span className="font-semibold">
4.8 / 5
</span>
</div>
<div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full u-width-96_background-color-success-500" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12.5px] mb-1">
<span>
Communication
</span>
<span className="font-semibold">
4.3 / 5
</span>
</div>
<div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full u-width-86_background-color-primary-500" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12.5px] mb-1">
<span>
مدیریت ارشد
</span>
<span className="font-semibold">
4.0 / 5
</span>
</div>
<div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full w-[80%] bg-[var(--color-primary-500)]" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12.5px] mb-1">
<span>
Reliability
</span>
<span className="font-semibold">
4.9 / 5
</span>
</div>
<div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full u-width-98_background-color-success-500" />
</div>
</div>
</div>
</div>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-2">
Manager Feedback
</h2>
<p className="text-[12.5px] leading-relaxed u-color-text-secondary">
Jordan has consistently shipped high-quality frontend work this cycle, notably leading the migration to the new design system ahead of schedule. Communication with cross-functional teams has improved significantly. Recommend focusing on mentorship opportunities for the next cycle.
</p>
</div>
</main>

          <ReviewGoalsModal open={goalsOpen} onClose={() => setGoalsOpen(false)} />
      <ReviewHistoryModal
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
      />
      <ReviewEditModal open={editOpen} onClose={() => setEditOpen(false)} />
</>
  );
};

export default ReviewDetails;
