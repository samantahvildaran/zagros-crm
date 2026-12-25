import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const EmployeeActivity = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex items-center gap-3">
<Link to={all_routes.employeeDetails} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
گزارش فعالیت
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Jordan Blake
</p>
</div>
</div>
<div className="surface-card p-5">
<div className="timeline-rail">
<div className="relative ps-4 pb-4">
<span className="timeline-dot badge-solid-success" />
<div className="flex items-center justify-between">
<p className="text-[12.5px] font-semibold">
Salary increased to $142,000
</p>
<span className="text-[11px] u-color-text-tertiary">
Feb 3, 2026
</span>
</div>
<p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
by Sofia Reyes (HR)
</p>
</div>
<div className="relative ps-4 pb-4">
<span className="timeline-dot badge-solid-info" />
<div className="flex items-center justify-between">
<p className="text-[12.5px] font-semibold">
Completed annual performance review
</p>
<span className="text-[11px] u-color-text-tertiary">
Jan 20, 2026
</span>
</div>
<p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
Rating: Exceeds Expectations
</p>
</div>
<div className="relative ps-4 pb-4">
<span className="timeline-dot badge-solid-primary" />
<div className="flex items-center justify-between">
<p className="text-[12.5px] font-semibold">
MacBook Pro 16" M3 assigned
</p>
<span className="text-[11px] u-color-text-tertiary">
Feb 3, 2023
</span>
</div>
<p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
Asset onboarding
</p>
</div>
<div className="relative ps-4">
<span className="timeline-dot badge-solid-neutral" />
<div className="flex items-center justify-between">
<p className="text-[12.5px] font-semibold">
Joined as Senior Frontend Engineer
</p>
<span className="text-[11px] u-color-text-tertiary">
Feb 3, 2023
</span>
</div>
<p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
Onboarded to Engineering
</p>
</div>
</div>
</div>
</main>

    </>
  );
};

export default EmployeeActivity;
