import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const EmployeeEdit = () => {
  return (
    <>
<main className="p-4 lg:p-6 max-w-full mx-auto w-full">
<div className="flex items-center gap-3 mb-4">
<Link to={all_routes.employeeDetails} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Edit Employee
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Jordan Blake · EMP-1042
</p>
</div>
</div>
<form className="space-y-4">
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Personal Details
</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
نام و نام خانوادگی
</label>
{" "}
<input type="text" className="w-full field-control" defaultValue="Jordan Blake" />
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
ایمیل
</label>
{" "}
<input type="email" className="w-full field-control" defaultValue="jordan.blake@dreamserp.com" />
</div>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Employment Details
</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeEdit_1">
واحد
</label>
{" "}
<Select
  inputId="employeeEdit_1"
  options={[
{ value: "Engineering", label: "Engineering" },
{ value: "Design", label: "Design" },
  ]}
  defaultValue={"Engineering"}
/>
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
Role Title
</label>
{" "}
<input type="text" className="w-full field-control" defaultValue="Senior Frontend Engineer" />
</div>
<div className="sm:col-span-2">
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeEdit_2">
وضعیت
</label>
{" "}
<Select
  inputId="employeeEdit_2"
  options={[
{ value: "Active", label: "Active" },
{ value: "On Leave", label: "On Leave" },
{ value: "Terminated", label: "Terminated" },
  ]}
  defaultValue={"Active"}
/>
</div>
</div>
</div>
<div className="surface-card p-5 u-border-color-color-danger-200">
<h2 className="font-display font-bold text-[14px] mb-1 u-color-color-danger-600">
Danger Zone
</h2>
<p className="text-[12px] mb-3.5 u-color-text-tertiary">
Offboarding removes system access and archives this record.
</p>
<button type="button" className="btn btn-outline !text-[12.5px] u-color-color-danger-600_border-color-color-danger-300">
<i className="icon-user-x text-[13px]" />
Offboard Employee
</button>
</div>
</form>
</main>
    </>
  );
};

export default EmployeeEdit;
