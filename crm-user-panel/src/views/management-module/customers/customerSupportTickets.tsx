import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const CustomerSupportTickets = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-3">
<div className="flex items-center gap-3">
<Link to={all_routes.customerProfile} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
تیکت‌های پشتیبانی
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Diane Whitfield
</p>
</div>
</div>
<Link to={all_routes.supportTicketAdd} className="btn btn-primary !text-[12.5px]">
<i className="icon-plus text-[13px]" />
New Ticket
</Link>
</div>
{/* Stats */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
Total Tickets
</p>
<p className="text-[19px] font-bold mt-0.5">
4
</p>
</div>
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
باز
</p>
<p className="text-[19px] font-bold mt-0.5 text-[var(--color-warning-600)]">
1
</p>
</div>
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
حل‌شده
</p>
<p className="text-[19px] font-bold mt-0.5 text-[var(--color-success-600)]">
3
</p>
</div>
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
Avg CSAT
</p>
<p className="text-[19px] font-bold mt-0.5">
{"4.6 "}
<i className="icon-star text-[11px] text-[var(--color-warning-500)]" />
</p>
</div>
</div>
<div className="surface-card !p-0 overflow-hidden">
<div className="divide-y divide-[var(--border-subtle)]">
<div className="flex items-start justify-between gap-3 p-4">
<div className="flex items-start gap-3">
<span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-warning-50)] text-[var(--color-warning-600)]">
<i className="icon-message-circle-question text-[15px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold">
Late delivery on order #48095
</p>
<p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
Opened Jul 20, 2026 · Assigned to Casey R.
</p>
<span className="badge-soft badge-danger !text-[10px] mt-1.5 inline-flex">
High priority
</span>
</div>
</div>
<span className="badge-soft badge-warning shrink-0">
در حال انجام
</span>
</div>
<div className="flex items-start justify-between gap-3 p-4">
<div className="flex items-start gap-3">
<span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-success-50)] text-[var(--color-success-600)]">
<i className="icon-package-x text-[15px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold">
Wrong item received in order #48108
</p>
<p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
Opened Jul 2, 2026 · Resolved Jul 3, 2026
</p>
<div className="flex items-center gap-0.5 mt-1.5">
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
</div>
</div>
</div>
<span className="badge-soft badge-success shrink-0">
حل‌شده
</span>
</div>
<div className="flex items-start justify-between gap-3 p-4">
<div className="flex items-start gap-3">
<span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-success-50)] text-[var(--color-success-600)]">
<i className="icon-credit-card text-[15px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold">
Billing discrepancy on subscription
</p>
<p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
Opened Jun 14, 2026 · Resolved Jun 15, 2026
</p>
<div className="flex items-center gap-0.5 mt-1.5">
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--border-subtle)]" />
</div>
</div>
</div>
<span className="badge-soft badge-success shrink-0">
حل‌شده
</span>
</div>
<div className="flex items-start justify-between gap-3 p-4">
<div className="flex items-start gap-3">
<span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-success-50)] text-[var(--color-success-600)]">
<i className="icon-user-round text-[15px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold">
Account access issue after password reset
</p>
<p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
Opened May 28, 2026 · Resolved May 28, 2026
</p>
<div className="flex items-center gap-0.5 mt-1.5">
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
<i className="icon-star text-[9px] text-[var(--color-warning-500)]" />
</div>
</div>
</div>
<span className="badge-soft badge-success shrink-0">
حل‌شده
</span>
</div>
</div>
</div>
</main>

    </>
  );
};

export default CustomerSupportTickets;
