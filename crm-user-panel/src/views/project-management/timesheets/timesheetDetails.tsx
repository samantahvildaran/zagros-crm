import { useId, useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";
import { dailyHoursOptions, dailyHoursSeries } from "./timesheetDetailsChart";

const TimesheetDetails = () => {
  const activityTitleId = useId();
  const [activityOpen, setActivityOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Timesheet Entry" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="p-5 lg:p-6 u-background-linear-gradient-135deg-color-primary-700-color-pr">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <Link
                  to={all_routes.timesheets}
                  className="header-icon-btn !text-white/70 hover:!text-white hover:!bg-white/10"
                  aria-label="بازگشت"
                >
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  className="size-12 rounded-xl shrink-0 object-cover"
                  alt="Aisha Rahman profile photo"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display font-bold text-[20px] u-color-fff">Store rollout coordination</h1>
                    <span className="badge-soft badge-success !bg-white/15 !text-white">
                      <i className="icon-check text-[9px]" />
                      تأییدشده
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-72">
                    Aisha Rahman · Project Manager · Northwind POS · Jul 20, 2026
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" className="btn btn-glass !text-[12.5px]" onClick={() => setActivityOpen(true)}>
                  <i className="icon-history text-[13px]" />
                  گزارش فعالیت
                </button>
                <Link to={all_routes.timesheetAdd} className="btn btn-glass !text-[12.5px]">
                  <i className="icon-edit text-[13px]" />
                  Edit Entry
                </Link>
                <button type="button" className="btn !text-[12.5px] u-background-fff_color-color-primary-700">
                  <i className="icon-check text-[13px]" />
                  تأیید
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-5 mt-5 pt-4 border-t border-white/15">
              <div className="flex items-end gap-4 flex-wrap">
                <div>
                  <p className="text-[10.5px] u-color-rgb-255-255-255-0-72">Hours Logged</p>
                  <p className="text-[16px] font-display font-bold mt-0.5 u-color-fff">7.5 hrs</p>
                </div>
                <div>
                  <p className="text-[10.5px] u-color-rgb-255-255-255-0-72">قابل صورتحساب</p>
                  <p className="text-[16px] font-display font-bold mt-0.5 u-color-fff">7.5 hrs</p>
                </div>
                <div>
                  <p className="text-[10.5px] u-color-rgb-255-255-255-0-72">اضافه‌کاری</p>
                  <p className="text-[16px] font-display font-bold mt-0.5 u-color-fff">0.0 hrs</p>
                </div>
                <div>
                  <p className="text-[10.5px] u-color-rgb-255-255-255-0-72">Week Total</p>
                  <p className="text-[16px] font-display font-bold mt-0.5 u-color-fff">34.5 / 40</p>
                </div>
                <div>
                  <p className="text-[10.5px] u-color-rgb-255-255-255-0-72">نرخ</p>
                  <p className="text-[16px] font-display font-bold mt-0.5 u-color-fff">$62/hr</p>
                </div>
              </div>
              <div className="flex items-end gap-1.5 h-12 shrink-0">
                <div className="w-4 rounded-sm bg-white/85 h-[94%]" title="Mon 7.5h" />
                <div className="w-4 rounded-sm bg-white/85 h-[100%]" title="Tue 8.0h" />
                <div className="w-4 rounded-sm bg-white/85 h-[81%]" title="Wed 6.5h" />
                <div className="w-4 rounded-sm bg-white/85 h-[88%]" title="Thu 7.0h" />
                <div className="w-4 rounded-sm bg-white h-[94%]" title="Fri 7.5h" />
                <div className="w-4 rounded-sm bg-white/25 h-[6%]" title="Sat 0h" />
                <div className="w-4 rounded-sm bg-white/25 h-[6%]" title="Sun 0h" />
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Entry Information</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Project</p>
                  <p className="text-[14px] font-semibold mt-0.5">Northwind POS</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Task</p>
                  <p className="text-[14px] font-semibold mt-0.5">Store rollout coordination</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">تاریخ</p>
                  <p className="text-[14px] font-semibold mt-0.5">Jul 20, 2026</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Hours Logged</p>
                  <p className="text-[14px] font-semibold mt-0.5">7.5 hrs</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">قابل صورتحساب</p>
                  <p className="text-[14px] font-semibold mt-0.5 u-color-color-success-600">بله</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">وضعیت</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    <span className="badge-soft badge-success">تأییدشده</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="font-display font-bold text-[14px]">Daily Hours – This Week</h2>
                <span className="text-[11.5px] u-color-text-tertiary">Jul 15 – Jul 21</span>
              </div>
              <Chart
                className="h-[200px]"
                type="bar"
                height={200}
                options={dailyHoursOptions}
                series={dailyHoursSeries}
              />
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Time Breakdown</h2>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center justify-between py-2.5 text-[12.5px]">
                  <span>Vendor walkthrough calls</span>
                  <span className="font-semibold">3.0 hrs</span>
                </div>
                <div className="flex items-center justify-between py-2.5 text-[12.5px]">
                  <span>Rollout schedule review</span>
                  <span className="font-semibold">2.5 hrs</span>
                </div>
                <div className="flex items-center justify-between py-2.5 text-[12.5px]">
                  <span>Store manager sync</span>
                  <span className="font-semibold">2.0 hrs</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 mt-1 text-[13px] font-bold u-border-top-1px-solid-border-subtle">
                <span>مجموع</span>
                <span>7.5 hrs</span>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Project Allocation – This Week</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                    <span className="font-medium">Northwind POS</span>
                    <span className="font-semibold">18.5 hrs · 54%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[54%] bg-[var(--color-primary-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                    <span className="font-medium">Meridian CRM Rollout</span>
                    <span className="font-semibold">9.0 hrs · 26%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[26%] bg-[var(--color-accent-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                    <span className="font-medium">Internal – Admin & Training</span>
                    <span className="font-semibold">7.0 hrs · 20%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[20%] bg-[var(--color-info-500)]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">یادداشت‌ها</h2>
              <p className="text-[12.5px] u-color-text-secondary">
                Coordinated go-live checklist with 3 pilot stores ahead of the Northwind POS rollout next week.
              </p>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Approval Workflow</h2>
              <div className="step-rail">
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">Submitted by Aisha Rahman</p>
                    <p className="text-[11px] u-color-text-tertiary">Jul 20, 2026, 6:05 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-info size-6 shrink-0">
                    <i className="icon-eye text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">Reviewed by Marco Diaz</p>
                    <p className="text-[11px] u-color-text-tertiary">Jul 21, 2026, 8:47 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">Approved by Marco Diaz</p>
                    <p className="text-[11px] u-color-text-tertiary">Jul 21, 2026, 9:12 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Employee</h2>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  className="size-9 rounded-full"
                  alt="Aisha Rahman profile photo"
                />
                <div>
                  <p className="text-[12.5px] font-semibold">Aisha Rahman</p>
                  <p className="text-[11px] u-color-text-tertiary">Project Manager</p>
                </div>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-mail text-[12px]" />
                  aisha.rahman@dreamsadmin.com
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-building text-[12px]" />
                  Delivery & Operations
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-calendar text-[12px]" />
                  With team since Feb 2023
                </p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Week Summary</h2>
              <div className="space-y-2 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Logged this week</span>
                  <span className="font-semibold">34.5 hrs</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Target</span>
                  <span className="font-semibold">40.0 hrs</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">قابل صورتحساب</span>
                  <span className="font-semibold u-color-color-success-600">31.0 hrs</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">اضافه‌کاری</span>
                  <span className="font-semibold">0.0 hrs</span>
                </div>
              </div>
              <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 u-background-surface-sunken">
                <div className="h-full rounded-full w-[86%] bg-[var(--color-primary-500)]" />
              </div>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">86% of weekly target logged</p>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Overtime & Compliance</h2>
              <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                <span className="icon-chip is-success size-9 shrink-0">
                  <i className="icon-shield-check text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">No overtime this period</p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">Within contracted 40 hrs/week</p>
                </div>
              </div>
              <div className="mt-3 space-y-1.5 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Overtime this month</span>
                  <span className="font-semibold">2.0 hrs</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Overtime YTD</span>
                  <span className="font-semibold">14.5 hrs</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Related Entries</h2>
              <div className="space-y-1">
                <a href="#" className="block p-2.5 rounded-lg hover:bg-[var(--surface-sunken)] text-[12.5px]">
                  Vendor walkthrough – Jul 19
                </a>
                <a href="#" className="block p-2.5 rounded-lg hover:bg-[var(--surface-sunken)] text-[12.5px]">
                  Rollout planning – Jul 18
                </a>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">گزارش فعالیت</h2>
              <div className="space-y-2 text-[12px]">
                <p>
                  <span className="font-semibold">Marco Diaz</span> approved this entry
                </p>
                <p className="u-color-text-tertiary">Jul 21, 2026, 9:12 AM</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Modal
        open={activityOpen}
        onClose={() => setActivityOpen(false)}
        labelledBy={activityTitleId}
        dialogClassName="!max-w-[440px] !p-0 overflow-hidden"
      >
        <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
          <div>
            <h2 id={activityTitleId} className="font-display font-bold text-[15px]">
              Entry Activity
            </h2>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">3 events</p>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={() => setActivityOpen(false)}>
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="max-h-[420px] overflow-y-auto scroll-thin">
          <div className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
            <span className="icon-chip is-success size-8 shrink-0">
              <i className="icon-check text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold truncate">Approved by Marco Diaz</p>
            </div>
            <span className="text-[10.5px] shrink-0 u-color-text-tertiary">9:12 AM</span>
          </div>
          <div className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
            <span className="icon-chip is-info size-8 shrink-0">
              <i className="icon-send text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold truncate">Submitted for approval</p>
            </div>
            <span className="text-[10.5px] shrink-0 u-color-text-tertiary">Jul 20, 6:05 PM</span>
          </div>
          <div className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
            <span className="icon-chip is-neutral size-8 shrink-0">
              <i className="icon-sparkle text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold truncate">Entry created</p>
            </div>
            <span className="text-[10.5px] shrink-0 u-color-text-tertiary">Jul 20, 8:02 AM</span>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default TimesheetDetails;
