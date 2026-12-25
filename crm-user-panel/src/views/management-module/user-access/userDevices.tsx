import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const UserDevices = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex items-center gap-3">
<Link to={all_routes.userProfileDetail} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Devices
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Sofia Reyes · 2 trusted devices
</p>
</div>
</div>
{/* Stats */}
<div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
Trusted Devices
</p>
<p className="text-[19px] font-bold mt-0.5">
2
</p>
</div>
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
نشست‌های فعال
</p>
<p className="text-[19px] font-bold mt-0.5">
3
</p>
</div>
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
Last Sign-in
</p>
<p className="text-[19px] font-bold mt-0.5">
2h ago
</p>
</div>
</div>
<div className="surface-card !p-0 overflow-hidden">
<div className="p-4 border-b border-[var(--border-subtle)]">
<h2 className="font-display font-bold text-[14px]">
Devices & Sessions
</h2>
</div>
<div className="divide-y divide-[var(--border-subtle)]">
<div className="flex flex-wrap items-center justify-between gap-3 p-4">
<div className="flex items-center gap-3">
<span className="grid place-items-center size-10 rounded-lg shrink-0 bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
<i className="icon-laptop text-[16px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold flex items-center gap-2">
{"MacBook Pro "}
<span className="badge-soft badge-neutral !text-[10px]">
This device
</span>
</p>
<p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
San Francisco, CA · Chrome on macOS · Active now
</p>
</div>
</div>
<span className="badge-soft badge-success shrink-0">
Trusted
</span>
</div>
<div className="flex flex-wrap items-center justify-between gap-3 p-4">
<div className="flex items-center gap-3">
<span className="grid place-items-center size-10 rounded-lg shrink-0 bg-[var(--color-info-50)] text-[var(--color-info-600)]">
<i className="icon-smartphone text-[16px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold">
iPhone 15 Pro
</p>
<p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
San Francisco, CA · Safari on iOS · Active 20 min ago
</p>
</div>
</div>
<span className="badge-soft badge-success shrink-0">
Trusted
</span>
</div>
<div className="flex flex-wrap items-center justify-between gap-3 p-4">
<div className="flex items-center gap-3">
<span className="grid place-items-center size-10 rounded-lg shrink-0 bg-[var(--color-warning-50)] text-[var(--color-warning-600)]">
<i className="icon-monitor text-[16px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold">
Windows Desktop
</p>
<p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
Austin, TX · Edge on Windows · Active 2 hours ago
</p>
</div>
</div>
<div className="flex items-center gap-2 shrink-0">
<span className="badge-soft badge-warning">
Unverified
</span>
{" "}
<button type="button" className="btn btn-outline !text-[11.5px] !py-1.5 text-[var(--color-danger-600)] border-[var(--color-danger-200)]">
لغو دسترسی
</button>
</div>
</div>
<div className="flex flex-wrap items-center justify-between gap-3 p-4 opacity-[0.7]">
<div className="flex items-center gap-3">
<span className="grid place-items-center size-10 rounded-lg shrink-0 bg-[var(--surface-sunken)] text-[var(--text-tertiary)]">
<i className="icon-tablet text-[16px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold">
iPad Air
</p>
<p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
San Francisco, CA · Signed out · Last active Jun 2, 2026
</p>
</div>
</div>
<span className="badge-soft badge-neutral shrink-0">
Signed out
</span>
</div>
</div>
</div>
</main>

    </>
  );
};

export default UserDevices;
