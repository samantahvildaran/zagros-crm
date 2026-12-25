import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";

const EmployeesGrid = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-3">
<div>
<h1 className="font-display font-bold text-[19px]">
کارکنان
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
248 employees across 8 departments
</p>
</div>
<div className="flex flex-wrap items-center gap-2">
<Link to={all_routes.employeesList} className="header-icon-btn" aria-label="نمای فهرستی">
<i className="icon-list text-[14px]" />
</Link>
{" "}
<Link to={all_routes.employeeAdd} className="btn btn-primary !text-[12.5px]">
<i className="icon-plus text-[13px]" />
Add Employee
</Link>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-03.jpg" className="size-14 rounded-full" alt="Jordan Blake profile photo" />
{" "}
<span className="badge-soft badge-success">
فعال
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Jordan Blake
</p>
<p className="text-[11.5px] u-color-text-tertiary">
Senior Frontend Engineer
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Engineering · Austin
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
jordan.blake@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-16.jpg" className="size-14 rounded-full" alt="Priya Nair profile photo" />
{" "}
<span className="badge-soft badge-warning">
در مرخصی
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Priya Nair
</p>
<p className="text-[11.5px] u-color-text-tertiary">
Product Designer
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Design · Bengaluru
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
priya.nair@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-22.jpg" className="size-14 rounded-full" alt="Marcus Lee profile photo" />
{" "}
<span className="badge-soft badge-success">
فعال
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Marcus Lee
</p>
<p className="text-[11.5px] u-color-text-tertiary">
Account Executive
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Sales · Chicago
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
marcus.lee@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-15.jpg" className="size-14 rounded-full" alt="Renee Foster profile photo" />
{" "}
<span className="badge-soft badge-success">
فعال
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Renee Foster
</p>
<p className="text-[11.5px] u-color-text-tertiary">
Marketing Manager
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Marketing · Toronto
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
renee.foster@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-12.jpg" className="size-14 rounded-full" alt="David Kim profile photo" />
{" "}
<span className="badge-soft badge-success">
فعال
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
David Kim
</p>
<p className="text-[11.5px] u-color-text-tertiary">
DevOps Engineer
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Engineering · Seattle
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
david.kim@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-25.jpg" className="size-14 rounded-full" alt="Sofia Reyes profile photo" />
{" "}
<span className="badge-soft badge-neutral">
قرارداد
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Sofia Reyes
</p>
<p className="text-[11.5px] u-color-text-tertiary">
HR Business Partner
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
People · Austin
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
sofia.reyes@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-08.jpg" className="size-14 rounded-full" alt="Ahmed Hassan profile photo" />
{" "}
<span className="badge-soft badge-success">
فعال
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Ahmed Hassan
</p>
<p className="text-[11.5px] u-color-text-tertiary">
Backend Engineer
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Engineering · Dubai
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
ahmed.hassan@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-20.jpg" className="size-14 rounded-full" alt="Lena Novak profile photo" />
{" "}
<span className="badge-soft badge-danger">
Terminated
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Lena Novak
</p>
<p className="text-[11.5px] u-color-text-tertiary">
Finance Analyst
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Finance · Prague
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
lena.novak@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-19.jpg" className="size-14 rounded-full" alt="Grace Okafor profile photo" />
{" "}
<span className="badge-soft badge-success">
فعال
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Grace Okafor
</p>
<p className="text-[11.5px] u-color-text-tertiary">
Customer Success Lead
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Support · Lagos
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
grace.okafor@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-24.jpg" className="size-14 rounded-full" alt="Lucas Meyer profile photo" />
{" "}
<span className="badge-soft badge-success">
فعال
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Lucas Meyer
</p>
<p className="text-[11.5px] u-color-text-tertiary">
QA Engineer
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Engineering · Berlin
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
lucas.meyer@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-21.jpg" className="size-14 rounded-full" alt="Sofia Rossi profile photo" />
{" "}
<span className="badge-soft badge-warning">
در مرخصی
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Sofia Rossi
</p>
<p className="text-[11.5px] u-color-text-tertiary">
UX Researcher
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Design · Milan
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
sofia.rossi@dreamserp.com
</p>
</div>
</Link>
{" "}
<Link to={all_routes.employeeDetails} className="surface-card p-4 block hover:shadow-md transition-shadow">
<div className="flex items-start justify-between">
<ImageWithBasePath src="assets/img/avatar/avatar-05.jpg" className="size-14 rounded-full" alt="Alex Morgan profile photo" />
{" "}
<span className="badge-soft badge-success">
فعال
</span>
</div>
<p className="text-[13.5px] font-semibold mt-3">
Alex Morgan
</p>
<p className="text-[11.5px] u-color-text-tertiary">
Sales Development Rep
</p>
<div className="mt-3 pt-3 space-y-1 text-[11px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
<p className="flex items-center gap-1.5 truncate">
<i className="icon-building-2 text-[11px] shrink-0" />
Sales · Denver
</p>
<p className="flex items-center gap-1.5 truncate">
<i className="icon-mail text-[11px] shrink-0" />
alex.morgan@dreamserp.com
</p>
</div>
</Link>
</div>
</main>

    </>
  );
};

export default EmployeesGrid;
