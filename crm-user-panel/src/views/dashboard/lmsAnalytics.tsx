import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { useChartPalette } from "../../hooks/useChartPalette";
import { all_routes } from "../../routes/all_routes";
import {
  assessmentOptions,
  assessmentSeries,
  instructorOptions,
  instructorSeries,
  revenueOptions,
  revenueSeries,
} from "./charts/lmsAnalyticsCharts";
import LmsAnalyticsModal from "./modal/lmsAnalyticsModal";

const LmsAnalytics = () => {
  const palette = useChartPalette();
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [courseOpen, setCourseOpen] = useState(false);
  const [forecastDismissed, setForecastDismissed] = useState(false);

  return (
    <>
      <Breadcrumb title="Enterprise Learning Intelligence Center" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Welcome: Learning Pulse Hero ============ */}
        <div className="relative overflow-hidden rounded-2xl animate-rise-in [border:1px_solid_var(--border-subtle)] lms-cx-1">
          <div className="absolute -top-12 -right-10 rounded-full opacity-40 pointer-events-none w-[220px] h-[220px] blur-[6px] lms-cx-2" />
          <div className="absolute bottom-0 right-24 rounded-full opacity-25 pointer-events-none w-[140px] h-[140px] blur-[4px] lms-cx-3" />
          <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-0">
            {/* Greeting */}
            <div className="lg:col-span-2 p-5 lg:p-6 flex items-center gap-4 lg:border-e u-border-color-border-subtle">
              <span className="relative shrink-0 rounded-2xl p-[2px] u-background-linear-gradient-135deg-color-primary-500-color-ac">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  alt="Admin"
                  className="size-14 rounded-2xl object-cover block u-background-surface-raised"
                />
                <span className="absolute -bottom-0.5 -end-0.5 size-3.5 rounded-full bg-[var(--color-success-500)] [border:2px_solid_var(--surface-raised)]" />
              </span>
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  <i className="icon-sparkles text-[11px] u-color-color-accent-500" />
                  Good morning
                </span>
                <h2 className="font-display font-bold text-[19px] mt-0.5 leading-tight">Welcome back, Alexandra 👋</h2>
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="badge-soft badge-success !text-[10px] !rounded">
                    <i className="icon-trending-up text-[10px] mr-0.5" />
                    Engagement +18.2%
                  </span>
                  <span className="badge-soft badge-primary !text-[10px] !rounded">
                    <i className="icon-users text-[10px] mr-0.5" />
                    184.6K learners
                  </span>
                  <span className="badge-soft badge-warning !text-[10px] !rounded">
                    <i className="icon-alert-triangle text-[10px] mr-0.5" />
                    214 at risk
                  </span>
                </div>
              </div>
            </div>
            {/* Journey milestone progress */}
            <div className="lg:col-span-2 p-5 lg:p-6 flex flex-col justify-center lg:border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-semibold u-color-text-secondary">Quarterly Learning Journey</p>
                <span className="font-display font-extrabold text-[15px] u-color-color-primary-600">78.6%</span>
              </div>
              <div className="relative">
                <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full relative overflow-hidden w-[78.6%] lms-cx-4">
                    <span className="absolute inset-0 [animation:lmsShimmer_2.4s_linear_infinite] lms-cx-5" />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex flex-col items-center gap-1">
                    <span className="size-2 rounded-full u-background-color-primary-500" />
                    <span className="text-[9px] u-color-text-tertiary">ثبت‌نام‌شده</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="size-2 rounded-full u-background-color-primary-500" />
                    <span className="text-[9px] u-color-text-tertiary">Learning</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="size-2 rounded-full u-background-color-accent-500" />
                    <span className="text-[9px] u-color-text-tertiary">Assessed</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="size-2 rounded-full bg-[var(--surface-sunken)] [border:1.5px_solid_var(--border-default)]" />
                    <span className="text-[9px] u-color-text-tertiary">Certified</span>
                  </div>
                </div>
              </div>
              <p className="text-[11px] mt-3 u-color-text-tertiary">
                On pace to close the quarter <strong className="u-color-color-success-600">9.4 pts</strong> above
                target.
              </p>
            </div>
            {/* Quick actions */}
            <div className="p-5 lg:p-6 flex flex-col justify-center gap-2">
              <Link
                to={all_routes.courseBuilder}
                className="btn btn-primary !rounded-md w-full !text-[11.5px] justify-center"
              >
                <i className="icon-plus text-[13px]" />
                New Course
              </Link>
              <Link
                to={all_routes.learningPath}
                className="btn btn-outline !rounded-md w-full !text-[11.5px] justify-center"
              >
                <i className="icon-route text-[13px]" />
                Create Path
              </Link>
              <button
                type="button"
                className="btn btn-outline !rounded-md w-full !text-[11.5px] justify-center"
                onClick={() => setCopilotOpen(true)}
              >
                <i className="icon-file-text text-[13px]" />
                Generate Report
              </button>
            </div>
          </div>
        </div>
        {/* ============ Learning Intelligence Center ============ */}
        <div className="grid grid-cols-12 gap-5">
          <div
            className={`${forecastDismissed ? "hidden " : ""}relative overflow-hidden col-span-12 lg:col-span-5 rounded-2xl p-5 lg:p-6 animate-rise-in text-[#fff] lms-cx-6`}
          >
            <div className="absolute -top-10 -right-8 rounded-full pointer-events-none w-[180px] h-[180px] lms-cx-7" />
            <div className="absolute inset-0 pointer-events-none opacity-[.08] [background-size:14px_14px] lms-cx-8" />
            <div className="absolute bottom-0 left-0 right-0 pointer-events-none opacity-30 h-[60px] lms-cx-9" />
            <div className="relative flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide u-color-rgba-255-255-255-75">
                <i className="icon-sparkles text-[12px]" />
                AI Forecast · Report 03a
              </span>
              <span className="grid place-items-center rounded-xl size-9 u-background-rgba-255-255-255-14">
                <i className="icon-brain text-[16px]" />
              </span>
            </div>
            <div className="relative flex items-center gap-5 mt-4">
              <div className="relative shrink-0 u-width-84px_height-84px">
                <div className="absolute inset-0 rounded-full lms-cx-10" />
                <div className="absolute rounded-full grid place-items-center inset-[6px] bg-[color-mix(in_srgb,_var(--color-primary-700)_88%,_black)]">
                  <div className="text-center">
                    <span className="block font-display font-bold text-[15px]">68%</span>
                    <span className="block text-[8px] text-[rgba(255,255,255,.65)]">confidence</span>
                  </div>
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] u-color-rgba-255-255-255-7">Projected Completion Lift</p>
                <div className="flex items-end gap-2 mt-1">
                  <h3 className="font-display font-extrabold text-[34px] leading-none u-color-fff counter-up">+9.4</h3>
                  <span className="text-[13px] font-semibold pb-1 u-color-rgba-255-255-255-75">pts / quarter</span>
                </div>
              </div>
            </div>
            <div className="relative grid grid-cols-3 gap-2 mt-4 pt-3.5 u-border-top-1px-solid-rgba-255-255-255-16">
              <div>
                <p className="font-display font-bold text-[14px] leading-none u-color-fff counter-up">184.6K</p>
                <p className="text-[9px] mt-1 u-color-rgba-255-255-255-6">Journeys scanned</p>
              </div>
              <div>
                <p className="font-display font-bold text-[14px] leading-none u-color-fff">Cloud Security</p>
                <p className="text-[9px] mt-1 u-color-rgba-255-255-255-6">Fastest-growing gap</p>
              </div>
              <div>
                <p className="font-display font-bold text-[14px] leading-none u-color-fff counter-up">412</p>
                <p className="text-[9px] mt-1 u-color-rgba-255-255-255-6">Engineering staff impacted</p>
              </div>
            </div>
            <div className="relative flex items-center gap-2 mt-4 flex-wrap">
              <Link
                to={all_routes.examAnalytics}
                className="btn !rounded-md !text-[11.5px] !py-1.5 bg-[#fff] text-[var(--color-primary-700)] [border:none]"
              >
                View Full Report
              </Link>
              <button
                type="button"
                onClick={() => setForecastDismissed(true)}
                className="btn !rounded-md !text-[11.5px] !py-1.5 bg-[rgba(255,255,255,.12)] text-[#fff] [border:1px_solid_rgba(255,255,255,.3)]"
              >
                Dismiss
              </button>
            </div>
            <div className="relative mt-4 pt-3.5 u-border-top-1px-solid-rgba-255-255-255-16">
              <p className="text-[9.5px] font-semibold uppercase tracking-wide mb-2 u-color-rgba-255-255-255-6">
                Recommended next steps
              </p>
              <ul className="space-y-1.5">
                <li className="flex items-center gap-2 text-[11px] u-color-rgba-255-255-255-85">
                  <i className="icon-check-circle text-[12px] shrink-0 u-color-fff" />
                  Assign Cloud Security path to 412 Engineering staff
                </li>
                <li className="flex items-center gap-2 text-[11px] u-color-rgba-255-255-255-85">
                  <i className="icon-check-circle text-[12px] shrink-0 u-color-fff" />
                  Schedule a live workshop with Dr. Elena Vasquez
                </li>
              </ul>
            </div>
          </div>
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-7 p-5 lg:p-6">
            <div className="flex items-end justify-between gap-3 pb-2.5 mb-3 border-b u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[15px]">Today's Recommendations</h2>
              <span className="badge-soft badge-primary !rounded">5 active insights</span>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table min-w-[560px] w-full">
                <thead>
                  <tr>
                    <th scope="col">اولویت</th>
                    <th scope="col">Insight</th>
                    <th scope="col">Detail</th>
                    <th scope="col" />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="badge-soft badge-danger !text-[10px] !rounded">زیاد</span>
                    </td>
                    <td className="font-medium">
                      Dropout prediction: 214 learners at high risk in "Cloud Architecture with AWS"
                    </td>
                    <td className="u-color-text-tertiary">Automated nudge sequence · est. recovery 62%</td>
                    <td>
                      <button type="button" className="btn btn-outline !rounded !text-[10.5px] !py-1 !px-2.5">
                        Act
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="badge-soft badge-warning !text-[10px] !rounded">متوسط</span>
                    </td>
                    <td className="font-medium">Skill gap detected: Cloud Security proficiency 34% below org target</td>
                    <td className="u-color-text-tertiary">Suggested path assignment for 412 Engineering staff</td>
                    <td>
                      <button type="button" className="btn btn-outline !rounded !text-[10.5px] !py-1 !px-2.5">
                        Act
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="badge-soft badge-info !text-[10px] !rounded">اطلاعات</span>
                    </td>
                    <td className="font-medium">Personalized recommendations generated for 1,840 new learners</td>
                    <td className="u-color-text-tertiary">Based on role, past performance, career trajectory</td>
                    <td>
                      <button type="button" className="btn btn-outline !rounded !text-[10.5px] !py-1 !px-2.5">
                        بررسی
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="badge-soft badge-primary !text-[10px] !rounded">کم</span>
                    </td>
                    <td className="font-medium">
                      Weak topic detected: "State Management at Scale" — 47% avg. quiz score
                    </td>
                    <td className="u-color-text-tertiary">Supplemental micro-lesson before Module 4</td>
                    <td>
                      <button type="button" className="btn btn-outline !rounded !text-[10.5px] !py-1 !px-2.5">
                        Act
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="badge-soft badge-warning !text-[10px] !rounded">متوسط</span>
                    </td>
                    <td className="font-medium">Engagement dip detected: EMEA cohort down 9% week-over-week</td>
                    <td className="u-color-text-tertiary">Trigger re-engagement email sequence</td>
                    <td>
                      <button type="button" className="btn btn-outline !rounded !text-[10.5px] !py-1 !px-2.5">
                        Act
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* ============ Gamification / Community: season leaderboard ============ */}
        <div className="surface-card is-interactive animate-rise-in !rounded-2xl p-5 lg:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3 pb-3 mb-4 border-b u-border-color-border-subtle">
            <div>
              <h2 className="font-display font-bold text-[15px] mt-0.5">Gamification &amp; Community</h2>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-32">
                <div className="flex items-center justify-between text-[9.5px] mb-1">
                  <span className="u-color-text-tertiary">Season 4</span>
                  <span className="font-semibold">12 days left</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[72%] lms-cx-11" />
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            {/* Top 3 streak/points leaders */}
            <div className="lg:col-span-3">
              <p className="text-[10.5px] font-semibold mb-2.5 u-color-text-tertiary">Top performers this season</p>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-2.5 rounded-xl u-background-color-mix-in-srgb-color-warning-500-8-surface-sun">
                  <span className="grid place-items-center rounded-full size-6 shrink-0 font-display font-bold text-[11px] u-background-ffd700_color-6b4e00">
                    1
                  </span>
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-08.jpg"
                    alt="Rina Kapoor"
                    className="size-9 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold truncate">Rina Kapoor</p>
                    <p className="text-[10px] u-color-text-tertiary">
                      <i className="icon-flame text-[10px] mr-0.5 u-color-color-warning-500" />
                      61-day streak
                    </p>
                  </div>
                  <span className="font-display font-bold text-[13px] shrink-0">
                    <span className="counter-up">612K</span>
                    <span className="text-[9px] font-normal u-color-text-tertiary"> pts</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-xl u-background-surface-sunken">
                  <span className="grid place-items-center rounded-full size-6 shrink-0 font-display font-bold text-[11px] u-background-c0c0c0_color-fff">
                    2
                  </span>
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-14.jpg"
                    alt="David Liang"
                    className="size-9 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold truncate">David Liang</p>
                    <p className="text-[10px] u-color-text-tertiary">
                      <i className="icon-medal text-[10px] mr-0.5 u-color-color-info-500" />
                      Top learner overall
                    </p>
                  </div>
                  <span className="font-display font-bold text-[13px] shrink-0">
                    <span className="counter-up">548K</span>
                    <span className="text-[9px] font-normal u-color-text-tertiary"> pts</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-xl u-background-surface-sunken">
                  <span className="grid place-items-center rounded-full size-6 shrink-0 font-display font-bold text-[11px] u-background-cd7f32_color-fff">
                    3
                  </span>
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    alt="Sofia Mendes"
                    className="size-9 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold truncate">Sofia Mendes</p>
                    <p className="text-[10px] u-color-text-tertiary">
                      <i className="icon-award text-[10px] mr-0.5 u-color-color-success-500" />9 badges this season
                    </p>
                  </div>
                  <span className="font-display font-bold text-[13px] shrink-0">
                    <span className="counter-up">501K</span>
                    <span className="text-[9px] font-normal u-color-text-tertiary"> pts</span>
                  </span>
                </div>
              </div>
            </div>
            {/* Community stat tiles */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <span className="grid place-items-center rounded-lg size-8 mb-2 u-background-color-mix-in-srgb-color-primary-500-14-transparen-2">
                  <i className="icon-zap text-[14px]" />
                </span>
                <p className="font-display font-bold text-[17px] leading-none counter-up">2.4M</p>
                <p className="text-[9.5px] mt-1 u-color-text-tertiary">Points earned</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <span className="grid place-items-center rounded-lg size-8 mb-2 u-background-color-mix-in-srgb-color-success-500-14-transparen">
                  <i className="icon-award text-[14px]" />
                </span>
                <p className="font-display font-bold text-[17px] leading-none counter-up">18,240</p>
                <p className="text-[9.5px] mt-1 u-color-text-tertiary">Badges unlocked</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <span className="grid place-items-center rounded-lg size-8 mb-2 u-background-color-mix-in-srgb-color-warning-500-14-transparen">
                  <i className="icon-flame text-[14px]" />
                </span>
                <p className="font-display font-bold text-[17px] leading-none counter-up">3,860</p>
                <p className="text-[9.5px] mt-1 u-color-text-tertiary">Active streaks</p>
              </div>
              <div className="rounded-xl p-3 u-background-surface-sunken">
                <span className="grid place-items-center rounded-lg size-8 mb-2 bg-[color-mix(in_srgb,_var(--color-info-500)_14%,_transparent)] text-[var(--color-info-600)]">
                  <i className="icon-swords text-[14px]" />
                </span>
                <p className="font-display font-bold text-[17px] leading-none counter-up">42</p>
                <p className="text-[9.5px] mt-1 u-color-text-tertiary">Challenges live · 4,120 joined</p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Instructor + Skill Intelligence ============ */}
        <div className="grid grid-cols-12 gap-5">
          {/* Instructor Leaderboard: podium + ranked cards */}
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-4 p-5 lg:p-6">
            <div className="flex items-end justify-between gap-3 pb-2.5 mb-3.5 border-b u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[15px]">Instructor Leaderboard</h2>
              <span className="badge-soft badge-info !rounded">by rating</span>
            </div>
            {/* Podium: top 3 */}
            <div className="grid grid-cols-3 items-end gap-2 mb-4">
              <div className="text-center">
                <span className="relative inline-flex rounded-full p-[2px] mx-auto lms-cx-12">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-08.jpg"
                    alt="Marcus Chen"
                    className="size-10 rounded-full object-cover block"
                  />
                  <span className="absolute -bottom-1 -right-1 grid place-items-center rounded-full text-[9px] font-bold size-4 u-background-c0c0c0_color-fff">
                    2
                  </span>
                </span>
                <p className="text-[10.5px] font-semibold mt-1.5 truncate">Marcus Chen</p>
                <div className="rounded-t-lg mt-1.5 h-[28px] bg-[color-mix(in_srgb,_var(--color-primary-500)_18%,_transparent)]" />
              </div>
              <div className="text-center">
                <span className="relative inline-flex rounded-full p-[2px] mx-auto lms-cx-13">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-05.jpg"
                    alt="Dr. Elena Vasquez"
                    className="size-12 rounded-full object-cover block"
                  />
                  <span className="absolute -bottom-1 -right-1 grid place-items-center rounded-full text-[9.5px] font-bold size-5 u-background-ffd700_color-6b4e00">
                    <i className="icon-crown text-[10px]" />
                  </span>
                </span>
                <p className="text-[11px] font-semibold mt-1.5 truncate">Dr. Elena Vasquez</p>
                <p className="text-[9.5px] u-color-text-tertiary">4.9 · 312 hrs</p>
                <div className="rounded-t-lg mt-1.5 h-[40px] bg-[color-mix(in_srgb,_var(--color-warning-500)_20%,_transparent)]" />
              </div>
              <div className="text-center">
                <span className="relative inline-flex rounded-full p-[2px] mx-auto lms-cx-14">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    alt="Sofia Mendes"
                    className="size-10 rounded-full object-cover block"
                  />
                  <span className="absolute -bottom-1 -right-1 grid place-items-center rounded-full text-[9px] font-bold size-4 u-background-cd7f32_color-fff">
                    3
                  </span>
                </span>
                <p className="text-[10.5px] font-semibold mt-1.5 truncate">Sofia Mendes</p>
                <div className="rounded-t-lg mt-1.5 h-[20px] bg-[color-mix(in_srgb,_var(--color-accent-500)_18%,_transparent)]" />
              </div>
            </div>
            {/* Rest of the list */}
            <ul className="space-y-2.5 pt-1">
              <li className="flex items-center gap-2.5">
                <span className="grid place-items-center rounded-full size-5 shrink-0 font-display font-bold text-[10px] u-background-surface-sunken_color-text-tertiary">
                  4
                </span>
                <span className="text-[12px] font-medium flex-1 truncate">James Okafor</span>
                <span className="text-[10.5px] font-semibold u-color-text-tertiary">
                  4.5
                  <i className="icon-star text-[9px] ml-0.5 u-color-color-warning-500" />
                </span>
                <span className="badge-soft badge-primary !text-[9px] !rounded shrink-0">91%</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="grid place-items-center rounded-full size-5 shrink-0 font-display font-bold text-[10px] u-background-surface-sunken_color-text-tertiary">
                  5
                </span>
                <span className="text-[12px] font-medium flex-1 truncate">Priya Nair</span>
                <span className="text-[10.5px] font-semibold u-color-text-tertiary">
                  4.4
                  <i className="icon-star text-[9px] ml-0.5 u-color-color-warning-500" />
                </span>
                <span className="badge-soft badge-primary !text-[9px] !rounded shrink-0">88%</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="grid place-items-center rounded-full size-5 shrink-0 font-display font-bold text-[10px] u-background-surface-sunken_color-text-tertiary">
                  6
                </span>
                <span className="text-[12px] font-medium flex-1 truncate">Kenji Mori</span>
                <span className="text-[10.5px] font-semibold u-color-text-tertiary">
                  4.3
                  <i className="icon-star text-[9px] ml-0.5 u-color-color-warning-500" />
                </span>
                <span className="badge-soft badge-primary !text-[9px] !rounded shrink-0">85%</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="grid place-items-center rounded-full size-5 shrink-0 font-display font-bold text-[10px] u-background-surface-sunken_color-text-tertiary">
                  7
                </span>
                <span className="text-[12px] font-medium flex-1 truncate">Diego Paredes</span>
                <span className="text-[10.5px] font-semibold u-color-text-tertiary">
                  4.1
                  <i className="icon-star text-[9px] ml-0.5 u-color-color-warning-500" />
                </span>
                <span className="badge-soft badge-primary !text-[9px] !rounded shrink-0">80%</span>
              </li>
            </ul>
            <button type="button" className="btn btn-outline !rounded-md w-full !text-[11.5px] mt-4">
              View All Instructors
            </button>
          </div>
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-4 p-5 lg:p-6">
            <h2 className="font-display font-bold text-[14.5px] mb-1 pb-2 border-b u-border-color-border-subtle">
              Instructor Performance
            </h2>
            <p className="text-[11px] mt-2 mb-2 u-color-text-tertiary">
              Rating · teaching hours · response time · satisfaction
            </p>
            <div className="u-height-280px">
              <Chart type="bar" height={280} options={instructorOptions(palette)} series={instructorSeries} />
            </div>
          </div>
          {/* Skill Intelligence: radial gauge grid */}
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-4 p-5 lg:p-6 flex flex-col">
            <h2 className="font-display font-bold text-[15px] mb-1 pb-2 border-b u-border-color-border-subtle">
              Skill Intelligence
            </h2>
            <p className="text-[11px] mt-2 mb-3.5 u-color-text-tertiary">
              Median proficiency · technical &amp; business skills
            </p>
            <div className="grid grid-cols-2 gap-3.5 flex-1">
              <div className="text-center">
                <div className="relative mx-auto u-width-68px_height-68px">
                  <div className="absolute inset-0 rounded-full lms-cx-15" />
                  <div className="absolute rounded-full grid place-items-center u-inset-6px_background-surface-raised">
                    <span className="font-display font-bold text-[13px]">80%</span>
                  </div>
                </div>
                <p className="text-[10.5px] font-semibold mt-2">Cloud/DevOps</p>
                <span className="badge-soft badge-primary !text-[9px] !rounded mt-1">Level 4</span>
              </div>
              <div className="text-center">
                <div className="relative mx-auto u-width-68px_height-68px">
                  <div className="absolute inset-0 rounded-full lms-cx-16" />
                  <div className="absolute rounded-full grid place-items-center u-inset-6px_background-surface-raised">
                    <span className="font-display font-bold text-[13px]">60%</span>
                  </div>
                </div>
                <p className="text-[10.5px] font-semibold mt-2">Data &amp; AI</p>
                <span className="badge-soft badge-info !text-[9px] !rounded mt-1">Level 3</span>
              </div>
              <div className="text-center">
                <div className="relative mx-auto u-width-68px_height-68px">
                  <div className="absolute inset-0 rounded-full lms-cx-17" />
                  <div className="absolute rounded-full grid place-items-center u-inset-6px_background-surface-raised">
                    <span className="font-display font-bold text-[13px]">44%</span>
                  </div>
                </div>
                <p className="text-[10.5px] font-semibold mt-2">مدیریت ارشد</p>
                <span className="badge-soft badge-accent !text-[9px] !rounded mt-1">Level 2</span>
              </div>
              <div className="text-center">
                <div className="relative mx-auto u-width-68px_height-68px">
                  <div className="absolute inset-0 rounded-full lms-cx-18" />
                  <div className="absolute rounded-full grid place-items-center u-inset-6px_background-surface-raised">
                    <span className="font-display font-bold text-[13px]">34%</span>
                  </div>
                </div>
                <p className="text-[10.5px] font-semibold mt-2">Cloud Security</p>
                <span className="badge-soft badge-warning !text-[9px] !rounded mt-1">Level 2</span>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Assessment & Certification ============ */}
        <div className="grid grid-cols-12 gap-5">
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-4 p-5 lg:p-6">
            <h2 className="font-display font-bold text-[14.5px] mb-1 pb-2 border-b u-border-color-border-subtle">
              Assessment Distribution
            </h2>
            <p className="text-[11px] mt-2 mb-2 u-color-text-tertiary">Pass / fail across all graded assessments</p>
            <div className="u-height-220px">
              <Chart type="donut" height={220} options={assessmentOptions(palette)} series={assessmentSeries} />
            </div>
          </div>
          {/* Certification Tracker: badge tiles with progress rings */}
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-5 p-5 lg:p-6">
            <div className="flex items-end justify-between gap-3 pb-2.5 mb-4 border-b u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[14.5px]">Certification Tracker</h2>
              <span className="badge-soft badge-primary !rounded">6 in flight</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl p-3 flex items-center gap-3 u-background-surface-sunken">
                <div className="relative shrink-0 u-width-46px_height-46px">
                  <div className="absolute inset-0 rounded-full lms-cx-19" />
                  <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                    <span className="font-display font-bold text-[10.5px]">82%</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold truncate">AWS Cloud Practitioner</p>
                  <span className="text-[9.5px] u-color-color-success-600">On track</span>
                </div>
              </div>
              <div className="rounded-xl p-3 flex items-center gap-3 u-background-surface-sunken">
                <div className="relative shrink-0 u-width-46px_height-46px">
                  <div className="absolute inset-0 rounded-full lms-cx-20" />
                  <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                    <span className="font-display font-bold text-[10.5px]">54%</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold truncate">PMP Certification</p>
                  <span className="text-[9.5px] u-color-color-info-600">در حال انجام</span>
                </div>
              </div>
              <div className="rounded-xl p-3 flex items-center gap-3 bg-[color-mix(in_srgb,_var(--color-success-500)_8%,_var(--surface-sunken))]">
                <div className="relative shrink-0 u-width-46px_height-46px">
                  <div className="absolute inset-0 rounded-full lms-cx-21" />
                  <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                    <i className="icon-check text-[15px] u-color-color-success-600" />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold truncate">Google UX Design</p>
                  <span className="text-[9.5px] u-color-color-success-600">Complete</span>
                </div>
              </div>
              <div className="rounded-xl p-3 flex items-center gap-3 u-background-color-mix-in-srgb-color-warning-500-8-surface-sun">
                <div className="relative shrink-0 u-width-46px_height-46px">
                  <div className="absolute inset-0 rounded-full lms-cx-22" />
                  <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                    <span className="font-display font-bold text-[10.5px]">24%</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold truncate">CompTIA Security+</p>
                  <span className="text-[9.5px] u-color-color-warning-600">At risk</span>
                </div>
              </div>
              <div className="rounded-xl p-3 flex items-center gap-3 u-background-surface-sunken">
                <div className="relative shrink-0 u-width-46px_height-46px">
                  <div className="absolute inset-0 rounded-full lms-cx-23" />
                  <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                    <span className="font-display font-bold text-[10.5px]">68%</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold truncate">Scrum Master (CSM)</p>
                  <span className="text-[9.5px] u-color-color-info-600">در حال انجام</span>
                </div>
              </div>
              <div className="rounded-xl p-3 flex items-center gap-3 bg-[color-mix(in_srgb,_var(--color-danger-500)_8%,_var(--surface-sunken))]">
                <div className="relative shrink-0 u-width-46px_height-46px">
                  <div className="absolute inset-0 rounded-full lms-cx-24" />
                  <div className="absolute rounded-full grid place-items-center u-inset-4px_background-surface-raised">
                    <span className="font-display font-bold text-[10.5px]">12%</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold truncate">Azure Solutions Architect</p>
                  <span className="text-[9.5px] u-color-color-danger-600">Just started</span>
                </div>
              </div>
            </div>
          </div>
          {/* Pass Rate by Track: horizontal ranked chart */}
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-3 p-5 lg:p-6">
            <div className="flex items-end justify-between gap-3 pb-2.5 mb-4 border-b u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[14.5px]">Pass Rate by Track</h2>
            </div>
            <div className="flex items-end justify-between gap-2 u-height-150px">
              <div className="flex flex-col items-center justify-end h-full flex-1">
                <span className="text-[11px] font-display font-bold mb-1 counter-up">92%</span>
                <div className="w-full rounded-t-lg h-[92%] lms-cx-25" />
                <span className="grid place-items-center rounded-lg size-6 mt-1.5 u-background-color-mix-in-srgb-color-success-500-14-transparen">
                  <i className="icon-cloud text-[12px]" />
                </span>
                <span className="text-[9px] mt-1 text-center leading-tight u-color-text-tertiary">Cloud</span>
              </div>
              <div className="flex flex-col items-center justify-end h-full flex-1">
                <span className="text-[11px] font-display font-bold mb-1 counter-up">87%</span>
                <div className="w-full rounded-t-lg h-[87%] lms-cx-26" />
                <span className="grid place-items-center rounded-lg size-6 mt-1.5 u-background-color-mix-in-srgb-color-primary-500-14-transparen-2">
                  <i className="icon-users text-[12px]" />
                </span>
                <span className="text-[9px] mt-1 text-center leading-tight u-color-text-tertiary">مدیریت ارشد</span>
              </div>
              <div className="flex flex-col items-center justify-end h-full flex-1">
                <span className="text-[11px] font-display font-bold mb-1 counter-up">74%</span>
                <div className="w-full rounded-t-lg h-[74%] lms-cx-27" />
                <span className="grid place-items-center rounded-lg size-6 mt-1.5 u-background-color-mix-in-srgb-color-warning-500-14-transparen">
                  <i className="icon-brain text-[12px]" />
                </span>
                <span className="text-[9px] mt-1 text-center leading-tight u-color-text-tertiary">Data &amp; AI</span>
              </div>
              <div className="flex flex-col items-center justify-end h-full flex-1">
                <span className="text-[11px] font-display font-bold mb-1 counter-up">61%</span>
                <div className="w-full rounded-t-lg h-[61%] lms-cx-28" />
                <span className="grid place-items-center rounded-lg size-6 mt-1.5 bg-[color-mix(in_srgb,_var(--color-danger-500)_14%,_transparent)] text-[var(--color-danger-600)]">
                  <i className="icon-shield-check text-[12px]" />
                </span>
                <span className="text-[9px] mt-1 text-center leading-tight u-color-text-tertiary">امنیت</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-4 pt-3 border-t u-border-color-border-subtle text-[10.5px] u-color-text-tertiary">
              <i className="icon-info text-[11px]" />
              Security track flagged for content refresh
            </div>
          </div>
        </div>
        {/* ============ Revenue Intelligence + Global Reach ============ */}
        <div className="grid grid-cols-12 gap-5">
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-8 p-5 lg:p-6">
            <div className="flex items-end justify-between gap-3 pb-2.5 mb-3.5 border-b u-border-color-border-subtle">
              <div>
                <h2 className="font-display font-bold text-[15px] mt-0.5">Revenue Intelligence</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Subscription, corporate, certification &amp; marketplace · last 6 months
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="badge-soft badge-success !rounded">ARR $18.4M</span>
                <span className="badge-soft badge-primary !rounded">MRR $1.54M</span>
              </div>
            </div>
            <div className="h-[290px]">
              <Chart type="line" height={290} options={revenueOptions(palette)} series={revenueSeries} />
            </div>
          </div>
          {/* Global Learning Footprint: region breakdown */}
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-4 p-5 lg:p-6 flex flex-col">
            <div className="flex items-end justify-between gap-3 pb-2.5 mb-3.5 border-b u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[15px]">Global Learning Footprint</h2>
              <span className="badge-soft badge-info !rounded">64 countries</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <div className="rounded-xl p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Active Learners</p>
                <p className="font-display font-extrabold text-[18px] mt-0.5 counter-up">132.9K</p>
              </div>
              <div className="rounded-xl p-2.5 u-background-surface-sunken">
                <p className="text-[9.5px] u-color-text-tertiary">Revenue Reach</p>
                <p className="font-display font-extrabold text-[18px] mt-0.5 counter-up">$4.82M</p>
              </div>
            </div>
            <p className="text-[10.5px] font-semibold mb-2 u-color-text-tertiary">Active learners by region</p>
            <ul className="space-y-2.5 flex-1">
              <li className="flex items-center gap-2.5 py-1">
                <span className="text-[13px] shrink-0">🇺🇸</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-medium">آمریکای شمالی</span>
                    <span className="font-semibold">41.2%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[41.2%] bg-[var(--color-primary-500)]" />
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5 py-1">
                <span className="text-[13px] shrink-0">🇪🇺</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-medium">EMEA</span>
                    <span className="font-semibold">28.6%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[28.6%] bg-[var(--color-info-500)]" />
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5 py-1">
                <span className="text-[13px] shrink-0">🇰🇵</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-medium">APAC</span>
                    <span className="font-semibold">22.4%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[22.4%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
                <span className="badge-soft badge-success !text-[9px] !rounded shrink-0">+28% QoQ</span>
              </li>
              <li className="flex items-center gap-2.5 py-1">
                <span className="text-[13px] shrink-0">🇧🇷</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-medium">LATAM</span>
                    <span className="font-semibold">7.8%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[7.8%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5 py-1">
                <span className="text-[13px] shrink-0">🇲🇪</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-medium">MEA</span>
                    <span className="font-semibold">4.5%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[4.5%] bg-[var(--color-accent-500)]" />
                  </div>
                </div>
              </li>
            </ul>
            <p className="text-[10.5px] mt-3.5 pt-3 u-color-text-tertiary_border-top-1px-solid-border-subtle">
              Completion rate <strong className="u-color-text-primary">78.6%</strong> across all regions this quarter.
            </p>
          </div>
        </div>
        {/* ============ Enterprise Training / Department Performance ============ */}
        <div className="grid grid-cols-12 gap-5">
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 p-5 lg:p-6">
            <div className="flex items-end justify-between gap-3 pb-2.5 mb-4 border-b u-border-color-border-subtle">
              <div>
                <h2 className="font-display font-bold text-[15px] mt-0.5">
                  Enterprise Training · Department Performance
                </h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Completion, compliance &amp; ROI across business units
                </p>
              </div>
              <span className="badge-soft badge-info !rounded">312 corporate clients</span>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table min-w-[720px] w-full">
                <thead>
                  <tr>
                    <th scope="col">واحد</th>
                    <th scope="col">فراگیران</th>
                    <th scope="col">Completion</th>
                    <th scope="col">Compliance</th>
                    <th scope="col">Training ROI</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold">فروش</td>
                    <td>4,120</td>
                    <td>
                      <span className="inline-flex items-end gap-0.5 align-middle mr-2">
                        <span className="w-1 rounded-sm u-height-4px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-6px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-8px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-10px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-12px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-14px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-16px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-18px_background-surface-sunken" />
                      </span>
                      88%
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">منطبق</span>
                    </td>
                    <td className="font-semibold u-color-color-success-600">4.2x</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">مهندسی</td>
                    <td>6,840</td>
                    <td>
                      <span className="inline-flex items-end gap-0.5 align-middle mr-2">
                        <span className="w-1 rounded-sm u-height-4px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-6px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-8px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-10px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-12px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-14px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-16px_background-surface-sunken" />
                        <span className="w-1 rounded-sm u-height-18px_background-surface-sunken" />
                      </span>
                      81%
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">منطبق</span>
                    </td>
                    <td className="font-semibold u-color-color-success-600">3.8x</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">HR</td>
                    <td>1,240</td>
                    <td>
                      <span className="inline-flex items-end gap-0.5 align-middle mr-2">
                        <span className="w-1 rounded-sm u-height-4px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-6px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-8px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-10px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-12px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-14px_background-color-success-500" />
                        <span className="w-1 rounded-sm u-height-16px_background-color-success-500" />
                        <span className="w-1 rounded-sm h-[18px] bg-[var(--color-success-500)]" />
                      </span>
                      94%
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">منطبق</span>
                    </td>
                    <td className="font-semibold u-color-color-success-600">2.6x</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">مالی</td>
                    <td>980</td>
                    <td>
                      <span className="inline-flex items-end gap-0.5 align-middle mr-2">
                        <span className="w-1 rounded-sm h-[4px] bg-[var(--color-warning-500)]" />
                        <span className="w-1 rounded-sm h-[6px] bg-[var(--color-warning-500)]" />
                        <span className="w-1 rounded-sm h-[8px] bg-[var(--color-warning-500)]" />
                        <span className="w-1 rounded-sm h-[10px] bg-[var(--color-warning-500)]" />
                        <span className="w-1 rounded-sm h-[12px] bg-[var(--color-warning-500)]" />
                        <span className="w-1 rounded-sm h-[14px] bg-[var(--surface-sunken)]" />
                        <span className="w-1 rounded-sm u-height-16px_background-surface-sunken" />
                        <span className="w-1 rounded-sm u-height-18px_background-surface-sunken" />
                      </span>
                      68%
                    </td>
                    <td>
                      <span className="badge-soft badge-warning !text-[10px]">At risk</span>
                    </td>
                    <td className="font-semibold u-color-color-warning-600">1.9x</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">IT</td>
                    <td>2,360</td>
                    <td>
                      <span className="inline-flex items-end gap-0.5 align-middle mr-2">
                        <span className="w-1 rounded-sm u-height-4px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-6px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-8px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-10px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-12px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-14px_background-color-primary-500" />
                        <span className="w-1 rounded-sm u-height-16px_background-surface-sunken" />
                        <span className="w-1 rounded-sm u-height-18px_background-surface-sunken" />
                      </span>
                      76%
                    </td>
                    <td>
                      <span className="badge-soft badge-success !text-[10px]">منطبق</span>
                    </td>
                    <td className="font-semibold u-color-color-success-600">3.1x</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* ============ At-Risk Learners / Popular Courses ============ */}
        <div className="grid grid-cols-12 gap-5">
          {/* At-Risk Learners: risk-score dial list */}
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-4 p-5 lg:p-6">
            <div className="flex items-end justify-between gap-3 pb-3 mb-3.5 border-b u-border-color-border-subtle">
              <div>
                <h2 className="font-display font-bold text-[14.5px]">At-Risk Learners</h2>
                <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">Sorted by predicted dropout probability</p>
              </div>
              <span className="badge-soft badge-danger !rounded">214 flagged</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 p-2.5 rounded-xl transition-colors hover:bg-[var(--surface-sunken)]">
                <div className="relative shrink-0 u-width-40px_height-40px">
                  <div className="absolute inset-0 rounded-full lms-cx-29" />
                  <div className="absolute rounded-full grid place-items-center font-display font-bold text-[10px] u-inset-3px_background-surface-raised">
                    KM
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">Kenji Mori</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">11 days inactive</p>
                </div>
                <span className="badge-soft badge-danger !text-[9.5px] !rounded shrink-0">86% risk</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl transition-colors hover:bg-[var(--surface-sunken)]">
                <div className="relative shrink-0 u-width-40px_height-40px">
                  <div className="absolute inset-0 rounded-full lms-cx-30" />
                  <div className="absolute rounded-full grid place-items-center font-display font-bold text-[10px] u-inset-3px_background-surface-raised">
                    SB
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">Sara Bianchi</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">failed assessment twice</p>
                </div>
                <span className="badge-soft badge-danger !text-[9.5px] !rounded shrink-0">79% risk</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl transition-colors hover:bg-[var(--surface-sunken)]">
                <div className="relative shrink-0 u-width-40px_height-40px">
                  <div className="absolute inset-0 rounded-full lms-cx-31" />
                  <div className="absolute rounded-full grid place-items-center font-display font-bold text-[10px] u-inset-3px_background-surface-raised">
                    DP
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">Diego Paredes</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">stalled Module 3</p>
                </div>
                <span className="badge-soft badge-warning !text-[9.5px] !rounded shrink-0">58% risk</span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl transition-colors hover:bg-[var(--surface-sunken)]">
                <div className="relative shrink-0 u-width-40px_height-40px">
                  <div className="absolute inset-0 rounded-full lms-cx-32" />
                  <div className="absolute rounded-full grid place-items-center font-display font-bold text-[10px] u-inset-3px_background-surface-raised">
                    EL
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">Emma Lindqvist</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">pace 40% below cohort</p>
                </div>
                <span className="badge-soft badge-warning !text-[9.5px] !rounded shrink-0">51% risk</span>
              </li>
            </ul>
            <button type="button" className="btn btn-outline !rounded-md w-full !text-[11.5px] mt-3.5">
              View All Flagged Learners
            </button>
          </div>
          {/* Popular Courses */}
          <div className="surface-card is-interactive animate-rise-in !rounded-2xl col-span-12 lg:col-span-8 p-5 lg:p-6">
            <div className="flex items-end justify-between gap-3 pb-2.5 mb-3.5 border-b u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[15px]">Popular Courses</h2>
              <span className="badge-soft badge-info !rounded">by active enrollment</span>
            </div>
            <table className="data-table w-full">
              <thead>
                <tr>
                  <th scope="col">دوره</th>
                  <th scope="col">پیگیری</th>
                  <th scope="col">ثبت‌نام‌شده</th>
                  <th scope="col">روند</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  className="cursor-pointer"
                  tabIndex={0}
                  aria-label="View course Advanced React Patterns"
                  onClick={() => setCourseOpen(true)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setCourseOpen(true);
                    }
                  }}
                >
                  <td className="font-semibold">
                    <i className="icon-code-2 text-[13px] mr-1.5 u-color-color-primary-600" />
                    Advanced React Patterns
                  </td>
                  <td className="u-color-text-tertiary">Frontend Development</td>
                  <td>2,412</td>
                  <td>
                    <span className="badge-soft badge-primary !text-[10px] !rounded">+18%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">
                    <i className="icon-brain text-[13px] mr-1.5 u-color-color-accent-600" />
                    Enterprise AI Strategy
                  </td>
                  <td className="u-color-text-tertiary">AI &amp; Data</td>
                  <td>1,986</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px] !rounded">+64%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">
                    <i className="icon-cloud text-[13px] mr-1.5 u-color-color-info-600" />
                    Cloud Architecture with AWS
                  </td>
                  <td className="u-color-text-tertiary">Cloud/DevOps</td>
                  <td>1,704</td>
                  <td>
                    <span className="badge-soft badge-info !text-[10px] !rounded">+3%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">
                    <i className="icon-users text-[13px] mr-1.5 u-color-color-warning-600" />
                    Leading Distributed Teams
                  </td>
                  <td className="u-color-text-tertiary">مدیریت ارشد</td>
                  <td>1,318</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px] !rounded">+9%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">
                    <i className="icon-bar-chart-3 text-[13px] mr-1.5 u-color-color-accent-600" />
                    Data Storytelling
                  </td>
                  <td className="u-color-text-tertiary">AI &amp; Data</td>
                  <td>1,120</td>
                  <td>
                    <span className="badge-soft badge-primary !text-[10px] !rounded">+11%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">
                    <i className="icon-route text-[13px] mr-1.5 u-color-color-primary-600" />
                    Agile Fundamentals
                  </td>
                  <td className="u-color-text-tertiary">مدیریت پروژه</td>
                  <td>940</td>
                  <td>
                    <span className="badge-soft badge-info !text-[10px] !rounded">+6%</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">
                    <i className="icon-shield-check text-[13px] mr-1.5 u-color-color-danger-600" />
                    Cybersecurity Basics
                  </td>
                  <td className="u-color-text-tertiary">IT &amp; Security</td>
                  <td>812</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px] !rounded">+14%</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <LmsAnalyticsModal
        copilotOpen={copilotOpen}
        onCopilotClose={() => setCopilotOpen(false)}
        courseOpen={courseOpen}
        onCourseClose={() => setCourseOpen(false)}
      />
    </>
  );
};

export default LmsAnalytics;
