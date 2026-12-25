import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";

const LeaveRequestAdd = () => {
  return (
    <>
<main className="p-4 lg:p-6 w-full mx-auto max-w-full">
<div className="flex items-center gap-3 mb-4">
<Link to={all_routes.leaveRequestsList} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Apply for Leave
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Submit a new leave request
</p>
</div>
</div>
<form className="space-y-4">
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Leave Details
</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div className="sm:col-span-2">
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
نوع مرخصی
</label>
<div className="js-option-group grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1.5">
<button type="button" className="js-option-btn p-2.5 rounded-lg text-center u-background-color-primary-50_border-1-5px-solid-color-primary" data-active-class="js-option-btn p-2.5 rounded-lg text-center u-background-color-primary-50_border-1-5px-solid-color-primary" data-inactive-class="js-option-btn p-2.5 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-umbrella text-[15px] u-color-color-primary-600" data-active-class="icon-umbrella text-[15px] u-color-color-primary-600" data-inactive-class="icon-umbrella text-[15px] u-color-text-tertiary" />
{" "}
<span className="block text-[11px] font-semibold mt-1">
Vacation
</span>
</button>
{" "}
<button type="button" className="js-option-btn p-2.5 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent" data-active-class="js-option-btn p-2.5 rounded-lg text-center u-background-color-primary-50_border-1-5px-solid-color-primary" data-inactive-class="js-option-btn p-2.5 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-thermometer text-[15px] u-color-text-tertiary" data-active-class="icon-thermometer text-[15px] u-color-color-primary-600" data-inactive-class="icon-thermometer text-[15px] u-color-text-tertiary" />
{" "}
<span className="block text-[11px] font-semibold mt-1">
Sick
</span>
</button>
{" "}
<button type="button" className="js-option-btn p-2.5 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent" data-active-class="js-option-btn p-2.5 rounded-lg text-center u-background-color-primary-50_border-1-5px-solid-color-primary" data-inactive-class="js-option-btn p-2.5 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-baby text-[15px] u-color-text-tertiary" data-active-class="icon-baby text-[15px] u-color-color-primary-600" data-inactive-class="icon-baby text-[15px] u-color-text-tertiary" />
{" "}
<span className="block text-[11px] font-semibold mt-1">
Parental
</span>
</button>
{" "}
<button type="button" className="js-option-btn p-2.5 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent" data-active-class="js-option-btn p-2.5 rounded-lg text-center u-background-color-primary-50_border-1-5px-solid-color-primary" data-inactive-class="js-option-btn p-2.5 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-circle-slash text-[15px] u-color-text-tertiary" data-active-class="icon-circle-slash text-[15px] u-color-color-primary-600" data-inactive-class="icon-circle-slash text-[15px] u-color-text-tertiary" />
{" "}
<span className="block text-[11px] font-semibold mt-1">
پرداخت‌نشده
</span>
</button>
</div>
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
تاریخ شروع
</label>
<DatePicker />
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
تاریخ پایان
</label>
<DatePicker />
</div>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
دلیل
</h2>
<textarea rows={3} placeholder="Briefly explain the reason for your leave…" className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle" />
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Attachment (optional)
</h2>
<label className="grid place-items-center rounded-lg p-6 text-center cursor-pointer u-border-1-5px-dashed-border-default">
<span className="block">
<i className="icon-upload-cloud text-[22px] u-color-text-tertiary" />
{" "}
<span className="block text-[12px] font-semibold mt-2">
Attach a medical note or supporting document
</span>
</span>
</label>
</div>
<div className="surface-card p-5">
<div className="flex items-center justify-between">
<span className="text-[12.5px] font-medium">
Available Balance
</span>
{" "}
<span className="text-[15px] font-bold">
10 days remaining
</span>
</div>
</div>
</form>
</main>
<div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
<div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
<Link to={all_routes.leaveRequestsList} className="btn btn-outline !text-[12.5px] order-last ms-auto">
انصراف
</Link>
{" "}
<button type="button" className="btn btn-primary !text-[12.5px]">
<i className="icon-plus text-[13px]" />
Submit Request
</button>
</div>
</div>
    </>
  );
};

export default LeaveRequestAdd;
