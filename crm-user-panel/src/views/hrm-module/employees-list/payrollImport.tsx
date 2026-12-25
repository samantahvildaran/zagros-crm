import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const PayrollImport = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex items-center gap-3">
<Link to={all_routes.payrollList} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Import Payroll Data
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Bulk-upload salary adjustments or bonuses
</p>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
1. Choose Format
</h2>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
<button type="button" className="p-4 rounded-lg text-start u-background-color-primary-50_border-1-5px-solid-color-primary">
<i className="icon-file-spreadsheet text-[20px] u-color-color-primary-600" />
{" "}
<span className="block text-[12.5px] font-semibold mt-2">
CSV
</span>
</button>
{" "}
<button type="button" className="p-4 rounded-lg text-start u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-file-spreadsheet text-[20px] u-color-text-tertiary" />
{" "}
<span className="block text-[12.5px] font-semibold mt-2">
XLSX
</span>
</button>
{" "}
<button type="button" className="p-4 rounded-lg text-start u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-file-json text-[20px] u-color-text-tertiary" />
{" "}
<span className="block text-[12.5px] font-semibold mt-2">
JSON
</span>
</button>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
2. Upload File
</h2>
<label className="grid place-items-center rounded-lg p-8 text-center cursor-pointer u-border-1-5px-dashed-border-default">
<span className="block">
<i className="icon-upload-cloud text-[26px] u-color-text-tertiary" />
{" "}
<span className="block text-[13px] font-semibold mt-2">
Drop your file here or click to browse
</span>
{" "}
<span className="block text-[11.5px] mt-1 u-color-text-tertiary">
bonus_adjustments_jul2026.csv · 18 KB
</span>
</span>
</label>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
3. Preview
</h2>
<div className="overflow-x-auto scroll-thin">
<table className="data-table w-full min-w-[500px]">
<thead>
<tr>
<th scope="col">
Employee ID
</th>
<th scope="col">
Adjustment
</th>
<th scope="col">
مبلغ
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
EMP-1042
</td>
<td>
Bonus
</td>
<td>
$1,200.00
</td>
</tr>
<tr>
<td>
EMP-1051
</td>
<td>
Bonus
</td>
<td>
$800.00
</td>
</tr>
</tbody>
</table>
</div>
</div>
<div className="flex items-center justify-end gap-2">
<Link to={all_routes.payrollList} className="btn btn-outline !text-[12.5px] order-last ms-auto">
انصراف
</Link>
{" "}
<button type="button" className="btn btn-primary !text-[12.5px]">
<i className="icon-upload text-[13px]" />
Import 42 Adjustments
</button>
</div>
</main>

    </>
  );
};

export default PayrollImport;
