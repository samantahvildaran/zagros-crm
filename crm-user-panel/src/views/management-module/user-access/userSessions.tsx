import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
const UserSessions = () => {
  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex items-center gap-3">
    <Link
      to={all_routes.userProfileDetail}
      className="header-icon-btn"
      aria-label="بازگشت"
    >
      <i className="icon-arrow-left text-[15px]" />
    </Link>
    <div>
      <h1 className="font-display font-bold text-[19px]">نشست‌های فعال</h1>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">Sofia Reyes</p>
    </div>
  </div>
  {/* Stats */}
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">نشست‌های فعال</p>
      <p className="text-[19px] font-bold mt-0.5">3</p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">Locations</p>
      <p className="text-[19px] font-bold mt-0.5">2</p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">Last Sign-in</p>
      <p className="text-[19px] font-bold mt-0.5">Just now</p>
    </div>
  </div>
  <div className="surface-card !p-0 overflow-hidden">
    <div className="p-4 border-b flex items-center justify-between border-[var(--border-subtle)]">
      <h2 className="font-display font-bold text-[14px]">
        Devices &amp; Browsers
      </h2>
      <button
        type="button"
        className="text-[11.5px] font-semibold text-[var(--color-danger-600)]"
      >
        Sign out all other sessions
      </button>
    </div>
    <div className="divide-y divide-[var(--border-subtle)]">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center size-10 rounded-lg shrink-0 bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
            <i className="icon-laptop text-[16px]" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold">
              Chrome on macOS · This device
            </p>
            <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
              San Francisco, CA · Active now
            </p>
          </div>
        </div>
        <span className="badge-soft badge-success shrink-0">فعلی</span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center size-10 rounded-lg shrink-0 bg-[var(--color-info-50)] text-[var(--color-info-600)]">
            <i className="icon-smartphone text-[16px]" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold">Safari on iPhone</p>
            <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
              San Francisco, CA · 2 hours ago
            </p>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-outline !text-[11.5px] !py-1.5 shrink-0"
        >
          لغو دسترسی
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center size-10 rounded-lg shrink-0 bg-[var(--color-warning-50)] text-[var(--color-warning-600)]">
            <i className="icon-monitor text-[16px]" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold">Edge on Windows</p>
            <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">
              Austin, TX · 2 days ago · New location
            </p>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-outline !text-[11.5px] !py-1.5 shrink-0 text-[var(--color-danger-600)] border-[var(--color-danger-200)]"
        >
          لغو دسترسی
        </button>
      </div>
    </div>
  </div>
</main>
</>
  )
}

export default UserSessions