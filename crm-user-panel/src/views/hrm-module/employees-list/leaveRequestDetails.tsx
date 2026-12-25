import { useState } from "react";
import SuccessModal from "../../../components/modal/SuccessModal";
import type { SuccessNotice } from "../../../components/modal/SuccessModal";
import { ApproveLeaveModal, RejectLeaveModal } from "./leaveRequestDetailsModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";

type LeaveStatus = { badge: string; icon: string; label: string };

const PENDING_STATUS: LeaveStatus = {
  badge: "badge-warning",
  icon: "icon-clock",
  label: "Pending Approval",
};

const LeaveRequestDetails = () => {
  const [status, setStatus] = useState<LeaveStatus>(PENDING_STATUS);
  const [approveOpen, setApproveOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
{/* ============ Hero ============ */}
<div className="surface-card !p-0 overflow-hidden animate-rise-in border-l-[3px] u-border-left-color-color-warning-500">
<div className="p-5 lg:p-6">
<div className="flex flex-wrap items-start justify-between gap-4">
<div className="flex items-center gap-3.5">
<Link to={all_routes.leaveRequestsList} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[16px]" />
</Link>
{" "}
<ImageWithBasePath src="assets/img/avatar/avatar-16.jpg" className="size-12 rounded-xl object-cover shrink-0 ring-2 ring-[var(--border-subtle)]" alt="Priya Nair profile photo" />
<div>
<div className="flex items-center gap-2">
<h1 className="font-display font-bold text-[20px]">
Priya Nair
</h1>
<span className={`badge-soft ${status.badge}`}>
<i className={`${status.icon} text-[9px]`} />
{status.label}
</span>
</div>
<p className="text-[12.5px] mt-1 u-color-text-tertiary">
Sick Leave · Jul 21 – Jul 23, 2026 (3 days) · Product Design Team · Reports to Daniel Cho
</p>
</div>
</div>
<div className="flex flex-wrap items-center gap-2">
<button type="button" className="btn btn-outline !text-[12.5px]" data-print-page="">
<i className="icon-printer text-[13px]" />
چاپ
</button>
{" "}
<button type="button" className="btn !text-[12.5px] u-background-color-danger-600 text-white" onClick={() => setRejectOpen(true)}>
<i className="icon-x text-[13px]" />
رد
</button>
{" "}
<button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setApproveOpen(true)}>
<i className="icon-check text-[13px]" />
تأیید
</button>
</div>
</div>
{/* Inline approval stepper */}
<div className="flex items-center mt-5 max-w-md">
<div className="flex flex-col items-center">
<span className="icon-chip is-success size-7">
<i className="icon-check text-[12px]" />
</span>
<p className="text-[10px] font-semibold mt-1 whitespace-nowrap">
Requested
</p>
</div>
<div className="flex-1 h-0.5 mb-4 u-background-color-success-500" />
<div className="flex flex-col items-center">
<span className="icon-chip is-success size-7">
<i className="icon-check text-[12px]" />
</span>
<p className="text-[10px] font-semibold mt-1 whitespace-nowrap">
مدیر
</p>
</div>
<div className="flex-1 h-0.5 mb-4 u-background-color-warning-500" />
<div className="flex flex-col items-center">
<span className="icon-chip is-warning size-7">
<i className="icon-clock text-[12px]" />
</span>
<p className="text-[10px] font-semibold mt-1 whitespace-nowrap">
HR
</p>
</div>
<div className="flex-1 h-0.5 mb-4 u-background-border-subtle" />
<div className="flex flex-col items-center">
<span className="grid place-items-center size-7 rounded-full u-background-surface-sunken_color-text-tertiary">
<i className="icon-calendar-check text-[12px]" />
</span>
<p className="text-[10px] font-semibold mt-1 whitespace-nowrap u-color-text-tertiary">
تأییدشده
</p>
</div>
</div>
</div>
<div className="grid grid-cols-2 lg:grid-cols-5 divide-x divide-[var(--border-subtle)] u-border-top-1px-solid-border-subtle">
<div className="p-4 lg:p-5">
<p className="text-[11px] u-color-text-tertiary">
نوع مرخصی
</p>
<p className="text-[17px] font-display font-bold mt-1">
Sick Leave
</p>
</div>
<div className="p-4 lg:p-5">
<p className="text-[11px] u-color-text-tertiary">
Days Requested
</p>
<p className="text-[17px] font-display font-bold mt-1">
3
</p>
</div>
<div className="p-4 lg:p-5">
<p className="text-[11px] u-color-text-tertiary">
Balance Remaining
</p>
<p className="text-[17px] font-display font-bold mt-1 u-color-color-primary-600">
{"7 "}
<span className="text-[11px] font-medium u-color-text-tertiary">
روز
</span>
</p>
</div>
<div className="p-4 lg:p-5">
<p className="text-[11px] u-color-text-tertiary">
Submitted
</p>
<p className="text-[17px] font-display font-bold mt-1">
Jul 19
</p>
</div>
<div className="p-4 lg:p-5">
<p className="text-[11px] u-color-text-tertiary">
Team Coverage
</p>
<p className="text-[17px] font-display font-bold mt-1 u-color-color-success-600">
OK
</p>
</div>
</div>
</div>
<div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
<div className="xl:col-span-8 space-y-4">
{/* Request Details */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Request Details
</h2>
<div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
<div>
<p className="text-[11px] u-color-text-tertiary">
نوع مرخصی
</p>
<p className="text-[13px] font-semibold mt-0.5">
Sick Leave
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
تاریخ شروع
</p>
<p className="text-[13px] font-semibold mt-0.5">
Jul 21, 2026
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
تاریخ پایان
</p>
<p className="text-[13px] font-semibold mt-0.5">
Jul 23, 2026
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
Total Days
</p>
<p className="text-[13px] font-semibold mt-0.5">
3
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
Remaining Balance
</p>
<p className="text-[13px] font-semibold mt-0.5">
7 days after approval
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
Submitted
</p>
<p className="text-[13px] font-semibold mt-0.5">
Jul 19, 2026
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
Half Day
</p>
<p className="text-[13px] font-semibold mt-0.5">
خیر
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
Handover To
</p>
<p className="text-[13px] font-semibold mt-0.5">
Meera Iyer
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
Employee ID
</p>
<p className="text-[13px] font-semibold mt-0.5">
EMP-1042
</p>
</div>
</div>
</div>
{/* Reason */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-2">
دلیل
</h2>
<p className="text-[12.5px] leading-relaxed u-color-text-secondary">
Recovering from a minor illness, doctor recommended rest for 3 days. Medical note attached.
</p>
</div>
{/* Attachments */}
<div className="surface-card !p-0 overflow-hidden">
<div className="p-5 pb-3">
<h2 className="font-display font-bold text-[14px]">
Attachments (1)
</h2>
</div>
<div className="divide-y divide-[var(--border-subtle)]">
<div className="flex items-center gap-3 px-5 py-3.5">
<span className="icon-chip is-danger size-10 shrink-0">
<i className="icon-file-text text-[16px]" />
</span>
<div className="min-w-0 flex-1">
<p className="text-[13px] font-semibold truncate">
Medical_Note.pdf
</p>
<p className="text-[11px] u-color-text-tertiary">
248 KB · Uploaded Jul 19, 2026
</p>
</div>
<button type="button" className="header-icon-btn !size-7" title="دانلود" aria-label="دانلود">
<i className="icon-download text-[12px]" />
</button>
</div>
</div>
</div>
{/* Approval activity / comments */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Approval Activity
</h2>
<div className="space-y-0">
<div className="flex gap-3">
<div className="flex flex-col items-center">
<span className="icon-chip is-info size-8 shrink-0">
<i className="icon-clock text-[13px]" />
</span>
{" "}
<span className="w-px flex-1 my-1 u-background-border-subtle" />
</div>
<div className="pb-4">
<p className="text-[12.5px] font-medium">
{"Forwarded to "}
<span className="font-semibold">
HR
</span>
{" for final approval"}
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
Jul 19, 11:40 AM · System
</p>
</div>
</div>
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
<span className="font-semibold">
Daniel Cho
</span>
{" approved the request"}
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
Jul 19, 11:38 AM · “Approved, get well soon. Meera will cover standups.”
</p>
</div>
</div>
<div className="flex gap-3">
<div className="flex flex-col items-center">
<span className="icon-chip is-primary size-8 shrink-0">
<i className="icon-file-text text-[13px]" />
</span>
</div>
<div>
<p className="text-[12.5px] font-medium">
{"Request submitted by "}
<span className="font-semibold">
Priya Nair
</span>
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
Jul 19, 9:02 AM · Self-service portal
</p>
</div>
</div>
</div>
</div>
{/* Internal notes */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-3">
HR Notes
</h2>
<div className="space-y-3 mb-3">
<div className="flex items-start gap-2.5">
<ImageWithBasePath src="assets/img/avatar/avatar-12.jpg" className="size-7 rounded-full object-cover shrink-0 mt-0.5" alt="Amelia Hart profile photo" />
<div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
<p className="text-[12px]">
<span className="font-semibold">
Amelia Hart
</span>
{" "}
<span className="u-color-text-tertiary">
· HR · 1 hour ago
</span>
</p>
<p className="text-[12.5px] mt-0.5">
Medical note verified against clinic records. No further documentation required.
</p>
</div>
</div>
</div>
<div className="flex items-center gap-2">
<input type="text" placeholder="افزودن یادداشت داخلی…" className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle" />
{" "}
<button type="button" className="btn btn-primary !text-[12px]">
افزودن
</button>
</div>
</div>
</div>
{/* Right rail */}
<div className="xl:col-span-4 space-y-4">
<div className="surface-card p-5">
<div className="flex items-center justify-between mb-3">
<h2 className="font-display font-bold text-[13px]">
Employee
</h2>
<Link to={all_routes.employeeDetails} className="text-[11px] font-semibold u-color-color-primary-600">
View Profile
</Link>
</div>
<div className="flex items-center gap-2.5">
<ImageWithBasePath src="assets/img/avatar/avatar-16.jpg" className="size-10 rounded-full object-cover" alt="Priya Nair profile photo" />
{" "}
<span className="min-w-0">
<span className="block text-[13px] font-semibold truncate">
Priya Nair
</span>
{" "}
<span className="block text-[11.5px] truncate u-color-text-tertiary">
priya.nair@company.com
</span>
</span>
</div>
<div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
<p className="flex items-center gap-2 u-color-text-tertiary">
<i className="icon-briefcase text-[12px]" />
Senior Product Designer
</p>
<p className="flex items-center gap-2 u-color-text-tertiary">
<i className="icon-users text-[12px]" />
Product Design Team · Manager: Daniel Cho
</p>
<p className="flex items-center gap-2 u-color-text-tertiary">
<i className="icon-calendar text-[12px]" />
Joined Feb 2022
</p>
</div>
<div className="flex items-center gap-2 mt-3">
<Link to={all_routes.email} className="btn btn-outline !text-[11.5px] flex-1">
<i className="icon-mail text-[12px]" />
ایمیل
</Link>
{" "}
<Link to={all_routes.chat} className="btn btn-outline !text-[11.5px] flex-1">
<i className="icon-message-square text-[12px]" />
پیام
</Link>
</div>
</div>
{/* Leave balance breakdown */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3">
مانده مرخصی
</h2>
<div className="space-y-3">
<div>
<div className="flex items-center justify-between text-[12px] mb-1">
<span className="font-medium flex items-center gap-1.5">
<i className="icon-thermometer text-[11px] u-color-color-danger-600" />
Sick Leave
</span>
{" "}
<span className="u-color-text-tertiary">
7 / 10 days
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full u-background-color-danger-500 w-[70%]" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12px] mb-1">
<span className="font-medium flex items-center gap-1.5">
<i className="icon-umbrella text-[11px] u-color-color-primary-600" />
Annual Leave
</span>
{" "}
<span className="u-color-text-tertiary">
12 / 20 days
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full u-background-color-primary-500 w-[60%]" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12px] mb-1">
<span className="font-medium flex items-center gap-1.5">
<i className="icon-heart text-[11px] u-color-color-success-600" />
Casual Leave
</span>
{" "}
<span className="u-color-text-tertiary">
4 / 8 days
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
<div className="h-full rounded-full u-background-color-success-500 w-[50%]" />
</div>
</div>
</div>
</div>
{/* Team calendar / who's out */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3">
Team Out This Week
</h2>
<div className="space-y-2.5">
<div className="flex items-center gap-2.5">
<ImageWithBasePath src="assets/img/avatar/avatar-09.jpg" className="size-7 rounded-full object-cover" alt="Meera Iyer profile photo" />
{" "}
<span className="min-w-0 flex-1">
<span className="block text-[12px] font-semibold truncate">
Meera Iyer
</span>
{" "}
<span className="block text-[10.5px] u-color-text-tertiary">
Jul 22 · Casual Leave
</span>
</span>
{" "}
<span className="badge-soft badge-warning">
1 day
</span>
</div>
<div className="flex items-center gap-2.5">
<ImageWithBasePath src="assets/img/avatar/avatar-21.jpg" className="size-7 rounded-full object-cover" alt="Arjun Rao profile photo" />
{" "}
<span className="min-w-0 flex-1">
<span className="block text-[12px] font-semibold truncate">
Arjun Rao
</span>
{" "}
<span className="block text-[10.5px] u-color-text-tertiary">
Jul 21 – Jul 24 · Annual Leave
</span>
</span>
{" "}
<span className="badge-soft badge-info">
4 days
</span>
</div>
</div>
<p className="text-[11px] mt-3 pt-3 flex items-center gap-1.5 u-color-text-tertiary u-border-top-1px-solid-border-subtle">
<i className="icon-info text-[11px]" />
2 of 8 team members on leave · coverage still within policy.
</p>
</div>
{/* Policy notes */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3">
Policy Notes
</h2>
<ul className="space-y-2 text-[12px] u-color-text-secondary">
<li className="flex items-start gap-2">
<i className="icon-check text-[11px] mt-0.5 u-color-color-success-600" />
{"Medical certificate required for sick leave >2 days — attached."}
</li>
<li className="flex items-start gap-2">
<i className="icon-check text-[11px] mt-0.5 u-color-color-success-600" />
No blackout period conflicts for the requested dates.
</li>
<li className="flex items-start gap-2">
<i className="icon-triangle-alert text-[11px] mt-0.5 u-color-color-warning-600" />
Sick leave balance will fall below 5 days after this request.
</li>
</ul>
</div>
{/* Leave history */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3">
Recent Leave History
</h2>
<div className="space-y-2.5">
<div className="flex items-center justify-between text-[12px]">
<span className="min-w-0">
<span className="block font-medium">
Annual Leave
</span>
{" "}
<span className="block text-[10.5px] u-color-text-tertiary">
May 4 – May 8, 2026
</span>
</span>
{" "}
<span className="badge-soft badge-success">
تأییدشده
</span>
</div>
<div className="flex items-center justify-between text-[12px]">
<span className="min-w-0">
<span className="block font-medium">
Casual Leave
</span>
{" "}
<span className="block text-[10.5px] u-color-text-tertiary">
Mar 12, 2026
</span>
</span>
{" "}
<span className="badge-soft badge-success">
تأییدشده
</span>
</div>
<div className="flex items-center justify-between text-[12px]">
<span className="min-w-0">
<span className="block font-medium">
Sick Leave
</span>
{" "}
<span className="block text-[10.5px] u-color-text-tertiary">
Jan 15 – Jan 16, 2026
</span>
</span>
{" "}
<span className="badge-soft badge-danger">
ردشده
</span>
</div>
</div>
<Link to={all_routes.leaveRequestsList} className="text-[11px] font-semibold mt-3 pt-3 block u-color-color-primary-600 u-border-top-1px-solid-border-subtle">
View Full History
</Link>
</div>
</div>
</div>
</main>

          <ApproveLeaveModal
        open={approveOpen}
        onClose={() => setApproveOpen(false)}
        onConfirm={() => {
          setApproveOpen(false);
          setStatus({
            badge: "badge-success !bg-white/15 !text-white",
            icon: "icon-check",
            label: "Approved",
          });
          setNotice({
            title: "Leave request approved",
            message:
              "Priya Nair has been notified. Her leave balance has been updated.",
          });
        }}
      />
      <RejectLeaveModal
        open={rejectOpen}
        onClose={() => setRejectOpen(false)}
        onConfirm={() => {
          setRejectOpen(false);
          setStatus({
            badge: "badge-danger !bg-white/15 !text-white",
            icon: "icon-x",
            label: "Rejected",
          });
          setNotice({
            title: "Leave request rejected",
            message: "Priya Nair has been notified with the reason provided.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
</>
  );
};

export default LeaveRequestDetails;
