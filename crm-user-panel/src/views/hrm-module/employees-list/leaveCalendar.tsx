import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";

const LeaveCalendar = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-3">
<div className="flex items-center gap-3">
<Link to={all_routes.leaveRequestsList} className="header-icon-btn" aria-label="نمای فهرستی">
<i className="icon-list text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Team Leave Calendar
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Who's out this week
</p>
</div>
</div>
<div className="flex items-center rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
<button type="button" className="grid place-items-center size-8 u-color-text-tertiary" aria-label="قبلی">
<i className="icon-chevron-left text-[13px]" />
</button>
{" "}
<DatePicker
  mode="range"
  dateFormat="M j, Y"
  icon={null}
  className="px-3 py-1.5 text-[12px] font-semibold text-center border-x outline-none w-[150px] u-border-color-border-subtle"
  defaultValue={["Jul 20, 2026", "Jul 26, 2026"]}
/>
{" "}
<button type="button" className="grid place-items-center size-8 u-color-text-tertiary" aria-label="بعدی">
<i className="icon-chevron-right text-[13px]" />
</button>
</div>
</div>
<div className="surface-card !p-0 overflow-hidden">
<div className="overflow-x-auto scroll-thin">
<table className="w-full min-w-[900px] text-[12px]">
<thead>
<tr className="u-border-bottom-1px-solid-border-subtle">
<th className="text-start p-3 font-semibold w-40 u-color-text-tertiary" scope="col">
Employee
</th>
<th className="p-3 font-semibold u-color-text-tertiary" scope="col">
Mon 20
</th>
<th className="p-3 font-semibold u-color-text-tertiary" scope="col">
Tue 21
</th>
<th className="p-3 font-semibold u-color-text-tertiary" scope="col">
Wed 22
</th>
<th className="p-3 font-semibold u-color-text-tertiary" scope="col">
Thu 23
</th>
<th className="p-3 font-semibold u-color-text-tertiary" scope="col">
Fri 24
</th>
</tr>
</thead>
<tbody>
<tr className="u-border-bottom-1px-solid-border-subtle">
<td className="p-3 flex items-center gap-2 font-semibold">
<ImageWithBasePath src="assets/img/avatar/avatar-16.jpg" className="size-6 rounded-full" alt="Priya Nair profile photo" />
Priya Nair
</td>
<td className="p-1" />
<td className="p-1">
<div className="h-8 rounded-md grid place-items-center text-[11px] font-semibold u-background-color-info-100_color-color-info-700">
Sick
</div>
</td>
<td className="p-1">
<div className="h-8 rounded-md grid place-items-center text-[11px] font-semibold u-background-color-info-100_color-color-info-700">
Sick
</div>
</td>
<td className="p-1">
<div className="h-8 rounded-md grid place-items-center text-[11px] font-semibold u-background-color-info-100_color-color-info-700">
Sick
</div>
</td>
<td className="p-1" />
</tr>
<tr className="u-border-bottom-1px-solid-border-subtle">
<td className="p-3 flex items-center gap-2 font-semibold">
<ImageWithBasePath src="assets/img/avatar/avatar-08.jpg" className="size-6 rounded-full" alt="Ahmed Hassan profile photo" />
Ahmed Hassan
</td>
<td className="p-1">
<div className="h-8 rounded-md grid place-items-center text-[11px] font-semibold u-background-color-accent-100_color-color-accent-700">
Parental
</div>
</td>
<td className="p-1">
<div className="h-8 rounded-md grid place-items-center text-[11px] font-semibold u-background-color-accent-100_color-color-accent-700">
Parental
</div>
</td>
<td className="p-1">
<div className="h-8 rounded-md grid place-items-center text-[11px] font-semibold u-background-color-accent-100_color-color-accent-700">
Parental
</div>
</td>
<td className="p-1">
<div className="h-8 rounded-md grid place-items-center text-[11px] font-semibold u-background-color-accent-100_color-color-accent-700">
Parental
</div>
</td>
<td className="p-1">
<div className="h-8 rounded-md grid place-items-center text-[11px] font-semibold u-background-color-accent-100_color-color-accent-700">
Parental
</div>
</td>
</tr>
<tr>
<td className="p-3 flex items-center gap-2 font-semibold">
<ImageWithBasePath src="assets/img/avatar/avatar-05.jpg" className="size-6 rounded-full" alt="Marcus Lee profile photo" />
Marcus Lee
</td>
<td className="p-1" />
<td className="p-1" />
<td className="p-1" />
<td className="p-1" />
<td className="p-1">
<div className="h-8 rounded-md grid place-items-center text-[11px] font-semibold u-background-color-primary-100_color-color-primary-700">
Vacation
</div>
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

export default LeaveCalendar;
