import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const EmployeeAssets = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-3">
<div className="flex items-center gap-3">
<Link to={all_routes.employeeDetails} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Assigned Assets
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Jordan Blake · 3 items
</p>
</div>
</div>
<button type="button" className="btn btn-primary !text-[12.5px]">
<i className="icon-plus text-[13px]" />
Assign Asset
</button>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-primary size-10">
<i className="icon-laptop text-[17px]" />
</span>
{" "}
<span className="badge-soft badge-success">
Assigned
</span>
</div>
<p className="text-[12.5px] font-semibold mt-3">
MacBook Pro 16" M3
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
Serial: FVFXC2Q8HV2Q · Since Feb 3, 2023
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-info size-10">
<i className="icon-smartphone text-[17px]" />
</span>
{" "}
<span className="badge-soft badge-success">
Assigned
</span>
</div>
<p className="text-[12.5px] font-semibold mt-3">
iPhone 15 Pro
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
Serial: DNQXF9K2PL · Since Mar 10, 2023
</p>
</div>
<div className="surface-card p-4">
<div className="flex items-start justify-between">
<span className="icon-chip is-warning size-10">
<i className="icon-key text-[17px]" />
</span>
{" "}
<span className="badge-soft badge-neutral">
Access Card
</span>
</div>
<p className="text-[12.5px] font-semibold mt-3">
Office Access Badge
</p>
<p className="text-[11px] mt-0.5 u-color-text-tertiary">
ID: BADGE-4471 · Since Feb 3, 2023
</p>
</div>
</div>
</main>

    </>
  );
};

export default EmployeeAssets;
