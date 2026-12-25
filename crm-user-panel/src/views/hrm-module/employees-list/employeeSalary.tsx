import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const EmployeeSalary = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex items-center gap-3">
<Link to={all_routes.employeeDetails} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Salary Information
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Jordan Blake · Confidential
</p>
</div>
</div>
<div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
<div className="xl:col-span-8 space-y-4">
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Compensation
</h2>
<div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
<div>
<p className="text-[11px] u-color-text-tertiary">
حقوق پایه
</p>
<p className="text-[15px] font-bold mt-0.5">
$142,000
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
Pay Frequency
</p>
<p className="text-[15px] font-bold mt-0.5">
ماهانه
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
Bonus (Annual)
</p>
<p className="text-[15px] font-bold mt-0.5">
$12,000
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
Equity
</p>
<p className="text-[15px] font-bold mt-0.5">
4,200 RSUs
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
ارز
</p>
<p className="text-[15px] font-bold mt-0.5">
ریال
</p>
</div>
<div>
<p className="text-[11px] u-color-text-tertiary">
Next Review
</p>
<p className="text-[15px] font-bold mt-0.5">
Feb 3, 2027
</p>
</div>
</div>
</div>
<div className="surface-card !p-0 overflow-hidden">
<div className="p-4 border-b u-border-color-border-subtle">
<h2 className="font-display font-bold text-[14px]">
Salary History
</h2>
</div>
<div className="overflow-x-auto scroll-thin">
<table className="data-table w-full min-w-[500px]">
<thead>
<tr>
<th scope="col">
Effective Date
</th>
<th scope="col">
حقوق پایه
</th>
<th scope="col">
تغییر
</th>
</tr>
</thead>
<tbody>
<tr>
<td className="font-semibold">
Feb 3, 2025
</td>
<td>
$142,000
</td>
<td>
<span className="text-[12px] font-semibold u-color-color-success-600">
+8.4%
</span>
</td>
</tr>
<tr>
<td className="font-semibold">
Feb 3, 2024
</td>
<td>
$131,000
</td>
<td>
<span className="text-[12px] font-semibold u-color-color-success-600">
+5.6%
</span>
</td>
</tr>
<tr>
<td className="font-semibold">
Feb 3, 2023
</td>
<td>
$124,000
</td>
<td className="u-color-text-tertiary">
Starting salary
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
<div className="xl:col-span-4">
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-3.5">
Bank Details
</h2>
<div className="space-y-2.5">
<div className="flex items-center justify-between text-[12.5px]">
<span className="u-color-text-tertiary">
Bank
</span>
<span className="font-semibold">
Chase Bank
</span>
</div>
<div className="flex items-center justify-between text-[12.5px]">
<span className="u-color-text-tertiary">
حساب کاربری
</span>
<span className="font-semibold">
···· 4821
</span>
</div>
<div className="flex items-center justify-between text-[12.5px]">
<span className="u-color-text-tertiary">
Routing
</span>
<span className="font-semibold">
···· 0021
</span>
</div>
</div>
</div>
</div>
</div>
</main>

    </>
  );
};

export default EmployeeSalary;
