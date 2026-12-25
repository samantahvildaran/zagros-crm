import { Link } from "react-router-dom"
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes"


const FlightEdit = () => {
  return (
    <>
  <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <Link
          to={all_routes.flightDetails}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">
            Edit Flight · DL 1842
          </h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            <span className="flex items-center gap-1.5">
              <i className="icon-check text-[11px] u-color-color-success-500" />
              Autosaved 4s ago · Version 3
            </span>
          </p>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      <div className="xl:col-span-8 space-y-4">
        <div className="surface-card p-5 lg:p-6 space-y-5">
          <h2 className="font-display font-bold text-[14px]">
            Flight Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Flight Number
              </label>
              <input
                type="text"
                defaultValue="DL 1842"
                className="w-full field-control"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="flightEdit1">
                وضعیت
              </label>
              <Select
                inputId="flightEdit1"
                options={[
                  { value: "On Time", label: "On Time" },
                  { value: "Delayed", label: "Delayed" },
                  { value: "Cancelled", label: "Cancelled" },
                ]}
                defaultValue="On Time"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Gate
              </label>
              <input
                type="text"
                defaultValue="B22"
                className="w-full field-control"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Terminal
              </label>
              <input
                type="text"
                defaultValue={4}
                className="w-full field-control"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="xl:col-span-4 space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-3.5">
            تاریخچه نسخه‌ها
          </h2>
          <div className="timeline-rail">
            <div className="relative ps-4 pb-4">
              <span className="timeline-dot badge-solid-primary" />
              <p className="text-[12.5px] font-semibold">Version 3 (current)</p>
              <p className="text-[11px] u-color-text-tertiary">
                Ops Team · Jul 20, 2026
              </p>
            </div>
            <div className="relative ps-4">
              <span className="timeline-dot badge-solid-neutral" />
              <p className="text-[12.5px] font-semibold">Flight created</p>
              <p className="text-[11px] u-color-text-tertiary">Jun 1, 2026</p>
              <button
                type="button"
                className="text-[11px] font-semibold mt-1 u-color-color-primary-600"
              >
                <i className="icon-rotate-ccw text-[10px]" /> Restore this
                version
              </button>
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-3.5">
            گزارش ممیزی
          </h2>
          <p className="text-[12px]">
            <span className="font-semibold">گیت</span> changed from B18 to B22
          </p>
          <p className="text-[11px] mt-1 u-color-text-tertiary">
            By Ops Team · Jul 20, 2026
          </p>
        </div>
      </div>
    </div>
  </main>
  <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
    <div className="flex items-center justify-between max-w-[1400px] mx-auto">
      <button
        type="button"
        className="btn btn-ghost !text-[12.5px] u-color-color-danger-600"
      >
        <i className="icon-x text-[13px]" />
        Cancel Flight
      </button>
      <div className="flex items-center gap-2">
        <button type="button" className="btn btn-outline !text-[12.5px]">
          <i className="icon-save text-[13px]" />
          ذخیره پیش‌نویس
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px]">
          <i className="icon-check text-[13px]" />
          ذخیره تغییرات
        </button>
      </div>
    </div>
  </div>
</>

  )
}

export default FlightEdit