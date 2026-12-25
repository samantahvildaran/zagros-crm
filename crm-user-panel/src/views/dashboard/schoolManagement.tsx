import { useState } from "react";
import Chart from "react-apexcharts";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { useChartPalette } from "../../hooks/useChartPalette";
import { all_routes } from "../../routes/all_routes";
import {
  enrollmentTrendOptions,
  enrollmentTrendSeries,
  financeBreakdownOptions,
  financeBreakdownSeries,
  libraryReadingOptions,
  libraryReadingSeries,
  revenueTrendOptions,
  revenueTrendSeries,
  studentDistributionOptions,
  studentDistributionSeries,
} from "./charts/schoolManagementCharts";
import SchoolManagementModal from "./modal/schoolManagementModal";

const SchoolManagement = () => {
  const navigate = useNavigate();
  const palette = useChartPalette();
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [studentOpen, setStudentOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="مدیریت مدرسه" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Header: Smart School Operations Center ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-primary-600,var(--color-primary-500))]">
              Smart School Operations Center
            </p>
            <h1 className="font-display font-bold text-[21px] mt-0.5">Smart School Operations Center</h1>
          </div>
        </div>
        {/* ============ Executive School Intelligence + AI Education Intelligence ============ */}
        <div className="bento-grid">
          {/* Executive School Intelligence — focal score card */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-0 animate-rise-in overflow-hidden">
            <div className="flex flex-col sm:flex-row">
              {/* Score hero panel — badge/medal concept */}
              <div className="relative shrink-0 flex flex-col items-center justify-center text-center px-6 py-6 sm:w-[240px] overflow-hidden bg-[linear-gradient(160deg,var(--color-primary-600,var(--color-primary-500)),var(--color-primary-500))]">
                <div className="absolute -top-8 -right-8 rounded-full w-[120px] h-[120px] bg-[rgba(255,255,255,.08)]" />
                <div className="absolute -bottom-10 -left-6 rounded-full w-[100px] h-[100px] bg-[rgba(255,255,255,.06)]" />
                <span className="badge-soft badge-success absolute top-4 right-4 bg-[rgba(255,255,255,.18)] text-[#fff] border-[rgba(255,255,255,.3)]">
                  Excellent
                </span>
                <span className="grid place-items-center rounded-full mx-auto relative w-[56px] h-[56px] bg-[rgba(255,255,255,.16)] border border-[rgba(255,255,255,.3)]">
                  <i className="icon-trophy text-[24px] u-color-fff" />
                </span>
                <p className="font-display font-extrabold text-[44px] leading-none mt-3 relative u-color-fff-2">
                  <span className="counter-up">98</span>
                  <span className="text-[20px] font-bold">%</span>
                </p>
                <p className="text-[12px] mt-2 font-bold relative u-color-fff-2">School Performance Score</p>
                <div className="h-1 rounded-full overflow-hidden mt-2.5 relative w-[140px] bg-[rgba(255,255,255,.25)]">
                  <div className="h-full rounded-full w-[98%] bg-[#fff]" />
                </div>
                <p className="text-[10.5px] mt-2 relative u-color-rgba-255-255-255-75">
                  <i className="icon-award text-[11px]" /> Top 4% of district network
                </p>
                <p className="text-[10.5px] mt-1 relative font-semibold flex items-center gap-1 u-color-fff">
                  <i className="icon-trending-up text-[11px]" /> +2.3 pts vs last term
                </p>
                <div className="grid grid-cols-3 gap-1.5 mt-4 relative w-full max-w-[180px]">
                  <div className="rounded-lg py-1.5 u-background-rgba-255-255-255-14">
                    <p className="font-display font-bold text-[12px] u-color-fff-2">#3</p>
                    <p className="text-[8px] u-color-rgba-255-255-255-7">District rank</p>
                  </div>
                  <div className="rounded-lg py-1.5 u-background-rgba-255-255-255-14">
                    <p className="font-display font-bold text-[12px] u-color-fff-2">6</p>
                    <p className="text-[8px] u-color-rgba-255-255-255-7">Yr streak</p>
                  </div>
                  <div className="rounded-lg py-1.5 u-background-rgba-255-255-255-14">
                    <p className="font-display font-bold text-[12px] u-color-fff-2">A+</p>
                    <p className="text-[8px] u-color-rgba-255-255-255-7">Board grade</p>
                  </div>
                </div>
              </div>
              {/* Metrics + summary */}
              <div className="flex-1 min-w-0 p-5 lg:p-6">
                <div className="mb-4">
                  <h2 className="font-display font-bold text-[15px]">Executive School Intelligence</h2>
                  <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                    Composite operations score across academics, faculty, safety &amp; finance
                  </p>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5">
                  <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle-tra">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <p className="text-[10px] u-color-text-tertiary">Attendance Rate</p>
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 badge-solid-success">
                        <i className="icon-arrow-up-right text-[10px]" />
                      </span>
                    </div>
                    <p className="font-display font-bold text-[17px] u-color-color-success-600-var-color-success-500 counter-up">
                      96.1%
                    </p>
                    <div className="h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-raised">
                      <div className="h-full rounded-full u-width-96_background-color-success-500" />
                    </div>
                    <p className="text-[9px] mt-1 u-color-color-success-600-var-color-success-500">
                      ↑ 1.4 pts vs last month
                    </p>
                  </div>
                  <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle-tra">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <p className="text-[10px] u-color-text-tertiary">Faculty Performance</p>
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 badge-solid-primary">
                        <i className="icon-trending-up text-[10px]" />
                      </span>
                    </div>
                    <p className="font-display font-bold text-[17px] counter-up">92.4%</p>
                    <div className="h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-raised">
                      <div className="h-full rounded-full w-[92%] bg-[var(--color-primary-500)]" />
                    </div>
                    <p className="text-[9px] mt-1 u-color-color-success-600-var-color-success-500">
                      ↑ 3.1 pts this quarter
                    </p>
                  </div>
                  <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle-tra">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <p className="text-[10px] u-color-text-tertiary">Graduation Rate</p>
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 badge-solid-success">
                        <i className="icon-graduation-cap text-[10px]" />
                      </span>
                    </div>
                    <p className="font-display font-bold text-[17px] u-color-color-success-600-var-color-success-500 counter-up">
                      97.8%
                    </p>
                    <div className="h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-raised">
                      <div className="h-full rounded-full u-width-98_background-color-success-500" />
                    </div>
                    <p className="text-[9px] mt-1 u-color-color-success-600-var-color-success-500">
                      ↑ 0.6 pts vs last year
                    </p>
                  </div>
                  <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle-tra">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <p className="text-[10px] u-color-text-tertiary">Fee Collection</p>
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 badge-solid-warning">
                        <i className="icon-alert-triangle text-[10px]" />
                      </span>
                    </div>
                    <p className="font-display font-bold text-[17px] u-color-color-warning-600-var-color-warning-500 counter-up">
                      82.3%
                    </p>
                    <div className="h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-raised">
                      <div className="h-full rounded-full u-width-82_background-color-warning-500" />
                    </div>
                    <p className="text-[9px] mt-1 u-color-color-warning-600-var-color-warning-500">
                      18 families overdue · due Aug 15
                    </p>
                  </div>
                  <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle-tra">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <p className="text-[10px] u-color-text-tertiary">Campus Safety</p>
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 badge-solid-success">
                        <i className="icon-shield-check text-[10px]" />
                      </span>
                    </div>
                    <p className="font-display font-bold text-[17px] u-color-color-success-600-var-color-success-500 counter-up">
                      99.2%
                    </p>
                    <div className="h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-raised">
                      <div className="h-full rounded-full w-[99%] bg-[var(--color-success-500)]" />
                    </div>
                    <p className="text-[9px] mt-1 u-color-color-success-600-var-color-success-500">
                      0 incidents this term
                    </p>
                  </div>
                  <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle-tra">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <p className="text-[10px] u-color-text-tertiary">Parent Engagement</p>
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 badge-solid-info">
                        <i className="icon-users text-[10px]" />
                      </span>
                    </div>
                    <p className="font-display font-bold text-[17px] counter-up">88.6%</p>
                    <div className="h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-raised">
                      <div className="h-full rounded-full u-width-89_background-color-info-500" />
                    </div>
                    <p className="text-[9px] mt-1 u-color-text-tertiary">Portal logins up 12% MoM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* AI Education Intelligence */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="grid place-items-center size-8 rounded-xl badge-solid-accent">
                  <i className="icon-sparkles text-[14px]" />
                </span>
                <h2 className="font-display font-bold text-[14px]">AI Education Intelligence</h2>
              </div>
            </div>
            <p className="text-[10.5px] mb-3 u-color-text-tertiary">Generated today, 7:05 AM · refreshed hourly</p>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-8 rounded-xl shrink-0 badge-solid-primary">
                  <i className="icon-trending-up text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold">Student Performance Prediction</span>
                    <span className="badge-soft badge-primary shrink-0">94%</span>
                  </span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">
                    Grade 10-C projected to lead term-end averages by 6 pts.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-8 rounded-xl shrink-0 badge-solid-danger">
                  <i className="icon-alert-triangle text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold">At-Risk Student Detection</span>
                    <span className="badge-soft badge-danger shrink-0">91%</span>
                  </span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">
                    14 students flagged for attendance + grade decline pattern.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-8 rounded-xl shrink-0 badge-solid-info">
                  <i className="icon-calendar text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold">Attendance Forecast</span>
                    <span className="badge-soft badge-info shrink-0">89%</span>
                  </span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">
                    Dip expected week of Aug 5 due to exam-block absences.
                  </span>
                </span>
              </li>
            </ul>
            <div className="flex items-center gap-2 mt-4">
              <button type="button" className="btn btn-outline !text-[11.5px] flex-1">
                <i className="icon-file-text text-[11px]" />
                View Full Report
              </button>
              <button
                type="button"
                className="btn btn-primary !text-[11.5px] flex-1"
                onClick={() => setCopilotOpen(true)}
              >
                <i className="icon-message-circle text-[11px]" />
                Ask Copilot
              </button>
            </div>
          </div>
        </div>
        {/* ============ Student Intelligence Center ============ */}
        <div className="bento-grid">
          {/* Student Enrollment Trend */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-1">
              <h2 className="font-display font-bold text-[15px]">Student Intelligence Center</h2>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                Retention 94.2%
              </span>
            </div>
            <p className="text-[11.5px] mb-3 u-color-text-tertiary">Enrollment trend, last 9 months</p>
            <Chart type="bar" height={210} options={enrollmentTrendOptions} series={enrollmentTrendSeries} />
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 mt-4">
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[14px] counter-up">1,284</p>
                <p className="text-[9.5px] u-color-text-tertiary">فعال</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[14px] counter-up">241</p>
                <p className="text-[9.5px] u-color-text-tertiary">New Admits</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[14px] counter-up">18</p>
                <p className="text-[9.5px] u-color-text-tertiary">انتقال‌ها</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[14px] counter-up">156</p>
                <p className="text-[9.5px] u-color-text-tertiary">Graduates</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[14px] counter-up">112</p>
                <p className="text-[9.5px] u-color-text-tertiary">Scholarship</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[14px] counter-up">94.2%</p>
                <p className="text-[9.5px] u-color-text-tertiary">حفظ مشتری</p>
              </div>
            </div>
          </div>
          {/* Student Distribution donut */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Student Distribution</h2>
            <p className="text-[11.5px] mb-2 u-color-text-tertiary">By grade band</p>
            <Chart
              type="donut"
              height={220}
              options={studentDistributionOptions(palette)}
              series={studentDistributionSeries}
            />
            <ul className="space-y-1.5 text-[11.5px] mt-2">
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#2A5CDB]" />
                  Primary (1–5)
                </span>
                <span className="font-semibold">486 · 38%</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#6D5CE0]" />
                  Middle (6–8)
                </span>
                <span className="font-semibold">372 · 29%</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-10b77f" />
                  Secondary (9–10)
                </span>
                <span className="font-semibold">271 · 21%</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-f59e0b" />
                  Senior (11–12)
                </span>
                <span className="font-semibold">155 · 12%</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Attendance Intelligence — premium unified panel ============ */}
        <div className="surface-card p-0 animate-rise-in overflow-hidden">
          <div className="flex items-center justify-between gap-3 p-4 lg:px-6 lg:pt-5 u-border-bottom-1px-solid-border-subtle-var-surface-sunken">
            <div>
              <h2 className="font-display font-bold text-[15px]">Attendance Intelligence</h2>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Live campus attendance across grades · updated 2 min ago
              </p>
            </div>
            <span className="badge-soft badge-success">96% present</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Today's numbers — stat rail */}
            <div className="lg:col-span-3 p-4 lg:p-5 flex lg:flex-col gap-3 flex-wrap u-border-bottom-1px-solid-border-subtle-var-surface-sunken_bor">
              <div className="flex-1 min-w-[110px] rounded-xl p-3 text-center u-background-color-mix-in-oklab-color-success-500-10-surface-s">
                <p className="font-display font-extrabold text-[26px] leading-none u-color-color-success-600-var-color-success-500 counter-up">
                  1,232
                </p>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">present today of 1,284</p>
              </div>
              <ul className="flex-1 min-w-[140px] space-y-2 mt-1 lg:mt-2">
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-success-500" />
                  <span className="text-[11px] flex-1 u-color-text-tertiary">حاضر</span>
                  <span className="text-[11.5px] font-bold">1,232</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-danger-500" />
                  <span className="text-[11px] flex-1 u-color-text-tertiary">غایب</span>
                  <span className="text-[11.5px] font-bold">38</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-warning-500" />
                  <span className="text-[11px] flex-1 u-color-text-tertiary">دیرکرد</span>
                  <span className="text-[11.5px] font-bold">9</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full shrink-0 u-background-color-info-500" />
                  <span className="text-[11px] flex-1 u-color-text-tertiary">مرخصی</span>
                  <span className="text-[11.5px] font-bold">5</span>
                </li>
              </ul>
              <div className="flex h-2 rounded-full overflow-hidden w-full shrink-0 u-background-surface-sunken">
                <div title="حاضر" className="u-width-91_background-color-success-500" />
                <div title="غایب" className="u-width-3_background-color-danger-500" />
                <div className="w-[4%] bg-[var(--color-warning-500)]" title="دیرکرد" />
                <div title="مرخصی" className="u-width-2_background-color-info-500" />
              </div>
            </div>
            {/* Weekly grade attendance — horizontal bar rows */}
            <div className="lg:col-span-5 p-4 lg:p-5 u-border-bottom-1px-solid-border-subtle-var-surface-sunken_bor">
              <p className="text-[11px] font-semibold mb-3">Weekly grade attendance</p>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10.5px] font-semibold w-6 shrink-0">G3</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[97%] bg-[var(--color-success-500)]" />
                  </div>
                  <span className="text-[10.5px] font-semibold w-8 text-right shrink-0 u-color-text-tertiary">97%</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[10.5px] font-semibold w-6 shrink-0">G6</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[90%] bg-[var(--color-success-500)]" />
                  </div>
                  <span className="text-[10.5px] font-semibold w-8 text-right shrink-0 u-color-text-tertiary">90%</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[10.5px] font-semibold w-6 shrink-0">G8</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-85_background-color-warning-500" />
                  </div>
                  <span className="text-[10.5px] font-semibold w-8 text-right shrink-0 u-color-text-tertiary">85%</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[10.5px] font-semibold w-6 shrink-0">G10</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[74%] bg-[var(--color-danger-500)]" />
                  </div>
                  <span className="text-[10.5px] font-semibold w-8 text-right shrink-0 u-color-text-tertiary">74%</span>
                </div>
              </div>
              <p className="text-[10px] mt-3 flex items-center gap-1 u-color-text-tertiary">
                <i className="icon-alert-triangle text-[10px] u-color-color-danger-500" /> Grade 10-C dipped Monday ·
                flagged for follow-up
              </p>
              <div className="grid grid-cols-3 gap-2.5 mt-4 pt-4 u-border-top-1px-solid-border-subtle-var-surface-sunken">
                <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                  <p className="font-display font-bold text-[14px] counter-up">86.5%</p>
                  <p className="text-[9px] mt-0.5 u-color-text-tertiary">Week avg</p>
                </div>
                <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                  <p className="font-display font-bold text-[14px] u-color-color-success-600-var-color-success-500">
                    +2.1%
                  </p>
                  <p className="text-[9px] mt-0.5 u-color-text-tertiary">vs last week</p>
                </div>
                <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                  <p className="font-display font-bold text-[14px] u-color-color-danger-600-var-color-danger-500">1</p>
                  <p className="text-[9px] mt-0.5 u-color-text-tertiary">grade below 80%</p>
                </div>
              </div>
            </div>
            {/* Early warning alerts — avatar list */}
            <div className="lg:col-span-4 p-4 lg:p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <p className="text-[11px] font-semibold">Early-warning alerts</p>
                <span className="badge-soft badge-danger">14</span>
              </div>
              <ul>
                <li className="flex items-center gap-2.5 py-2 u-border-bottom-1px-solid-border-subtle-var-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-19.jpg"
                    alt="Jamal O."
                    className="size-8 rounded-full object-cover shrink-0"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11.5px] font-semibold truncate">Jamal O.</span>
                    <span className="block text-[10px] u-color-text-tertiary">Grade 6-A</span>
                  </span>
                  <span className="badge-soft badge-danger shrink-0">5 absences</span>
                </li>
                <li className="flex items-center gap-2.5 py-2 u-border-bottom-1px-solid-border-subtle-var-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-08.jpg"
                    alt="Priya S."
                    className="size-8 rounded-full object-cover shrink-0"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11.5px] font-semibold truncate">Priya S.</span>
                    <span className="block text-[10px] u-color-text-tertiary">Grade 8-B</span>
                  </span>
                  <span className="badge-soft badge-warning shrink-0">3 late marks</span>
                </li>
                <li className="flex items-center gap-2.5 py-2">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-21.jpg"
                    alt="Liam W."
                    className="size-8 rounded-full object-cover shrink-0"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11.5px] font-semibold truncate">Liam W.</span>
                    <span className="block text-[10px] u-color-text-tertiary">Grade 6-A</span>
                  </span>
                  <span className="badge-soft badge-danger shrink-0">4 absences</span>
                </li>
              </ul>
              <button type="button" className="btn btn-outline !text-[11px] w-full mt-3">
                <i className="icon-eye text-[11px]" />
                View all 14 alerts
              </button>
            </div>
          </div>
        </div>
        {/* ============ Academic Performance ============ */}
        <div className="bento-grid">
          {/* Subject Performance Heatmap */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-1">
              <h2 className="font-display font-bold text-[15px]">Subject Performance Heatmap</h2>
              <span className="badge-soft badge-primary">GPA 3.72</span>
            </div>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">Average score by grade × subject</p>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="w-full min-w-[520px] text-center text-[11px] border-separate u-border-spacing-4px">
                <thead>
                  <tr>
                    <th className="text-left font-medium pb-1 u-color-text-tertiary" scope="col">
                      نمره
                    </th>
                    <th className="font-medium pb-1 u-color-text-tertiary" scope="col">
                      Math
                    </th>
                    <th className="font-medium pb-1 u-color-text-tertiary" scope="col">
                      Science
                    </th>
                    <th className="font-medium pb-1 u-color-text-tertiary" scope="col">
                      انگلیسی
                    </th>
                    <th className="font-medium pb-1 u-color-text-tertiary" scope="col">
                      CS
                    </th>
                    <th className="font-medium pb-1 u-color-text-tertiary" scope="col">
                      PE
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="text-left font-medium">Grade 4</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-success-500_color-fff">90</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-70-surface-s">
                      85
                    </td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-success-500_color-fff">89</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-65-surface-s">
                      83
                    </td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-success-500_color-fff">95</td>
                  </tr>
                  <tr>
                    <td className="text-left font-medium">Grade 7</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-warning-500-55-surface-s">
                      73
                    </td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-65-surface-s">
                      82
                    </td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-70-surface-s">
                      86
                    </td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-success-500_color-fff">91</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-success-500_color-fff">93</td>
                  </tr>
                  <tr>
                    <td className="text-left font-medium">Grade 9</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-70-surface-s">
                      85
                    </td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-warning-500-55-surface-s">
                      75
                    </td>
                    <td className="py-2 rounded-lg font-semibold bg-[color-mix(in_oklab,var(--color-success-500)_60%,var(--surface-sunken))] text-[#fff]">
                      80
                    </td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-danger-500_color-fff">62</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-70-surface-s">
                      87
                    </td>
                  </tr>
                  <tr>
                    <td className="text-left font-medium">Grade 11</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-success-500_color-fff">93</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-success-500_color-fff">90</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-70-surface-s">
                      86
                    </td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-65-surface-s">
                      84
                    </td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-70-surface-s">
                      88
                    </td>
                  </tr>
                  <tr>
                    <td className="text-left font-medium">Grade 12</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-success-500_color-fff">94</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-success-500_color-fff">91</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-success-500_color-fff">92</td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-70-surface-s">
                      86
                    </td>
                    <td className="py-2 rounded-lg font-semibold u-background-color-mix-in-oklab-color-success-500-70-surface-s">
                      89
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[10.5px] mt-3 u-color-text-tertiary">
              Grade 9 Computer Science flagged for curriculum review · lowest score band
            </p>
          </div>
          {/* Class Rankings — premium podium concept */}
          <div className="surface-card col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="font-display font-bold text-[15px]">Class Rankings</h2>
              <span className="badge-soft badge-success">GPA +0.24</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 items-end">
              <div className="rounded-xl p-3 text-center bg-[var(--surface-sunken)] [order:1]">
                <p className="text-[11.5px] font-semibold truncate">Grade 10-C</p>
                <p className="font-display font-bold text-[15px] mt-0.5">3.87</p>
              </div>
              <div className="rounded-xl p-4 text-center [order:2] u-background-color-primary-600_color-fff">
                <p className="text-[12px] font-semibold truncate">Grade 12-A</p>
                <p className="font-display font-bold text-[19px] mt-0.5">3.94</p>
                <span className="badge-soft !bg-white/15 !text-white mt-1.5">
                  <i className="icon-crown text-[9px]" />
                  Top
                </span>
              </div>
              <div className="rounded-xl p-3 text-center bg-[var(--surface-sunken)] [order:3]">
                <p className="text-[11.5px] font-semibold truncate">Grade 6-A</p>
                <p className="font-display font-bold text-[15px] mt-0.5">3.81</p>
              </div>
            </div>
            <ul className="space-y-1 mt-5">
              <li className="flex items-center gap-3 py-1.5">
                <span className="grid place-items-center size-5 rounded-full text-[10px] font-bold shrink-0 u-background-surface-sunken">
                  4
                </span>
                <span className="min-w-0 flex-1 text-[12px] font-medium truncate">Grade 11-B</span>
                <span className="font-display font-bold text-[12.5px] shrink-0">3.78</span>
              </li>
              <li className="flex items-center gap-3 py-1.5">
                <span className="grid place-items-center size-5 rounded-full text-[10px] font-bold shrink-0 u-background-surface-sunken">
                  5
                </span>
                <span className="min-w-0 flex-1 text-[12px] font-medium truncate">Grade 9-D</span>
                <span className="font-display font-bold text-[12.5px] shrink-0">3.72</span>
              </li>
              <li className="flex items-center gap-3 py-1.5">
                <span className="grid place-items-center size-5 rounded-full text-[10px] font-bold shrink-0 u-background-surface-sunken">
                  6
                </span>
                <span className="min-w-0 flex-1 text-[12px] font-medium truncate">Grade 8-A</span>
                <span className="font-display font-bold text-[12.5px] shrink-0">3.65</span>
              </li>
              <li className="flex items-center gap-3 py-1.5">
                <span className="grid place-items-center size-5 rounded-full text-[10px] font-bold shrink-0 u-background-surface-sunken">
                  7
                </span>
                <span className="min-w-0 flex-1 text-[12px] font-medium truncate">Grade 7-C</span>
                <span className="font-display font-bold text-[12.5px] shrink-0">3.59</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Examination & Classroom Operations ============ */}
        <div className="bento-grid">
          {/* Evaluation progress — gauge grid */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Evaluation Progress</h2>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">Paper grading completion by subject</p>
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center">
                <div className="relative mx-auto u-width-46px_height-46px">
                  <div className="absolute inset-0 rounded-full bg-[conic-gradient(var(--color-success-500)_0%_100%,var(--surface-sunken)_100%_100%)]" />
                  <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                    <span className="font-display font-bold text-[10px]">100%</span>
                  </div>
                </div>
                <p className="text-[8.5px] mt-1.5 u-color-text-tertiary">Math</p>
              </div>
              <div className="text-center">
                <div className="relative mx-auto u-width-46px_height-46px">
                  <div className="absolute inset-0 rounded-full bg-[conic-gradient(var(--color-success-500)_0%_88%,var(--surface-sunken)_88%_100%)]" />
                  <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                    <span className="font-display font-bold text-[10px]">88%</span>
                  </div>
                </div>
                <p className="text-[8.5px] mt-1.5 u-color-text-tertiary">Science</p>
              </div>
              <div className="text-center">
                <div className="relative mx-auto u-width-46px_height-46px">
                  <div className="absolute inset-0 rounded-full u-background-conic-gradient-color-warning-500-0-64-surface-sun" />
                  <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                    <span className="font-display font-bold text-[10px]">64%</span>
                  </div>
                </div>
                <p className="text-[8.5px] mt-1.5 u-color-text-tertiary">انگلیسی</p>
              </div>
              <div className="text-center">
                <div className="relative mx-auto u-width-46px_height-46px">
                  <div className="absolute inset-0 rounded-full bg-[conic-gradient(var(--color-danger-500)_0%_41%,var(--surface-sunken)_41%_100%)]" />
                  <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                    <span className="font-display font-bold text-[10px]">41%</span>
                  </div>
                </div>
                <p className="text-[8.5px] mt-1.5 u-color-text-tertiary">CS</p>
              </div>
            </div>
            <p className="text-[10px] mt-3.5 pt-3.5 u-color-text-tertiary_border-top-1px-solid-border-subtle">
              Computer Science grading lagging · flagged for department follow-up
            </p>
            <ul className="space-y-1.5 mt-3">
              <li className="flex items-center gap-2 rounded-lg p-1.5 u-background-surface-sunken">
                <span className="size-2 rounded-full shrink-0 u-background-color-success-500" />
                <span className="min-w-0 flex-1 text-[10.5px] font-medium truncate">Math</span>
                <span className="badge-soft badge-success shrink-0">انجام‌شده</span>
              </li>
              <li className="flex items-center gap-2 rounded-lg p-1.5 u-background-surface-sunken">
                <span className="size-2 rounded-full shrink-0 u-background-color-success-500" />
                <span className="min-w-0 flex-1 text-[10.5px] font-medium truncate">Science</span>
                <span className="badge-soft badge-success shrink-0">88%</span>
              </li>
              <li className="flex items-center gap-2 rounded-lg p-1.5 u-background-surface-sunken">
                <span className="size-2 rounded-full shrink-0 u-background-color-warning-500" />
                <span className="min-w-0 flex-1 text-[10.5px] font-medium truncate">انگلیسی</span>
                <span className="badge-soft badge-warning shrink-0">Jul 27</span>
              </li>
            </ul>
          </div>
          {/* Smart classroom / digital board usage — meter-bar concept */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[14px] mb-1">Classroom Operations</h2>
            <p className="text-[11px] mb-4 u-color-text-tertiary">Digital board &amp; smart classroom usage</p>
            <div className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="flex items-center gap-1.5 text-[12px] font-medium">
                    <i className="icon-monitor text-[12px] u-color-color-primary-500" />
                    Digital Boards
                  </span>
                  <span className="font-display font-bold text-[12.5px]">85%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[85%] bg-[var(--color-primary-500)]" />
                </div>
                <p className="text-[10px] mt-1 u-color-text-tertiary">29 of 34 active</p>
              </div>
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="flex items-center gap-1.5 text-[12px] font-medium">
                    <i className="icon-cast text-[12px] u-color-color-accent-500" />
                    Smart Sessions
                  </span>
                  <span className="font-display font-bold text-[12.5px]">78%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[78%] bg-[var(--color-accent-500)]" />
                </div>
                <p className="text-[10px] mt-1 u-color-text-tertiary">Live classroom streaming</p>
              </div>
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="flex items-center gap-1.5 text-[12px] font-medium">
                    <i className="icon-flask-conical text-[12px] u-color-color-info-500" />
                    Lab Utilization
                  </span>
                  <span className="font-display font-bold text-[12.5px]">64%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[64%] bg-[var(--color-info-500)]" />
                </div>
                <p className="text-[10px] mt-1 u-color-text-tertiary">Science &amp; computer labs</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mt-4 pt-4 u-border-top-1px-solid-border-subtle-var-surface-sunken">
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[14px] counter-up">76%</p>
                <p className="text-[9px] mt-0.5 u-color-text-tertiary">Overall usage</p>
              </div>
              <div className="rounded-lg p-2 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[14px] u-color-color-success-600-var-color-success-500 counter-up">
                  +5%
                </p>
                <p className="text-[9px] mt-0.5 u-color-text-tertiary">vs last month</p>
              </div>
            </div>
          </div>
          {/* Substitute coverage — checklist concept */}
          <div className="surface-card col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in border border-[var(--color-success-500)]">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <h2 className="font-display font-bold text-[14px]">Substitute Coverage</h2>
              <span className="grid place-items-center size-7 rounded-full badge-solid-success shrink-0">
                <i className="icon-check text-[13px]" />
              </span>
            </div>
            <p className="font-display font-extrabold text-[22px] leading-none">
              <span className="counter-up">4</span>
              <span className="text-[13px] font-medium u-color-text-tertiary">/4</span>
            </p>
            <p className="text-[11px] mt-1 mb-3.5 u-color-text-tertiary">
              All gaps covered · no unassigned periods today
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2.5 rounded-lg p-2 u-background-surface-sunken">
                <span className="grid place-items-center size-6 rounded-full badge-solid-success shrink-0">
                  <i className="icon-check text-[10px]" />
                </span>
                <span className="min-w-0 flex-1 text-[11px] u-color-text-tertiary">R. Nakamura → Grade 9 Science</span>
              </li>
              <li className="flex items-center gap-2.5 rounded-lg p-2 u-background-surface-sunken">
                <span className="grid place-items-center size-6 rounded-full badge-solid-success shrink-0">
                  <i className="icon-check text-[10px]" />
                </span>
                <span className="min-w-0 flex-1 text-[11px] u-color-text-tertiary">O. Larsen → Grade 6 English</span>
              </li>
              <li className="flex items-center gap-2.5 rounded-lg p-2 u-background-surface-sunken">
                <span className="grid place-items-center size-6 rounded-full badge-solid-success shrink-0">
                  <i className="icon-check text-[10px]" />
                </span>
                <span className="min-w-0 flex-1 text-[11px] u-color-text-tertiary">K. Boateng → Grade 4 Science</span>
              </li>
              <li className="flex items-center gap-2.5 rounded-lg p-2 u-background-surface-sunken">
                <span className="grid place-items-center size-6 rounded-full badge-solid-success shrink-0">
                  <i className="icon-check text-[10px]" />
                </span>
                <span className="min-w-0 flex-1 text-[11px] u-color-text-tertiary">D. Alvarez → Grade 7 Math</span>
              </li>
            </ul>
            <p className="text-[10px] mt-3.5 pt-3.5 u-color-text-tertiary_border-top-1px-solid-border-subtle">
              Avg response time to cover a gap: 8 min
            </p>
          </div>
        </div>
        {/* ============ Transportation Live Tracker ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 p-5 lg:p-6 animate-rise-in">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <h2 className="font-display font-bold text-[15px]">Transportation Live Tracker</h2>
                <span className="badge-soft badge-success">
                  <span className="relative flex size-1.5 me-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-success-500" />
                    <span className="relative inline-flex rounded-full size-1.5 u-background-color-success-500" />
                  </span>
                  زنده
                </span>
              </div>
              <div className="flex items-center gap-4 text-[11px] u-color-text-tertiary">
                <span>
                  <strong className="font-display text-[14px] u-color-text-primary-inherit">94%</strong> on-time
                </span>
                <span>
                  <strong className="font-display text-[14px] u-color-text-primary-inherit">12</strong> routes
                </span>
                <span>
                  <strong className="font-display text-[14px] u-color-text-primary-inherit">486</strong> riders
                </span>
                <span className="flex items-center gap-1 u-color-color-warning-600-var-color-warning-500">
                  <i className="icon-alert-triangle text-[11px]" />2 alerts
                </span>
              </div>
            </div>
            <div className="space-y-3.5">
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="grid place-items-center size-8 rounded-xl shrink-0 badge-solid-primary">
                    <i className="icon-bus text-[13px]" />
                  </span>
                  <span className="min-w-0 flex-1 flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold truncate">Route 4 · Maple District</span>
                    <span className="text-[10.5px] shrink-0 u-color-text-tertiary">38 onboard</span>
                  </span>
                  <span className="badge-soft badge-success shrink-0">On Route</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden ms-11 u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-68_background-color-success-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="grid place-items-center size-8 rounded-xl shrink-0 badge-solid-info">
                    <i className="icon-bus text-[13px]" />
                  </span>
                  <span className="min-w-0 flex-1 flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold truncate">Route 7 · Riverside Loop</span>
                    <span className="text-[10.5px] shrink-0 u-color-text-tertiary">29 onboard</span>
                  </span>
                  <span className="badge-soft badge-info shrink-0">At Stop</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden ms-11 u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-45_background-color-info-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="grid place-items-center size-8 rounded-xl shrink-0 badge-solid-warning">
                    <i className="icon-bus text-[13px]" />
                  </span>
                  <span className="min-w-0 flex-1 flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold truncate">Route 2 · Hilltop Ave</span>
                    <span className="text-[10.5px] shrink-0 u-color-text-tertiary">42 onboard</span>
                  </span>
                  <span className="badge-soft badge-warning shrink-0">با تأخیر</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden ms-11 u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-30_background-color-warning-500" />
                </div>
                <p className="text-[10px] mt-1 ms-11 flex items-center gap-1 u-color-color-danger-600-var-color-danger-500">
                  <i className="icon-fuel text-[9px]" />
                  Fuel below 20% · due for service in 3 days
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="grid place-items-center size-8 rounded-xl shrink-0 badge-solid-success">
                    <i className="icon-bus text-[13px]" />
                  </span>
                  <span className="min-w-0 flex-1 flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold truncate">Route 9 · Oakwood Terrace</span>
                    <span className="text-[10.5px] shrink-0 u-color-text-tertiary">21 onboard</span>
                  </span>
                  <span className="badge-soft badge-success shrink-0">Arrived</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden ms-11 u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-100_background-color-success-500" />
                </div>
              </div>
            </div>
            <p className="text-[10.5px] mt-4 flex items-center gap-1.5 u-color-text-tertiary">
              <i className="icon-shield-check text-[11px] u-color-color-success-500" />
              All routes passed safety inspection this week
            </p>
          </div>
        </div>
        {/* ============ Library Intelligence + School Finance ============ */}
        <div className="bento-grid">
          {/* Library Intelligence */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-3 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center gap-2 mb-3">
              <span className="grid place-items-center size-8 rounded-xl badge-solid-info">
                <i className="icon-book-open text-[14px]" />
              </span>
              <h2 className="font-display font-bold text-[15px]">Library Intelligence</h2>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-3.5">
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">4,820</p>
                <p className="text-[9px] u-color-text-tertiary">در دسترس</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">3,412</p>
                <p className="text-[9px] u-color-text-tertiary">Issued</p>
              </div>
              <div className="rounded-xl p-2.5 text-center u-background-surface-sunken">
                <p className="font-display font-bold text-[15px]">67</p>
                <p className="text-[9px] u-color-text-tertiary">سررسید گذشته</p>
              </div>
            </div>
            <p className="text-[11px] font-semibold mb-1.5">Popular This Week</p>
            <ul className="space-y-1.5 text-[11.5px] mb-3">
              <li className="flex items-center justify-between">
                <span className="truncate">"Wonder" · R.J. Palacio</span>
                <span className="text-[10px] shrink-0 u-color-text-tertiary">Grade 6-A</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="truncate">"Percy Jackson"</span>
                <span className="text-[10px] shrink-0 u-color-text-tertiary">Grade 5-B</span>
              </li>
            </ul>
            <Chart type="line" height={70} options={libraryReadingOptions} series={libraryReadingSeries} />
          </div>
          {/* School Finance: fee breakdown donut */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-2">
              <h2 className="font-display font-bold text-[15px]">School Finance</h2>
              <span className="badge-soft badge-warning">18 overdue</span>
            </div>
            <Chart
              type="donut"
              height={160}
              options={financeBreakdownOptions(palette)}
              series={financeBreakdownSeries}
            />
            <ul className="space-y-1 text-[10.5px] mt-1 u-color-text-tertiary">
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-full u-background-10b77f" />
                  Collected
                </span>
                <span className="font-semibold u-color-text-secondary">$924.6K · 72%</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-full u-background-f59e0b" />
                  در انتظار
                </span>
                <span className="font-semibold u-color-text-secondary">$218.4K · 17%</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-[#E23D53]" />
                  Overdue
                </span>
                <span className="font-semibold u-color-text-secondary">$48.6K · 11%</span>
              </li>
            </ul>
          </div>
          {/* Monthly Revenue Trend */}
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Monthly Revenue Trend</h2>
            <p className="text-[11.5px] mb-2 u-color-text-tertiary">Fee revenue collected, last 7 months</p>
            <Chart type="bar" height={210} options={revenueTrendOptions} series={revenueTrendSeries} />
          </div>
        </div>
        {/* ============ Campus Activities & School Activity Timeline ============ */}
        <div className="bento-grid">
          {/* Upcoming events / sports / cultural */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Campus Activities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl p-3 text-center u-background-color-mix-in-oklab-color-warning-500-12-surface-s">
                <span className="grid place-items-center size-9 rounded-full mx-auto mb-1.5 badge-solid-warning">
                  <i className="icon-trophy text-[15px]" />
                </span>
                <p className="text-[11.5px] font-semibold">Sports Day</p>
                <p className="text-[10px] u-color-text-tertiary">Jul 25</p>
              </div>
              <div className="rounded-2xl p-3 text-center bg-[color-mix(in_oklab,var(--color-accent-500)_12%,var(--surface-sunken))]">
                <span className="grid place-items-center size-9 rounded-full mx-auto mb-1.5 badge-solid-accent">
                  <i className="icon-drama text-[15px]" />
                </span>
                <p className="text-[11.5px] font-semibold">Cultural Fest</p>
                <p className="text-[10px] u-color-text-tertiary">Aug 2</p>
              </div>
              <div className="rounded-2xl p-3 text-center u-background-color-mix-in-oklab-color-info-500-12-surface-sunk">
                <span className="grid place-items-center size-9 rounded-full mx-auto mb-1.5 badge-solid-info">
                  <i className="icon-users text-[15px]" />
                </span>
                <p className="text-[11.5px] font-semibold">PTM</p>
                <p className="text-[10px] u-color-text-tertiary">Jul 17</p>
              </div>
              <div className="rounded-2xl p-3 text-center bg-[color-mix(in_oklab,var(--color-success-500)_12%,var(--surface-sunken))]">
                <span className="grid place-items-center size-9 rounded-full mx-auto mb-1.5 badge-solid-success">
                  <i className="icon-music text-[15px]" />
                </span>
                <p className="text-[11.5px] font-semibold">Choir Recital</p>
                <p className="text-[10px] u-color-text-tertiary">Aug 8</p>
              </div>
              <div className="rounded-2xl p-3 text-center u-background-color-mix-in-oklab-color-primary-500-12-surface-s">
                <span className="grid place-items-center size-9 rounded-full mx-auto mb-1.5 badge-solid-primary">
                  <i className="icon-flask-conical text-[15px]" />
                </span>
                <p className="text-[11.5px] font-semibold">Science Fair</p>
                <p className="text-[10px] u-color-text-tertiary">Aug 12</p>
              </div>
              <div className="rounded-2xl p-3 text-center u-background-color-mix-in-oklab-color-danger-500-10-surface-su">
                <span className="grid place-items-center size-9 rounded-full mx-auto mb-1.5 badge-solid-danger">
                  <i className="icon-swords text-[15px]" />
                </span>
                <p className="text-[11.5px] font-semibold">Debate Finals</p>
                <p className="text-[10px] u-color-text-tertiary">Aug 14</p>
              </div>
            </div>
          </div>
          {/* School Activity Timeline — simple dot-line concept */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">School Activity Timeline</h2>
            <div className="relative ps-5">
              <div className="absolute top-1.5 bottom-1.5 left-[3px] w-px bg-[var(--border-subtle,var(--surface-sunken))]" />
              <div className="relative pb-4">
                <span className="absolute rounded-full u-left-20px_top-4px_width-8px_height-8px_background-color-succ" />
                <p className="text-[12.5px] font-semibold">New student admitted – Grade 3-A</p>
                <p className="text-[11px] u-color-text-tertiary">Admissions Office · 12 min ago</p>
              </div>
              <div className="relative pb-4">
                <span className="absolute rounded-full u-left-20px_top-4px_width-8px_height-8px_background-color-succ" />
                <p className="text-[12.5px] font-semibold">Attendance marked for all classes</p>
                <p className="text-[11px] u-color-text-tertiary">System · 45 min ago</p>
              </div>
              <div className="relative pb-4">
                <span className="absolute rounded-full u-left-20px_top-4px_width-8px_height-8px_background-color-succ" />
                <p className="text-[12.5px] font-semibold">Mathematics finals scheduled for Jul 25</p>
                <p className="text-[11px] u-color-text-tertiary">Exam Cell · 1h ago</p>
              </div>
              <div className="relative">
                <span className="absolute rounded-full left-[-20px] top-[4px] w-[8px] h-[8px] border-2 border-[var(--border-subtle,var(--text-tertiary))] bg-[var(--surface-raised)]" />
                <p className="text-[12.5px] font-semibold u-color-text-tertiary">
                  Essay assignment submitted – Grade 9-A
                </p>
                <p className="text-[11px] u-color-text-tertiary">English Dept. · 2h ago</p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Advanced Student Table ============ */}
        <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">Advanced Student Directory</h2>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Full roster · attendance, academics, fee &amp; enrollment status
              </p>
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin -mx-1">
            <table className="w-full min-w-[1100px] text-[11.5px] text-left border-separate [border-spacing:0_6px]">
              <thead>
                <tr className="text-[10.5px] u-color-text-tertiary">
                  <th className="font-medium px-2 pb-1" scope="col">
                    Student ID
                  </th>
                  <th className="font-medium px-2 pb-1" scope="col">
                    نام
                  </th>
                  <th className="font-medium px-2 pb-1" scope="col">
                    نمره
                  </th>
                  <th className="font-medium px-2 pb-1" scope="col">
                    Section
                  </th>
                  <th className="font-medium px-2 pb-1" scope="col">
                    حضور و غیاب
                  </th>
                  <th className="font-medium px-2 pb-1" scope="col">
                    GPA
                  </th>
                  <th className="font-medium px-2 pb-1" scope="col">
                    Class Teacher
                  </th>
                  <th className="font-medium px-2 pb-1" scope="col">
                    Parent
                  </th>
                  <th className="font-medium px-2 pb-1" scope="col">
                    Fee Status
                  </th>
                  <th className="font-medium px-2 pb-1" scope="col">
                    Enrolled
                  </th>
                  <th className="font-medium px-2 pb-1" scope="col">
                    وضعیت
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  className="u-background-surface-sunken cursor-pointer"
                  tabIndex={0}
                  role="link"
                  onClick={() => navigate(all_routes.studentProfile)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") navigate(all_routes.studentProfile);
                  }}
                >
                  <td className="px-2 py-2.5 rounded-s-xl font-medium">STU-10421</td>
                  <td className="px-2 py-2.5 font-semibold">Emma M.</td>
                  <td className="px-2 py-2.5">10</td>
                  <td className="px-2 py-2.5">C</td>
                  <td className="px-2 py-2.5">97%</td>
                  <td className="px-2 py-2.5">3.98</td>
                  <td className="px-2 py-2.5">D. Alvarez</td>
                  <td className="px-2 py-2.5">David M.</td>
                  <td className="px-2 py-2.5">
                    <span className="badge-soft badge-success">پرداخت‌شده</span>
                  </td>
                  <td className="px-2 py-2.5">Aug 12, 2021</td>
                  <td className="px-2 py-2.5 rounded-e-xl">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
                <tr
                  className="u-background-surface-sunken cursor-pointer"
                  tabIndex={0}
                  role="link"
                  onClick={() => navigate(all_routes.studentProfile)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") navigate(all_routes.studentProfile);
                  }}
                >
                  <td className="px-2 py-2.5 rounded-s-xl font-medium">STU-10488</td>
                  <td className="px-2 py-2.5 font-semibold">Noah K.</td>
                  <td className="px-2 py-2.5">12</td>
                  <td className="px-2 py-2.5">A</td>
                  <td className="px-2 py-2.5">95%</td>
                  <td className="px-2 py-2.5">3.91</td>
                  <td className="px-2 py-2.5">R. Nakamura</td>
                  <td className="px-2 py-2.5">Elena K.</td>
                  <td className="px-2 py-2.5">
                    <span className="badge-soft badge-success">پرداخت‌شده</span>
                  </td>
                  <td className="px-2 py-2.5">Aug 3, 2019</td>
                  <td className="px-2 py-2.5 rounded-e-xl">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
                <tr
                  className="u-background-surface-sunken cursor-pointer"
                  tabIndex={0}
                  role="link"
                  onClick={() => navigate(all_routes.studentProfile)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") navigate(all_routes.studentProfile);
                  }}
                >
                  <td className="px-2 py-2.5 rounded-s-xl font-medium">STU-10552</td>
                  <td className="px-2 py-2.5 font-semibold">Priya S.</td>
                  <td className="px-2 py-2.5">8</td>
                  <td className="px-2 py-2.5">B</td>
                  <td className="px-2 py-2.5">94%</td>
                  <td className="px-2 py-2.5">3.86</td>
                  <td className="px-2 py-2.5">K. Boateng</td>
                  <td className="px-2 py-2.5">Rahul S.</td>
                  <td className="px-2 py-2.5">
                    <span className="badge-soft badge-warning">در انتظار</span>
                  </td>
                  <td className="px-2 py-2.5">Aug 14, 2022</td>
                  <td className="px-2 py-2.5 rounded-e-xl">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
                <tr
                  className="u-background-surface-sunken cursor-pointer"
                  tabIndex={0}
                  role="link"
                  onClick={() => navigate(all_routes.studentProfile)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") navigate(all_routes.studentProfile);
                  }}
                >
                  <td className="px-2 py-2.5 rounded-s-xl font-medium">STU-10603</td>
                  <td className="px-2 py-2.5 font-semibold">Liam W.</td>
                  <td className="px-2 py-2.5">6</td>
                  <td className="px-2 py-2.5">A</td>
                  <td className="px-2 py-2.5">98%</td>
                  <td className="px-2 py-2.5">3.79</td>
                  <td className="px-2 py-2.5">D. Alvarez</td>
                  <td className="px-2 py-2.5">Grace W.</td>
                  <td className="px-2 py-2.5">
                    <span className="badge-soft badge-success">پرداخت‌شده</span>
                  </td>
                  <td className="px-2 py-2.5">Aug 20, 2024</td>
                  <td className="px-2 py-2.5 rounded-e-xl">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
                <tr
                  className="u-background-surface-sunken cursor-pointer"
                  tabIndex={0}
                  role="link"
                  onClick={() => navigate(all_routes.studentProfile)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") navigate(all_routes.studentProfile);
                  }}
                >
                  <td className="px-2 py-2.5 rounded-s-xl font-medium">STU-10671</td>
                  <td className="px-2 py-2.5 font-semibold">Ava C.</td>
                  <td className="px-2 py-2.5">3</td>
                  <td className="px-2 py-2.5">A</td>
                  <td className="px-2 py-2.5">96%</td>
                  <td className="px-2 py-2.5">3.74</td>
                  <td className="px-2 py-2.5">O. Larsen</td>
                  <td className="px-2 py-2.5">Marcus C.</td>
                  <td className="px-2 py-2.5">
                    <span className="badge-soft badge-success">پرداخت‌شده</span>
                  </td>
                  <td className="px-2 py-2.5">Aug 9, 2023</td>
                  <td className="px-2 py-2.5 rounded-e-xl">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[10.5px] mt-3.5 u-color-text-tertiary">Showing 5 of 1,284 students · 1 flagged at-risk</p>
        </div>
      </main>
      <SchoolManagementModal
        copilotOpen={copilotOpen}
        onCopilotClose={() => setCopilotOpen(false)}
        studentOpen={studentOpen}
        onStudentClose={() => setStudentOpen(false)}
      />
    </>
  );
};

export default SchoolManagement;
