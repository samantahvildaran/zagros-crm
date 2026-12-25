import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const FeatureFlags = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-3">
<div className="flex items-center gap-3">
<Link to={all_routes.permissionMatrix} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<h1 className="font-display font-bold text-[19px]">
Feature Flags
</h1>
</div>
<Link to={all_routes.featureFlagAdd} className="btn btn-primary !text-[12.5px]">
<i className="icon-plus text-[13px]" />
Add Flag
</Link>
</div>
{/* Stats */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
Total Flags
</p>
<p className="text-[19px] font-bold mt-0.5">
5
</p>
</div>
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
فعال
</p>
<p className="text-[19px] font-bold mt-0.5 text-[var(--color-success-600)]">
3
</p>
</div>
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
Partial Rollout
</p>
<p className="text-[19px] font-bold mt-0.5">
1
</p>
</div>
<div className="surface-card p-4">
<p className="text-[11px] text-[var(--text-tertiary)]">
Disabled
</p>
<p className="text-[19px] font-bold mt-0.5">
1
</p>
</div>
</div>
<div className="surface-card !p-0 overflow-hidden">
<div className="p-4 border-b border-[var(--border-subtle)]">
<h2 className="font-display font-bold text-[14px]">
Application Flags
</h2>
</div>
<div className="divide-y divide-[var(--border-subtle)]">
<div className="flex flex-wrap items-center justify-between gap-3 p-4">
<div className="flex items-start gap-3">
<span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
<i className="icon-sparkles text-[15px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold flex items-center gap-2">
{"AI Copilot Panel "}
<span className="badge-soft badge-neutral !text-[10px]">
prod
</span>
</p>
<p className="text-[11.5px] mt-0.5 text-[var(--text-tertiary)]">
Enables the in-app AI assistant sidebar for all users.
</p>
<p className="text-[10.5px] mt-1 text-[var(--text-tertiary)]">
100% rollout · modified 2 days ago
</p>
</div>
</div>
<label className="toggle-switch shrink-0">
<input type="checkbox" defaultChecked />
<span className="toggle-track" />
<span className="toggle-thumb" />
</label>
</div>
<div className="flex flex-wrap items-center justify-between gap-3 p-4">
<div className="flex items-start gap-3">
<span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-accent-50)] text-[var(--color-accent-600)]">
<i className="icon-command text-[15px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold flex items-center gap-2">
{"Command Palette "}
<span className="badge-soft badge-warning !text-[10px]">
beta
</span>
</p>
<p className="text-[11.5px] mt-0.5 text-[var(--text-tertiary)]">
Global Cmd+K quick actions and navigation search.
</p>
<p className="text-[10.5px] mt-1 text-[var(--text-tertiary)]">
100% rollout · modified 5 days ago
</p>
</div>
</div>
<label className="toggle-switch shrink-0">
<input type="checkbox" defaultChecked />
<span className="toggle-track" />
<span className="toggle-thumb" />
</label>
</div>
<div className="flex flex-wrap items-center justify-between gap-3 p-4">
<div className="flex items-start gap-3">
<span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-warning-50)] text-[var(--color-warning-600)]">
<i className="icon-door-open text-[15px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold flex items-center gap-2">
{"New Onboarding Flow "}
<span className="badge-soft badge-neutral !text-[10px]">
staging
</span>
</p>
<p className="text-[11.5px] mt-0.5 text-[var(--text-tertiary)]">
Redesigned first-run experience with guided setup.
</p>
<div className="flex items-center gap-2 mt-1.5 max-w-[220px]">
<div className="w-full h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
<div className="h-full rounded-full w-[25%] bg-[var(--color-warning-500)]" />
</div>
<span className="text-[10.5px] font-semibold shrink-0 text-[var(--text-tertiary)]">
25%
</span>
</div>
</div>
</div>
<label className="toggle-switch shrink-0">
<input type="checkbox" defaultChecked />
<span className="toggle-track" />
<span className="toggle-thumb" />
</label>
</div>
<div className="flex flex-wrap items-center justify-between gap-3 p-4">
<div className="flex items-start gap-3">
<span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--surface-sunken)] text-[var(--text-tertiary)]">
<i className="icon-layout-dashboard text-[15px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold flex items-center gap-2">
{"Legacy Dashboard Toggle "}
<span className="badge-soft badge-neutral !text-[10px]">
dev
</span>
</p>
<p className="text-[11.5px] mt-0.5 text-[var(--text-tertiary)]">
Allows switching back to the classic dashboard layout.
</p>
<p className="text-[10.5px] mt-1 text-[var(--text-tertiary)]">
0% rollout · modified 3 weeks ago
</p>
</div>
</div>
<label className="toggle-switch shrink-0">
<input type="checkbox" />
<span className="toggle-track" />
<span className="toggle-thumb" />
</label>
</div>
<div className="flex flex-wrap items-center justify-between gap-3 p-4">
<div className="flex items-start gap-3">
<span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-success-50)] text-[var(--color-success-600)]">
<i className="icon-bell-ring text-[15px]" />
</span>
<div>
<p className="text-[12.5px] font-semibold flex items-center gap-2">
{"Realtime Notifications "}
<span className="badge-soft badge-neutral !text-[10px]">
prod
</span>
</p>
<p className="text-[11.5px] mt-0.5 text-[var(--text-tertiary)]">
Push websocket-based notifications instead of polling.
</p>
<p className="text-[10.5px] mt-1 text-[var(--text-tertiary)]">
100% rollout · modified 1 month ago
</p>
</div>
</div>
<label className="toggle-switch shrink-0">
<input type="checkbox" defaultChecked />
<span className="toggle-track" />
<span className="toggle-thumb" />
</label>
</div>
</div>
</div>
</main>

    </>
  );
};

export default FeatureFlags;
