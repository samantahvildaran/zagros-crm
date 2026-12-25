import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const LeaveBalance = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-3">
<div className="flex items-center gap-3">
<Link to={all_routes.leaveRequestsList} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
مانده مرخصی
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Priya Nair · 2026 accrual year
</p>
</div>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
<div className="surface-card p-5 flex items-center gap-4">
<div className="relative size-16 shrink-0 rounded-full grid place-items-center leave-balance-ring-vacation">
<span className="grid place-items-center size-12 rounded-full font-bold text-[13px] u-background-surface-base">
14/20
</span>
</div>
<div>
<p className="text-[12.5px] font-semibold">
Vacation
</p>
<p className="text-[11px] u-color-text-tertiary">
6 days used this year
</p>
</div>
</div>
<div className="surface-card p-5 flex items-center gap-4">
<div className="relative size-16 shrink-0 rounded-full grid place-items-center leave-balance-ring-sick">
<span className="grid place-items-center size-12 rounded-full font-bold text-[13px] u-background-surface-base">
7/10
</span>
</div>
<div>
<p className="text-[12.5px] font-semibold">
Sick Leave
</p>
<p className="text-[11px] u-color-text-tertiary">
3 days used this year
</p>
</div>
</div>
<div className="surface-card p-5 flex items-center gap-4">
<div className="relative size-16 shrink-0 rounded-full grid place-items-center leave-balance-ring-personal">
<span className="grid place-items-center size-12 rounded-full font-bold text-[13px] u-background-surface-base">
5/5
</span>
</div>
<div>
<p className="text-[12.5px] font-semibold">
Personal Days
</p>
<p className="text-[11px] u-color-text-tertiary">
0 days used this year
</p>
</div>
</div>
</div>
<div className="surface-card !p-0 overflow-hidden">
<div className="p-4 border-b u-border-color-border-subtle">
<h2 className="font-display font-bold text-[14px]">
Usage History
</h2>
</div>
<div className="overflow-x-auto scroll-thin">
<table className="data-table w-full min-w-[600px]">
<thead>
<tr>
<th scope="col">
نوع
</th>
<th scope="col">
Dates
</th>
<th scope="col">
Days
</th>
<th scope="col">
وضعیت
</th>
</tr>
</thead>
<tbody>
<tr>
<td className="font-semibold">
Vacation
</td>
<td className="u-color-text-tertiary">
Mar 10 – Mar 15, 2026
</td>
<td className="u-color-text-tertiary">
6
</td>
<td>
<span className="badge-soft badge-success">
تأییدشده
</span>
</td>
</tr>
<tr>
<td className="font-semibold">
Sick Leave
</td>
<td className="u-color-text-tertiary">
Jan 8 – Jan 10, 2026
</td>
<td className="u-color-text-tertiary">
3
</td>
<td>
<span className="badge-soft badge-success">
تأییدشده
</span>
</td>
</tr>
<tr>
<td className="font-semibold">
Sick Leave
</td>
<td className="u-color-text-tertiary">
Jul 21 – Jul 23, 2026
</td>
<td className="u-color-text-tertiary">
3
</td>
<td>
<span className="badge-soft badge-warning">
در انتظار
</span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</main>

    </>
  );
};

export default LeaveBalance;
