import { useState } from "react";
import {
  EmployeeAssetsModal,
  EmployeeDocumentsModal,
  EmployeeSalaryModal,
} from "./employeeDetailsModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const EmployeeDetails = () => {
  const [docsOpen, setDocsOpen] = useState(false);
  const [assetsOpen, setAssetsOpen] = useState(false);
  const [salaryOpen, setSalaryOpen] = useState(false);

  return (
    <>
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  {/* ============ Hero ============ */}
  <div className="surface-card !p-0 overflow-hidden animate-rise-in">
    <div className="p-5 lg:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            to={all_routes.employeesList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[16px]" />
          </Link>
          <span className="relative shrink-0">
            <img
              src="assets/img/avatar/avatar-03.jpg"
              className="size-20 rounded-2xl object-cover"
              alt="Jordan Blake profile photo"
            />
            <span className="absolute -bottom-1 -end-1 grid place-items-center size-5 rounded-full border-2 bg-[var(--color-success-500)] border-[var(--surface-card)]">
              <i className="icon-check text-[9px] u-color-fff" />
            </span>
          </span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display font-bold text-[20px]">
                Jordan Blake
              </h1>
              <span className="badge-soft badge-success">
                <i className="icon-circle-dot text-[9px]" />
                فعال
              </span>
            </div>
            <p className="text-[12.5px] mt-1 u-color-text-secondary">
              Senior Frontend Engineer · Engineering
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[12px] u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-hash text-[12px]" />
                EMP-1042
              </span>
              <span className="flex items-center gap-1.5">
                <i className="icon-user text-[12px]" />
                Reports to Alex Turner
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            onClick={() => setDocsOpen(true)}
          >
            <i className="icon-file-text text-[13px]" />
            اسناد
          </button>
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            onClick={() => setAssetsOpen(true)}
          >
            <i className="icon-laptop text-[13px]" />
            دارایی‌ها
          </button>
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            onClick={() => setSalaryOpen(true)}
          >
            <i className="icon-wallet text-[13px]" />
            Salary
          </button>
          <Link
            to={all_routes.employeeEdit}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-edit text-[13px]" />
            ویرایش
          </Link>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 p-5 lg:p-6 pt-0 lg:pt-0">
      <div className="rounded-xl p-3.5 text-center u-background-color-mix-in-srgb-color-primary-500-12-transparen">
        <p className="font-display font-extrabold text-[18px]">2.5 yrs</p>
        <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">Tenure</p>
      </div>
      <div className="rounded-xl p-3.5 text-center u-background-color-mix-in-srgb-color-success-500-12-transparen">
        <p className="font-display font-extrabold text-[18px] u-color-color-success-600">
          4.6/5
        </p>
        <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">
          Performance
        </p>
      </div>
      <div className="rounded-xl p-3.5 text-center u-background-color-mix-in-srgb-color-info-500-12-transparent">
        <p className="font-display font-extrabold text-[18px]">14 days</p>
        <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">
          مانده مرخصی
        </p>
      </div>
      <div className="rounded-xl p-3.5 text-center u-background-color-mix-in-srgb-color-warning-500-12-transparen">
        <p className="font-display font-extrabold text-[18px]">97.4%</p>
        <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">حضور و غیاب</p>
      </div>
      <div className="rounded-xl p-3.5 text-center col-span-2 lg:col-span-1 u-background-color-mix-in-srgb-color-primary-500-15-transparen">
        <p className="font-display font-extrabold text-[18px] u-color-color-primary-600">
          $142,000
        </p>
        <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">
          حقوق پایه
        </p>
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="xl:col-span-8 space-y-4">
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Employment Info
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div>
            <p className="text-[11px] u-color-text-tertiary">واحد</p>
            <p className="text-[13px] font-semibold mt-0.5">مهندسی</p>
          </div>
          <div>
            <p className="text-[11px] u-color-text-tertiary">مدیر</p>
            <p className="text-[13px] font-semibold mt-0.5">Alex Turner</p>
          </div>
          <div>
            <p className="text-[11px] u-color-text-tertiary">Join Date</p>
            <p className="text-[13px] font-semibold mt-0.5">Feb 3, 2023</p>
          </div>
          <div>
            <p className="text-[11px] u-color-text-tertiary">نوع همکاری</p>
            <p className="text-[13px] font-semibold mt-0.5">Full-time</p>
          </div>
          <div>
            <p className="text-[11px] u-color-text-tertiary">Location</p>
            <p className="text-[13px] font-semibold mt-0.5">
              Remote · Austin, TX
            </p>
          </div>
          <div>
            <p className="text-[11px] u-color-text-tertiary">Employee ID</p>
            <p className="text-[13px] font-semibold mt-0.5">EMP-1042</p>
          </div>
        </div>
      </div>
      {/* Org chart snippet */}
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Reporting Line
        </h2>
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center gap-1.5 shrink-0">
            <img
              src="assets/img/avatar/avatar-09.jpg"
              className="size-9 rounded-full object-cover"
              alt="Alex Turner profile photo"
            />
            <p className="text-[10.5px] font-semibold">Alex Turner</p>
            <p className="text-[9.5px] u-color-text-tertiary">مدیر</p>
          </div>
          <i className="icon-chevron-right text-[13px] u-color-text-tertiary" />
          <div className="flex flex-col items-center gap-1.5 shrink-0 p-2 rounded-lg u-background-surface-sunken">
            <img
              src="assets/img/avatar/avatar-03.jpg"
              className="size-9 rounded-full object-cover"
              alt="Jordan Blake profile photo"
            />
            <p className="text-[10.5px] font-semibold">Jordan Blake</p>
            <p className="text-[9.5px] u-color-text-tertiary">This employee</p>
          </div>
          <i className="icon-chevron-right text-[13px] u-color-text-tertiary" />
          <div className="flex items-center -space-x-2">
            <img
              src="assets/img/avatar/avatar-05.jpg"
              className="size-8 rounded-full object-cover ring-2 ring-[var(--surface-primary)]"
              alt="Peer team member profile photo"
            />
            <img
              src="assets/img/avatar/avatar-18.jpg"
              className="size-8 rounded-full object-cover ring-2 ring-[var(--surface-primary)]"
              alt="Peer team member profile photo"
            />
            <span className="grid place-items-center size-8 rounded-full text-[10px] font-semibold ring-2 ring-[var(--surface-primary)] u-background-surface-sunken">
              +2
            </span>
          </div>
          <p className="text-[11px] u-color-text-tertiary">Peers</p>
        </div>
      </div>
      {/* Performance Reviews */}
      <div className="surface-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-[14px]">
            ارزیابی عملکرد
          </h2>
          <span className="badge-soft badge-success">4.6 / 5 avg.</span>
        </div>
        <div className="space-y-3">
          <div className="p-3 rounded-lg u-background-surface-sunken">
            <div className="flex items-center justify-between">
              <p className="text-[12.5px] font-semibold">
                H1 2026 Review · Alex Turner
              </p>
              <span className="text-[12px] font-bold u-color-color-success-600">
                4.7 / 5
              </span>
            </div>
            <p className="text-[11.5px] mt-1 u-color-text-secondary">
              "Consistently delivers high-quality UI work ahead of schedule.
              Strong mentor to junior engineers."
            </p>
          </div>
          <div className="p-3 rounded-lg u-background-surface-sunken">
            <div className="flex items-center justify-between">
              <p className="text-[12.5px] font-semibold">
                H2 2025 Review · Alex Turner
              </p>
              <span className="text-[12px] font-bold u-color-color-success-600">
                4.5 / 5
              </span>
            </div>
            <p className="text-[11.5px] mt-1 u-color-text-secondary">
              "Solid contributor to the design system migration. Could improve
              on documentation."
            </p>
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          تماس اضطراری
        </h2>
        <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
          <span className="icon-chip is-danger size-9">
            <i className="icon-heart-pulse text-[15px]" />
          </span>
          <div className="flex-1">
            <p className="text-[12.5px] font-semibold">Maya Blake · Spouse</p>
            <p className="text-[11.5px] u-color-text-tertiary">
              +1 (512) 555-0148
            </p>
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">Skills</h2>
        <div className="flex flex-wrap gap-1.5">
          <span className="badge-soft badge-primary">React</span>
          <span className="badge-soft badge-primary">TypeScript</span>
          <span className="badge-soft badge-primary">Tailwind CSS</span>
          <span className="badge-soft badge-neutral">GraphQL</span>
        </div>
      </div>
    </div>
    <div className="xl:col-span-4 space-y-4">
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-3.5">تماس</h2>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5 text-[12.5px]">
            <i className="icon-mail text-[13px] u-color-text-tertiary" />
            jordan.blake@dreamserp.com
          </div>
          <div className="flex items-center gap-2.5 text-[12.5px]">
            <i className="icon-phone text-[13px] u-color-text-tertiary" />
            +1 (512) 555-0132
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-3.5">
          Attendance This Month
        </h2>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="u-color-text-tertiary">حاضر</span>
            <span className="font-semibold">18 days</span>
          </div>
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="u-color-text-tertiary">دیرکرد</span>
            <span className="font-semibold">1 day</span>
          </div>
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="u-color-text-tertiary">غایب</span>
            <span className="font-semibold">0 days</span>
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-3.5">
          مانده مرخصی
        </h2>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="font-medium">Paid Time Off</span>
              <span className="u-color-text-tertiary">14 / 20 days</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-500 w-[70%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="font-medium">مرخصی استعلاجی</span>
              <span className="u-color-text-tertiary">6 / 10 days</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-warning-500 w-[60%]" />
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-3.5">
          Compensation Summary
        </h2>
        <div className="space-y-1.5 text-[12px]">
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">حقوق پایه</span>
            <span className="font-semibold">$142,000 / yr</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Annual Bonus</span>
            <span className="font-semibold">$12,000</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">حقوق صاحبان سهام</span>
            <span className="font-semibold">4,200 RSUs</span>
          </div>
        </div>
        <button
          type="button"
          className="text-[11.5px] font-semibold block mt-3 u-color-color-primary-600"
          onClick={() => setSalaryOpen(true)}
        >
          View full salary details →
        </button>
      </div>
    </div>
  </div>
</main>

          <EmployeeDocumentsModal
        open={docsOpen}
        onClose={() => setDocsOpen(false)}
      />
      <EmployeeAssetsModal
        open={assetsOpen}
        onClose={() => setAssetsOpen(false)}
      />
      <EmployeeSalaryModal
        open={salaryOpen}
        onClose={() => setSalaryOpen(false)}
      />
</>
  )
}

export default EmployeeDetails