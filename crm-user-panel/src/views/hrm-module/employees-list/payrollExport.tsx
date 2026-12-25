import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const PayrollExport = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex items-center gap-3">
<Link to={all_routes.payrollList} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Export Payroll
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Download payroll register for accounting
</p>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Pay Period
</h2>
<Select
  inputId="payrollExport_1"
  options={[
{ value: "July 2026", label: "July 2026" },
{ value: "June 2026", label: "June 2026" },
  ]}
  defaultValue={"July 2026"}
/>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Export Format
</h2>
<div className="grid grid-cols-3 gap-3">
<button type="button" className="p-4 rounded-lg text-center u-background-color-primary-50_border-1-5px-solid-color-primary">
<i className="icon-file-spreadsheet text-[20px] u-color-color-primary-600" />
{" "}
<span className="block text-[12px] font-semibold mt-2">
CSV
</span>
</button>
{" "}
<button type="button" className="p-4 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-file-spreadsheet text-[20px] u-color-text-tertiary" />
{" "}
<span className="block text-[12px] font-semibold mt-2">
XLSX
</span>
</button>
{" "}
<button type="button" className="p-4 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-file-text text-[20px] u-color-text-tertiary" />
{" "}
<span className="block text-[12px] font-semibold mt-2">
PDF
</span>
</button>
</div>
</div>
<div className="flex items-center justify-end gap-2">
<Link to={all_routes.payrollList} className="btn btn-outline !text-[12.5px] order-last ms-auto">
انصراف
</Link>
{" "}
<button type="button" className="btn btn-primary !text-[12.5px]">
<i className="icon-download text-[13px]" />
Export Payroll Register
</button>
</div>
</main>

    </>
  );
};

export default PayrollExport;
