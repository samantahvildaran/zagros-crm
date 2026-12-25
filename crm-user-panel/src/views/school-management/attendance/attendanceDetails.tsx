import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { ApplyLeaveModal, FlagAnomalyModal, RegularizeEntryModal } from "./attendanceModal";

const AttendanceDetails = () => {
  const [regularizeOpen, setRegularizeOpen] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [flagOpen, setFlagOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  usePrelineDropdowns("attendance-details");

  return (
    <>
      <Breadcrumb title="Attendance Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="p-5 lg:p-6 u-background-linear-gradient-135deg-color-primary-700-color-pr">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <Link
                  to={all_routes.attendanceList}
                  className="header-icon-btn !text-white/70 hover:!text-white hover:!bg-white/10"
                  aria-label="بازگشت"
                >
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  className="size-12 rounded-xl shrink-0 object-cover"
                  alt="Jordan Blake profile photo"
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="font-display font-bold text-[20px] u-color-fff">Jordan Blake</h1>
                    <span className="badge-soft badge-success !bg-white/15 !text-white">
                      <i className="icon-check text-[9px]" />
                      Present Today
                    </span>
                    <span className="badge-soft badge-info !bg-white/15 !text-white">
                      <i className="icon-clock text-[9px]" />
                      On Time
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-72">
                    Senior Frontend Engineer · Engineering · EMP-2481 · July 2026
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" className="btn btn-glass !text-[12.5px]" onClick={() => window.print()}>
                  <i className="icon-printer text-[13px]" />
                  Print Sheet
                </button>
                <div className="hs-dropdown [--placement:bottom-end] relative">
                  <button
                    type="button"
                    className="hs-dropdown-toggle btn !text-[12.5px] u-background-fff_color-color-primary-700"
                    aria-haspopup="menu"
                    aria-expanded="false"
                  >
                    عملیات
                    <i className="icon-chevron-down text-[9px] opacity-70" />
                  </button>
                  <div
                    className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                      onClick={() => setRegularizeOpen(true)}
                    >
                      <i className="icon-edit text-[14px] u-color-color-primary-600" />
                      Regularize Entry
                    </button>
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                      onClick={() => setLeaveOpen(true)}
                    >
                      <i className="icon-calendar-plus text-[14px] u-color-color-primary-600" />
                      Apply Leave
                    </button>
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                      onClick={() => window.print()}
                    >
                      <i className="icon-download text-[14px] u-color-color-primary-600" />
                      Export Timesheet
                    </button>
                    <div className="my-1 h-px u-background-border-subtle" />
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                      onClick={() => setFlagOpen(true)}
                    >
                      <i className="icon-flag text-[14px]" />
                      Flag Anomaly
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5 lg:p-6 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-4 shrink-0">
              <div className="relative size-20 shrink-0">
                <svg className="-rotate-90 size-20" viewBox="0 0 36 36">
                  <circle cx={18} cy={18} r={16} fill="none" stroke="var(--border-subtle)" strokeWidth={3} />
                  <circle
                    cx={18}
                    cy={18}
                    r={16}
                    fill="none"
                    stroke="var(--color-success-500)"
                    strokeWidth={3}
                    strokeDasharray="97 100"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 grid place-items-center">
                  <span className="text-[15px] font-display font-bold">97%</span>
                </div>
              </div>
              <div>
                <p className="text-[12.5px] font-semibold">On-Time Rate</p>
                <p className="text-[11px] u-color-text-tertiary mt-0.5">18 present · 1 late this month</p>
              </div>
            </div>
            <div className="h-10 w-px u-background-border-subtle hidden sm:block" />
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-6 gap-y-3 flex-1 min-w-0">
              <div>
                <p className="text-[11px] u-color-text-tertiary">Present Days</p>
                <p className="text-[15px] font-display font-bold mt-0.5">18</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Late Arrivals</p>
                <p className="text-[15px] font-display font-bold mt-0.5 u-color-color-warning-600">1</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Absences</p>
                <p className="text-[15px] font-display font-bold mt-0.5 u-color-color-danger-600">0</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Avg. Hours/Day</p>
                <p className="text-[15px] font-display font-bold mt-0.5">8h 42m</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Overtime (MTD)</p>
                <p className="text-[15px] font-display font-bold mt-0.5 u-color-color-primary-600">6h 20m</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">مانده مرخصی</p>
                <p className="text-[15px] font-display font-bold mt-0.5">9.5 days</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Hours breakdown */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Hours Breakdown · This Week</h2>
              <div className="space-y-3.5">
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1.5">
                    <span className="font-medium">Regular Hours</span>
                    <span className="font-semibold">36h 20m / 40h</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-90_background-color-primary-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1.5">
                    <span className="font-medium">اضافه‌کاری</span>
                    <span className="font-semibold">3h 10m</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-35_background-color-warning-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1.5">
                    <span className="font-medium">Break Time</span>
                    <span className="font-semibold">3h 45m / 5h</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-72_background-color-success-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1.5">
                    <span className="font-medium">Idle / Away</span>
                    <span className="font-semibold">48m</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-48_background-color-danger-500" />
                  </div>
                </div>
              </div>
            </div>
            {/* Daily Log */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">Daily Log · July 2026</h2>
                <Select
                  options={[
                    { value: "This Month", label: "This Month" },
                    { value: "Last Month", label: "Last Month" },
                    { value: "Custom Range", label: "Custom Range" },
                  ]}
                  defaultValue="This Month"
                />
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[720px]">
                  <thead>
                    <tr>
                      <th scope="col">تاریخ</th>
                      <th scope="col">ورود</th>
                      <th scope="col">خروج</th>
                      <th scope="col">ساعات</th>
                      <th scope="col">اضافه‌کاری</th>
                      <th scope="col">وضعیت</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold">Jul 21, 2026</td>
                      <td className="text-tertiary">09:02 AM</td>
                      <td className="text-tertiary">—</td>
                      <td className="text-tertiary">در حال انجام</td>
                      <td className="text-tertiary">—</td>
                      <td>
                        <span className="badge-soft badge-success">حاضر</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Jul 20, 2026</td>
                      <td className="text-tertiary">08:58 AM</td>
                      <td className="text-tertiary">06:32 PM</td>
                      <td className="text-tertiary">9h 34m</td>
                      <td className="text-tertiary">0h 34m</td>
                      <td>
                        <span className="badge-soft badge-success">حاضر</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Jul 18, 2026</td>
                      <td className="text-tertiary">09:00 AM</td>
                      <td className="text-tertiary">05:58 PM</td>
                      <td className="text-tertiary">8h 58m</td>
                      <td className="text-tertiary">—</td>
                      <td>
                        <span className="badge-soft badge-success">حاضر</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Jul 17, 2026</td>
                      <td className="text-tertiary">09:41 AM</td>
                      <td className="text-tertiary">06:10 PM</td>
                      <td className="text-tertiary">8h 29m</td>
                      <td className="text-tertiary">—</td>
                      <td>
                        <span className="badge-soft badge-warning">دیرکرد</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Jul 16, 2026</td>
                      <td className="text-tertiary">09:00 AM</td>
                      <td className="text-tertiary">06:05 PM</td>
                      <td className="text-tertiary">9h 05m</td>
                      <td className="text-tertiary">0h 05m</td>
                      <td>
                        <span className="badge-soft badge-success">حاضر</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Jul 15, 2026</td>
                      <td className="text-tertiary">—</td>
                      <td className="text-tertiary">—</td>
                      <td className="text-tertiary">—</td>
                      <td className="text-tertiary">—</td>
                      <td>
                        <span className="badge-soft badge-info">Paid Leave</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Jul 14, 2026</td>
                      <td className="text-tertiary">08:55 AM</td>
                      <td className="text-tertiary">06:01 PM</td>
                      <td className="text-tertiary">9h 06m</td>
                      <td className="text-tertiary">—</td>
                      <td>
                        <span className="badge-soft badge-success">حاضر</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Jul 11, 2026</td>
                      <td className="text-tertiary">—</td>
                      <td className="text-tertiary">—</td>
                      <td className="text-tertiary">—</td>
                      <td className="text-tertiary">—</td>
                      <td>
                        <span className="badge-soft badge-neutral">Weekend</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Leave requests */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">درخواست‌های مرخصی</h2>
                <button
                  type="button"
                  className="text-[11px] font-semibold u-color-color-primary-600"
                  onClick={() => setLeaveOpen(true)}
                >
                  New Request
                </button>
              </div>
              <div className="space-y-0">
                <div className="flex items-center gap-3 py-3 u-border-bottom-1px-solid-border-subtle">
                  <span className="icon-chip is-info size-9 shrink-0">
                    <i className="icon-sun text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">Casual Leave · Jul 15, 2026</p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">Full day · Applied Jul 10</p>
                  </div>
                  <span className="badge-soft badge-success">تأییدشده</span>
                </div>
                <div className="flex items-center gap-3 py-3 u-border-bottom-1px-solid-border-subtle">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-stethoscope text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">Sick Leave · Jun 26–27, 2026</p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">2 days · Applied Jun 25</p>
                  </div>
                  <span className="badge-soft badge-success">تأییدشده</span>
                </div>
                <div className="flex items-center gap-3 py-3">
                  <span className="icon-chip is-warning size-9 shrink-0">
                    <i className="icon-plane text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">Earned Leave · Aug 3–7, 2026</p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">5 days · Applied Jul 19</p>
                  </div>
                  <span className="badge-soft badge-warning">در انتظار</span>
                </div>
              </div>
            </div>
            {/* Manager notes */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">Manager &amp; Approval Notes</h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Amelia Hart profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Amelia Hart</span>{" "}
                      <span className="u-color-text-tertiary">· Reporting Manager · 2 hours ago</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Approved the earned leave request for Aug 3–7. Please hand off sprint tasks before you leave.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-05.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="HR Desk profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">HR Desk</span>{" "}
                      <span className="u-color-text-tertiary">· Jul 17, 2026</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Late check-in on Jul 17 regularized — traffic delay confirmed with manager.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add a note…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">Employee</h2>
                <span className="text-[11px] font-semibold u-color-color-primary-600">View Profile</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Jordan Blake profile photo"
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">Jordan Blake</span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    jordan.blake@dreamstechnologies.com
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-badge text-[12px]" />
                  EMP-2481 · Engineering
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-user text-[12px]" />
                  Reports to Amelia Hart
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-calendar text-[12px]" />
                  Joined Mar 2022
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link to={all_routes.email} className="btn btn-outline !text-[11.5px] flex-1">
                  <i className="icon-mail text-[12px]" />
                  ایمیل
                </Link>
                <Link to={all_routes.voiceCall} className="btn btn-outline !text-[11.5px] flex-1">
                  <i className="icon-phone text-[12px]" />
                  Call
                </Link>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Shift Details</h2>
              <div className="space-y-1.5 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Shift Name</span>
                  <span className="font-semibold">General Shift</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Timing</span>
                  <span className="font-semibold">09:00 AM – 06:00 PM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Work Days</span>
                  <span className="font-semibold">Mon – Fri</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Grace Period</span>
                  <span className="font-semibold">10 minutes</span>
                </div>
              </div>
              <p className="text-[11.5px] mt-2.5 pt-2.5 flex items-center gap-1.5 u-border-top-1px-solid-border-subtle u-color-text-tertiary">
                <i className="icon-map-pin text-[11px]" />
                Portland HQ, 3rd Floor
              </p>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">مانده مرخصی</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1.5">
                    <span className="font-medium">Casual Leave</span>
                    <span className="font-semibold">4 / 12</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-35_background-color-primary-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1.5">
                    <span className="font-medium">مرخصی استعلاجی</span>
                    <span className="font-semibold">2 / 8</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-25_background-color-warning-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1.5">
                    <span className="font-medium">Earned Leave</span>
                    <span className="font-semibold">9.5 / 15</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-65_background-color-success-500" />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">اسناد</h2>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 p-2 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-file-text text-[13px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">Medical Certificate.pdf</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">Sick leave · Jun 26</span>
                  </span>
                  <button type="button" className="header-icon-btn !size-7" title="دانلود" aria-label="دانلود">
                    <i className="icon-download text-[11px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5 p-2 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-file-text text-[13px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">Late Regularization Note.pdf</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">Jul 17 · HR approved</span>
                  </span>
                  <button type="button" className="header-icon-btn !size-7" title="دانلود" aria-label="دانلود">
                    <i className="icon-download text-[11px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <RegularizeEntryModal
        open={regularizeOpen}
        onClose={() => setRegularizeOpen(false)}
        onSubmit={() => setNotice({ title: "Entry regularized", message: "The attendance record has been updated." })}
      />
      <ApplyLeaveModal
        open={leaveOpen}
        onClose={() => setLeaveOpen(false)}
        onSubmit={() => setNotice({ title: "Leave request submitted", message: "Your leave request is pending approval." })}
      />
      <FlagAnomalyModal
        open={flagOpen}
        onClose={() => setFlagOpen(false)}
        onConfirm={() => setNotice({ title: "Record flagged", message: "HR has been notified to review this record." })}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default AttendanceDetails;
