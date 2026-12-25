import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const PaymentPayouts = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex items-center gap-3">
<Link to={all_routes.paymentCenter} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Payouts
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Payout history to bank account
</p>
</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
<div className="surface-card p-5 payment-payouts-hero-card">
<p className="text-[11.5px] font-semibold uppercase tracking-wide opacity-[0.8]">
Next Payout
</p>
<p className="font-display font-bold text-[26px] mt-2">
$274,222.00
</p>
<p className="text-[12px] mt-1 opacity-[0.85]">
Scheduled Jul 25, 2026
</p>
<div className="flex items-center gap-2 mt-4 p-2.5 rounded-lg bg-[rgba(255,255,255,0.12)]">
<i className="icon-building-2 text-[13px]" />
{" "}
<span className="text-[11.5px]">
Chase Business · ····4821
</span>
</div>
</div>
<div className="lg:col-span-2 grid grid-cols-3 gap-3">
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
Total Paid Out (YTD)
</p>
<p className="text-[17px] font-bold mt-0.5">
$3.1M
</p>
</div>
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
Payout Frequency
</p>
<p className="text-[17px] font-bold mt-0.5">
Weekly
</p>
</div>
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
Failed Payouts
</p>
<p className="text-[17px] font-bold mt-0.5">
0
</p>
</div>
</div>
</div>
<div className="surface-card !p-0 overflow-hidden">
<div className="p-4 border-b border-[var(--border-subtle)]">
<h2 className="font-display font-bold text-[14px]">
Payout History
</h2>
</div>
<div className="overflow-x-auto scroll-thin">
<table className="data-table w-full min-w-[600px]">
<thead>
<tr>
<th scope="col">
تاریخ
</th>
<th scope="col">
مبلغ
</th>
<th scope="col">
حساب کاربری
</th>
<th scope="col">
وضعیت
</th>
</tr>
</thead>
<tbody>
<tr>
<td className="font-semibold">
Jul 25, 2026
</td>
<td className="font-semibold">
$274,222.00
</td>
<td className="text-tertiary">
···· 4821
</td>
<td>
<span className="badge-soft badge-neutral">
زمان‌بندی‌شده
</span>
</td>
</tr>
<tr>
<td className="font-semibold">
Jul 18, 2026
</td>
<td className="font-semibold">
$268,400.00
</td>
<td className="text-tertiary">
···· 4821
</td>
<td>
<span className="badge-soft badge-success">
پرداخت‌شده
</span>
</td>
</tr>
<tr>
<td className="font-semibold">
Jul 11, 2026
</td>
<td className="font-semibold">
$251,904.00
</td>
<td className="text-tertiary">
···· 4821
</td>
<td>
<span className="badge-soft badge-success">
پرداخت‌شده
</span>
</td>
</tr>
<tr>
<td className="font-semibold">
Jul 04, 2026
</td>
<td className="font-semibold">
$248,310.00
</td>
<td className="text-tertiary">
···· 4821
</td>
<td>
<span className="badge-soft badge-success">
پرداخت‌شده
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

export default PaymentPayouts;
