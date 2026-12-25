import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { all_routes } from "../../routes/all_routes";
import HrmDashboardModal, { type Employee } from "./modal/hrmDashboardModal";

// Performance Reviews rows, in table order.
const employees: Employee[] = [
  {
    id: "EMP-04821",
    name: "Aiden Kessler",
    avatar: "assets/img/avatar/avatar-03.jpg",
    role: "Senior Backend Engineer",
    department: "Engineering",
    presence: "In office now",
    presenceClass: "badge-success",
    manager: "Reena Shah",
    joined: "Mar 14, 2020",
    location: "Austin, TX (Hybrid)",
    performance: "98.4",
  },
  {
    id: "EMP-05190",
    name: "Ines Yilmaz",
    avatar: "assets/img/avatar/avatar-20.jpg",
    role: "Marketing Associate",
    department: "Marketing",
    presence: "Remote today",
    presenceClass: "badge-info",
    manager: "Lena Torres",
    joined: "Jul 9, 2026",
    location: "Berlin, DE (Remote)",
    performance: "86.0",
  },
  {
    id: "EMP-05177",
    name: "Ravi Menon",
    avatar: "assets/img/avatar/avatar-13.jpg",
    role: "Ops Coordinator",
    department: "Operations",
    presence: "In office now",
    presenceClass: "badge-success",
    manager: "Chidi Okafor",
    joined: "Jun 30, 2026",
    location: "Chicago, IL (On-site)",
    performance: "88.2",
  },
  {
    id: "EMP-05142",
    name: "Kara Lindgren",
    avatar: "assets/img/avatar/avatar-16.jpg",
    role: "Sales Development Rep",
    department: "Sales",
    presence: "On leave",
    presenceClass: "badge-warning",
    manager: "Marcus Jenner",
    joined: "Jun 22, 2026",
    location: "Denver, CO (Hybrid)",
    performance: "91.5",
  },
  {
    id: "EMP-03986",
    name: "Elena Petrova",
    avatar: "assets/img/avatar/avatar-09.jpg",
    role: "Content Strategist",
    department: "Marketing",
    presence: "Remote today",
    presenceClass: "badge-info",
    manager: "Sofia Fernandez",
    joined: "Nov 2, 2021",
    location: "Toronto, CA (Remote)",
    performance: "95.1",
  },
];

const HrmDashboard = () => {
  const [newHiresTab, setNewHiresTab] = useState<"onboarding" | "confirmed">("onboarding");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [postJobOpen, setPostJobOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="مدیریت منابع انسانی" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Header: People Operations ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide u-color-color-primary-600">
              People Operations
            </p>
            <h1 className="font-display font-bold text-[21px] mt-0.5">People Operations Overview</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">248 people across 7 departments</p>
          </div>
        </div>
        {/* ============ Welcome Card ============ */}
        <div className="rounded-2xl p-[1.5px] animate-rise-in u-background-linear-gradient-120deg-color-primary-500-color-ac">
          <div className="rounded-2xl p-5 lg:p-6 flex flex-wrap items-center gap-5 u-background-surface-raised">
            <div className="flex items-center gap-4 flex-1 min-w-[240px]">
              <span className="rounded-2xl p-[2px] shrink-0 u-background-linear-gradient-135deg-color-primary-500-color-ac-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-06.jpg"
                  alt="Priya"
                  className="size-14 rounded-2xl object-cover block"
                />
              </span>
              <div className="min-w-0">
                <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                  Wednesday, July 23 · here's what needs your attention today
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 rounded-xl px-3 py-2 u-background-surface-sunken">
                <i className="icon-calendar-plus text-[14px] u-color-color-warning-500" />
                <span className="text-[12px] font-medium">
                  5 leave requests <span className="u-color-text-tertiary">pending</span>
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-xl px-3 py-2 u-background-surface-sunken">
                <i className="icon-clipboard-check text-[14px] u-color-color-info-500" />
                <span className="text-[12px] font-medium">
                  6 reviews <span className="u-color-text-tertiary">due this week</span>
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-xl px-3 py-2 u-background-surface-sunken">
                <i className="icon-briefcase text-[14px] u-color-color-success-500" />
                <span className="text-[12px] font-medium">
                  12 roles <span className="u-color-text-tertiary">open</span>
                </span>
              </div>
              <Link to={all_routes.tasks} className="btn btn-primary !text-[12.5px]">
                <i className="icon-list-checks text-[13px]" />
                View my tasks
              </Link>
            </div>
          </div>
        </div>
        {/* ============ Department Overview ============ */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-[15px]">Department Overview</h2>
            <Link to="#" className="text-[11.5px] font-semibold u-color-color-primary-600">
              Manage departments
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            <div className="surface-card is-interactive p-3.5 text-center animate-rise-in">
              <span className="grid place-items-center size-9 rounded-full mx-auto mb-2 badge-solid-primary">
                <i className="icon-code text-[15px]" />
              </span>
              <p className="font-display font-bold text-[16px] counter-up">64</p>
              <p className="text-[10.5px] u-color-text-tertiary">مهندسی</p>
            </div>
            <div className="surface-card is-interactive p-3.5 text-center animate-rise-in">
              <span className="grid place-items-center size-9 rounded-full mx-auto mb-2 badge-solid-accent">
                <i className="icon-megaphone text-[15px]" />
              </span>
              <p className="font-display font-bold text-[16px] counter-up">28</p>
              <p className="text-[10.5px] u-color-text-tertiary">بازاریابی</p>
            </div>
            <div className="surface-card is-interactive p-3.5 text-center animate-rise-in">
              <span className="grid place-items-center size-9 rounded-full mx-auto mb-2 badge-solid-info">
                <i className="icon-headset text-[15px]" />
              </span>
              <p className="font-display font-bold text-[16px] counter-up">41</p>
              <p className="text-[10.5px] u-color-text-tertiary">فروش</p>
            </div>
            <div className="surface-card is-interactive p-3.5 text-center animate-rise-in">
              <span className="grid place-items-center size-9 rounded-full mx-auto mb-2 badge-solid-success">
                <i className="icon-users text-[15px]" />
              </span>
              <p className="font-display font-bold text-[16px] counter-up">12</p>
              <p className="text-[10.5px] u-color-text-tertiary">People &amp; HR</p>
            </div>
            <div className="surface-card is-interactive p-3.5 text-center animate-rise-in">
              <span className="grid place-items-center size-9 rounded-full mx-auto mb-2 badge-solid-warning">
                <i className="icon-calculator text-[15px]" />
              </span>
              <p className="font-display font-bold text-[16px] counter-up">9</p>
              <p className="text-[10.5px] u-color-text-tertiary">مالی</p>
            </div>
            <div className="surface-card is-interactive p-3.5 text-center animate-rise-in">
              <span className="grid place-items-center size-9 rounded-full mx-auto mb-2 badge-solid-danger">
                <i className="icon-life-buoy text-[15px]" />
              </span>
              <p className="font-display font-bold text-[16px] counter-up">34</p>
              <p className="text-[10.5px] u-color-text-tertiary">پشتیبانی</p>
            </div>
            <div className="surface-card is-interactive p-3.5 text-center animate-rise-in">
              <span className="grid place-items-center size-9 rounded-full mx-auto mb-2 badge-solid-neutral">
                <i className="icon-briefcase text-[15px]" />
              </span>
              <p className="font-display font-bold text-[16px] counter-up">60</p>
              <p className="text-[10.5px] u-color-text-tertiary">عملیات</p>
            </div>
          </div>
        </div>
        {/* ============ New Hires + Team Directory + HR Tasks ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* New Hires */}
          <div className="surface-card is-interactive p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[14.5px]">New Hires</h2>
              <Link to={all_routes.employeesList} className="text-[11.5px] font-semibold u-color-color-primary-600">
                مشاهده همه
              </Link>
            </div>
            <div className="flex items-center gap-1.5 p-1 rounded-xl mb-3.5 u-background-surface-sunken">
              <button
                type="button"
                className={`new-hires-tab flex-1 rounded-lg py-1.5 text-[11.5px] font-semibold ${newHiresTab === "onboarding" ? "bg-[var(--surface-raised)] text-[var(--text-primary)] shadow-[var(--shadow-xs,_0_1px_2px_rgb(0_0_0_/_0.06))]" : "u-color-text-tertiary"}`}
                aria-pressed={newHiresTab === "onboarding"}
                onClick={() => setNewHiresTab("onboarding")}
              >
                Onboarding
              </button>
              <button
                type="button"
                className={`new-hires-tab flex-1 rounded-lg py-1.5 text-[11.5px] font-semibold ${newHiresTab === "confirmed" ? "bg-[var(--surface-raised)] text-[var(--text-primary)] shadow-[var(--shadow-xs,_0_1px_2px_rgb(0_0_0_/_0.06))]" : "u-color-text-tertiary"}`}
                aria-pressed={newHiresTab === "confirmed"}
                onClick={() => setNewHiresTab("confirmed")}
              >
                تأییدشده
              </button>
            </div>
            <ul className={`space-y-3${newHiresTab === "onboarding" ? "" : " hidden"}`}>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-04.jpg"
                  alt="Noah Fischer"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Noah Fischer</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">Backend Engineer · Jul 14</p>
                </div>
                <span className="badge-soft badge-info shrink-0">Buddy assigned</span>
              </li>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-20.jpg"
                  alt="Ines Yilmaz"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Ines Yilmaz</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">Marketing Associate · Jul 9</p>
                </div>
                <span className="badge-soft badge-success shrink-0">IT provisioned</span>
              </li>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-13.jpg"
                  alt="Ravi Menon"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Ravi Menon</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">Ops Coordinator · Jun 30</p>
                </div>
                <span className="badge-soft badge-warning shrink-0">Docs pending</span>
              </li>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-16.jpg"
                  alt="Kara Lindgren"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Kara Lindgren</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">Sales Development Rep · Jun 22</p>
                </div>
                <span className="badge-soft badge-success shrink-0">تکمیل‌شده</span>
              </li>
            </ul>
            <ul className={`space-y-3${newHiresTab === "confirmed" ? "" : " hidden"}`}>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-08.jpg"
                  alt="Priya Sharma"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Priya Sharma</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">Frontend Engineer · Jun 2</p>
                </div>
                <span className="badge-soft badge-success shrink-0">تأییدشده</span>
              </li>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-11.jpg"
                  alt="Marcus Webb"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Marcus Webb</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">Product Designer · May 19</p>
                </div>
                <span className="badge-soft badge-success shrink-0">تأییدشده</span>
              </li>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-06.jpg"
                  alt="Yuki Tanaka"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Yuki Tanaka</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">Data Analyst · May 5</p>
                </div>
                <span className="badge-soft badge-success shrink-0">تأییدشده</span>
              </li>
            </ul>
          </div>
          {/* Team Directory */}
          <div className="surface-card is-interactive p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[14.5px]">Team Directory</h2>
              <Link to={all_routes.employeesGrid} className="text-[11.5px] font-semibold u-color-color-primary-600">
                مشاهده همه
              </Link>
            </div>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-08.jpg"
                  alt="Reena Shah"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Reena Shah</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">VP Engineering</p>
                </div>
                <span className="badge-soft badge-primary shrink-0">مدیریت ارشد</span>
              </li>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-14.jpg"
                  alt="Marcus Jenner"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Marcus Jenner</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">VP Sales</p>
                </div>
                <span className="badge-soft badge-info shrink-0">مدیریت ارشد</span>
              </li>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  alt="Aiden Kessler"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Aiden Kessler</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">Senior Backend Engineer</p>
                </div>
                <span className="badge-soft badge-neutral shrink-0">IC</span>
              </li>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-22.jpg"
                  alt="Lena Torres"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Lena Torres</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">Head of People</p>
                </div>
                <span className="badge-soft badge-success shrink-0">مدیریت ارشد</span>
              </li>
              <li className="flex items-center gap-2.5 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-27.jpg"
                  alt="Deepak Kapoor"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[12.5px] truncate">Deepak Kapoor</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">CFO</p>
                </div>
                <span className="badge-soft badge-warning shrink-0">مدیریت ارشد</span>
              </li>
            </ul>
          </div>
          {/* HR Tasks */}
          <div className="surface-card is-interactive p-5 animate-rise-in">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[14.5px]">HR Tasks</h2>
              <div className="flex items-center gap-2">
                <span className="badge-soft badge-neutral">امروز</span>
                <button
                  type="button"
                  className="grid place-items-center size-7 rounded-lg u-background-color-success-500_color-fff"
                  title="Add task"
                  aria-label="افزودن"
                >
                  <i className="icon-plus text-[13px]" />
                </button>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 rounded-lg px-2.5 py-2 u-background-color-mix-in-oklab-color-info-500-8-surface-sunke">
                <i className="icon-grip-vertical text-[12px] shrink-0 u-color-text-tertiary" />
                <span className="text-[12px] font-medium flex-1 truncate">Review Priya Chandran's leave request</span>
              </li>
              <li className="flex items-center gap-2 rounded-lg px-2.5 py-2 u-background-color-mix-in-oklab-color-warning-500-8-surface-su">
                <i className="icon-grip-vertical text-[12px] shrink-0 u-color-text-tertiary" />
                <span className="text-[12px] font-medium flex-1 truncate">Approve bonus payouts for July run</span>
              </li>
              <li className="flex items-center gap-2 rounded-lg px-2.5 py-2 u-background-color-mix-in-oklab-color-danger-500-8-surface-sun">
                <i className="icon-grip-vertical text-[12px] shrink-0 u-color-text-tertiary" />
                <span className="text-[12px] font-medium flex-1 truncate">
                  Follow up on Kara Lindgren's overdue review
                </span>
              </li>
              <li className="flex items-center gap-2 rounded-lg px-2.5 py-2 u-background-color-mix-in-oklab-color-info-500-8-surface-sunke">
                <i className="icon-grip-vertical text-[12px] shrink-0 u-color-text-tertiary" />
                <span className="text-[12px] font-medium flex-1 truncate">
                  Schedule interviews for QA Automation Lead
                </span>
              </li>
              <li className="flex items-center gap-2 rounded-lg px-2.5 py-2 u-background-color-mix-in-oklab-color-success-500-8-surface-su">
                <i className="icon-grip-vertical text-[12px] shrink-0 u-color-text-tertiary" />
                <span className="text-[12px] font-medium flex-1 truncate">
                  Send new-hire welcome kit to Noah Fischer
                </span>
              </li>
              <li className="flex items-center gap-2 rounded-lg px-2.5 py-2 u-background-color-mix-in-oklab-color-warning-500-8-surface-su">
                <i className="icon-grip-vertical text-[12px] shrink-0 u-color-text-tertiary" />
                <span className="text-[12px] font-medium flex-1 truncate">Confirm All-Hands Town Hall logistics</span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Bento Row: Hiring Progress + Leave Planner ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Hiring Progress</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Open roles · candidates by stage</p>
              </div>
              <span className="badge-soft badge-info">12 open roles</span>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1.5">
                  <span className="font-semibold">Senior Backend Engineer</span>
                  <span className="u-color-text-tertiary">Offer stage · 3 candidates</span>
                </div>
                <div className="flex gap-1 h-2.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="u-width-100_background-color-neutral-400" />
                  <div className="w-[65%] bg-[var(--color-info-500)]" />
                  <div className="u-width-32_background-color-warning-500" />
                  <div className="w-[12%] bg-[var(--color-success-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1.5">
                  <span className="font-semibold">Product Designer</span>
                  <span className="u-color-text-tertiary">Interview stage · 8 candidates</span>
                </div>
                <div className="flex gap-1 h-2.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="u-width-100_background-color-neutral-400" />
                  <div className="w-[58%] bg-[var(--color-info-500)]" />
                  <div className="u-width-22_background-color-warning-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1.5">
                  <span className="font-semibold">شریک تجاری منابع انسانی</span>
                  <span className="u-color-text-tertiary">Screening · 21 candidates</span>
                </div>
                <div className="flex gap-1 h-2.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="u-width-100_background-color-neutral-400" />
                  <div className="w-[34%] bg-[var(--color-info-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1.5">
                  <span className="font-semibold">QA Automation Lead</span>
                  <span className="u-color-text-tertiary">Sourcing · 6 candidates</span>
                </div>
                <div className="flex gap-1 h-2.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="u-width-100_background-color-neutral-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1.5">
                  <span className="font-semibold">Payroll Analyst</span>
                  <span className="u-color-text-tertiary">Interview stage · 5 candidates</span>
                </div>
                <div className="flex gap-1 h-2.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="u-width-100_background-color-neutral-400" />
                  <div className="u-width-45_background-color-info-500" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-4 text-[10.5px] u-color-text-tertiary">
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full u-background-color-neutral-400" />
                Sourced
              </span>
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full u-background-color-info-500" />
                Interview
              </span>
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full u-background-color-warning-500" />
                Offer
              </span>
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full u-background-color-success-500" />
                Hired
              </span>
            </div>
          </div>
          {/* Leave Planner */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[15px]">Leave Planner</h2>
              <Link to={all_routes.calendar} className="text-[11.5px] font-semibold u-color-color-primary-600">
                Full calendar
              </Link>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-24.jpg"
                  alt="Sara Nolan"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Sara Nolan</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Jul 22 – Jul 24 · Vacation</span>
                </span>
                <span className="badge-soft badge-success">تأییدشده</span>
              </li>
              <li className="flex items-center gap-3 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-07.jpg"
                  alt="Tom Whitfield"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Tom Whitfield</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Jul 23 · Sick leave</span>
                </span>
                <span className="badge-soft badge-success">تأییدشده</span>
              </li>
              <li className="flex items-center gap-3 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-17.jpg"
                  alt="Priya Chandran"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Priya Chandran</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Jul 27 – Aug 2 · Parental leave</span>
                </span>
                <span className="badge-soft badge-warning">در انتظار</span>
              </li>
              <li className="flex items-center gap-3 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-09.jpg"
                  alt="Ella Osei"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Ella Osei</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Aug 4 · WFH</span>
                </span>
                <span className="badge-soft badge-success">تأییدشده</span>
              </li>
            </ul>
            <div className="ai-callout rounded-xl p-3 mt-4">
              <p className="text-[12px] leading-snug font-medium">
                Engineering has <strong>4 overlapping leave requests</strong> in the last week of July — consider
                spacing approvals to keep on-call coverage.
              </p>
            </div>
          </div>
        </div>
        {/* ============ Performance Matrix (9-box) + Skills Matrix ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Performance Matrix</h2>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">9-box grid · potential vs performance</p>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="rounded-lg p-2.5 text-center bg-[color-mix(in_oklab,var(--color-warning-500)_14%,var(--surface-sunken))]">
                <p className="text-[10px] font-semibold u-color-text-tertiary">ریسک</p>
                <p className="font-display font-bold text-[15px] mt-0.5">6</p>
              </div>
              <div className="rounded-lg p-2.5 text-center bg-[color-mix(in_oklab,var(--color-info-500)_14%,var(--surface-sunken))]">
                <p className="text-[10px] font-semibold u-color-text-tertiary">Inconsistent</p>
                <p className="font-display font-bold text-[15px] mt-0.5">14</p>
              </div>
              <div className="rounded-lg p-2.5 text-center bg-[color-mix(in_oklab,var(--color-success-500)_22%,var(--surface-sunken))]">
                <p className="text-[10px] font-semibold u-color-text-tertiary">Future Star</p>
                <p className="font-display font-bold text-[15px] mt-0.5">18</p>
              </div>
              <div className="rounded-lg p-2.5 text-center u-background-color-mix-in-oklab-color-warning-500-10-surface-s">
                <p className="text-[10px] font-semibold u-color-text-tertiary">Underperformer</p>
                <p className="font-display font-bold text-[15px] mt-0.5">4</p>
              </div>
              <div className="rounded-lg p-2.5 text-center bg-[color-mix(in_oklab,var(--color-neutral-400)_18%,var(--surface-sunken))]">
                <p className="text-[10px] font-semibold u-color-text-tertiary">Core Player</p>
                <p className="font-display font-bold text-[15px] mt-0.5">62</p>
              </div>
              <div className="rounded-lg p-2.5 text-center bg-[color-mix(in_oklab,var(--color-success-500)_28%,var(--surface-sunken))]">
                <p className="text-[10px] font-semibold u-color-text-tertiary">High Performer</p>
                <p className="font-display font-bold text-[15px] mt-0.5">27</p>
              </div>
              <div className="rounded-lg p-2.5 text-center bg-[color-mix(in_oklab,var(--color-danger-500)_12%,var(--surface-sunken))]">
                <p className="text-[10px] font-semibold u-color-text-tertiary">Poor Fit</p>
                <p className="font-display font-bold text-[15px] mt-0.5">2</p>
              </div>
              <div className="rounded-lg p-2.5 text-center bg-[color-mix(in_oklab,var(--color-success-500)_20%,var(--surface-sunken))]">
                <p className="text-[10px] font-semibold u-color-text-tertiary">Trusted Pro</p>
                <p className="font-display font-bold text-[15px] mt-0.5">33</p>
              </div>
              <div className="rounded-lg p-2.5 text-center bg-[color-mix(in_oklab,var(--color-accent-500)_30%,var(--surface-sunken))]">
                <p className="text-[10px] font-semibold u-color-text-tertiary">Top Talent</p>
                <p className="font-display font-bold text-[15px] mt-0.5">11</p>
              </div>
            </div>
            <p className="text-[10.5px] mt-3 u-color-text-tertiary">
              Rows: performance (low → high, bottom to top) · Columns: potential (low → high, left to right)
            </p>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Skills Matrix</h2>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">Organization-wide skill coverage</p>
            <div className="grid grid-cols-2 gap-x-5 gap-y-3">
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold">React</span>
                  <span className="u-color-text-tertiary">58</span>
                </div>
                <div className="h-1.5 rounded-full u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-100_background-color-primary-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold">Node.js</span>
                  <span className="u-color-text-tertiary">47</span>
                </div>
                <div className="h-1.5 rounded-full u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-81_background-color-info-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold">SQL</span>
                  <span className="u-color-text-tertiary">44</span>
                </div>
                <div className="h-1.5 rounded-full u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-76_background-color-warning-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold">Figma</span>
                  <span className="u-color-text-tertiary">33</span>
                </div>
                <div className="h-1.5 rounded-full u-background-surface-sunken">
                  <div className="h-full rounded-full w-[57%] bg-[var(--color-accent-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold">Python</span>
                  <span className="u-color-text-tertiary">39</span>
                </div>
                <div className="h-1.5 rounded-full u-background-surface-sunken">
                  <div className="h-full rounded-full w-[67%] bg-[var(--color-primary-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold">مدیریت ارشد</span>
                  <span className="u-color-text-tertiary">28</span>
                </div>
                <div className="h-1.5 rounded-full u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-48_background-color-success-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold">Kubernetes</span>
                  <span className="u-color-text-tertiary">21</span>
                </div>
                <div className="h-1.5 rounded-full u-background-surface-sunken">
                  <div className="h-full rounded-full w-[36%] bg-[var(--color-success-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold">GraphQL</span>
                  <span className="u-color-text-tertiary">19</span>
                </div>
                <div className="h-1.5 rounded-full u-background-surface-sunken">
                  <div className="h-full rounded-full w-[33%] bg-[var(--color-info-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold">Salesforce</span>
                  <span className="u-color-text-tertiary">16</span>
                </div>
                <div className="h-1.5 rounded-full u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-28_background-color-neutral-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold">Terraform</span>
                  <span className="u-color-text-tertiary">13</span>
                </div>
                <div className="h-1.5 rounded-full u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-22_background-color-danger-500" />
                </div>
              </div>
            </div>
            <p className="text-[10.5px] mt-4 u-color-text-tertiary">
              Bar length reflects number of employees with proficiency tagged
            </p>
          </div>
        </div>
        {/* ============ Top Performers + Training Progress ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">Top Performers</h2>
            <ul className="space-y-1">
              <li className="flex items-center gap-3 py-2 rounded-lg px-2 -mx-2 u-background-color-mix-in-oklab-color-warning-500-8-transparen">
                <span className="font-display font-bold text-[13px] w-5 text-center shrink-0 u-color-color-warning-500">
                  01
                </span>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  alt="Aiden Kessler"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Aiden Kessler</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">مهندسی</span>
                </span>
                <span className="font-display font-bold text-[13px]">98.4</span>
              </li>
              <li className="flex items-center gap-3 py-2 px-2 -mx-2">
                <span className="font-display font-bold text-[13px] w-5 text-center shrink-0 u-color-text-tertiary">
                  02
                </span>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-08.jpg"
                  alt="Reena Shah"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Reena Shah</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">مهندسی</span>
                </span>
                <span className="font-display font-bold text-[13px]">96.1</span>
              </li>
              <li className="flex items-center gap-3 py-2 px-2 -mx-2">
                <span className="font-display font-bold text-[13px] w-5 text-center shrink-0 u-color-text-tertiary">
                  03
                </span>
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-14.jpg"
                  alt="Marcus Jenner"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Marcus Jenner</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">فروش</span>
                </span>
                <span className="font-display font-bold text-[13px]">94.7</span>
              </li>
            </ul>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Training Progress</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Mandatory &amp; elective course completion</p>
              </div>
              <span className="badge-soft badge-info">4 active courses</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl p-3.5 text-center u-background-surface-sunken">
                <div className="relative mx-auto u-width-64px_height-64px">
                  <div className="absolute inset-0 rounded-full hrm-conic-success-93" />
                  <div className="absolute rounded-full grid place-items-center u-inset-6px_background-surface-sunken">
                    <span className="font-display font-bold text-[13px] counter-up">93%</span>
                  </div>
                </div>
                <p className="text-[10.5px] font-semibold mt-2.5 leading-tight">Workplace Safety &amp; Compliance</p>
                <p className="text-[9.5px] mt-1 u-color-text-tertiary">231 / 248</p>
              </div>
              <div className="rounded-xl p-3.5 text-center u-background-surface-sunken">
                <div className="relative mx-auto u-width-64px_height-64px">
                  <div className="absolute inset-0 rounded-full hrm-conic-info-80" />
                  <div className="absolute rounded-full grid place-items-center u-inset-6px_background-surface-sunken">
                    <span className="font-display font-bold text-[13px] counter-up">80%</span>
                  </div>
                </div>
                <p className="text-[10.5px] font-semibold mt-2.5 leading-tight">Data Privacy &amp; Security</p>
                <p className="text-[9.5px] mt-1 u-color-text-tertiary">198 / 248</p>
              </div>
              <div className="rounded-xl p-3.5 text-center u-background-surface-sunken">
                <div className="relative mx-auto u-width-64px_height-64px">
                  <div className="absolute inset-0 rounded-full hrm-conic-accent-71" />
                  <div className="absolute rounded-full grid place-items-center u-inset-6px_background-surface-sunken">
                    <span className="font-display font-bold text-[13px] counter-up">71%</span>
                  </div>
                </div>
                <p className="text-[10.5px] font-semibold mt-2.5 leading-tight">Leadership Fundamentals</p>
                <p className="text-[9.5px] mt-1 u-color-text-tertiary">64 / 90</p>
              </div>
              <div className="rounded-xl p-3.5 text-center u-background-surface-sunken">
                <div className="relative mx-auto u-width-64px_height-64px">
                  <div className="absolute inset-0 rounded-full hrm-conic-warning-34" />
                  <div className="absolute rounded-full grid place-items-center u-inset-6px_background-surface-sunken">
                    <span className="font-display font-bold text-[13px] counter-up">34%</span>
                  </div>
                </div>
                <p className="text-[10.5px] font-semibold mt-2.5 leading-tight">Advanced Cloud Architecture</p>
                <p className="text-[9.5px] mt-1 u-color-text-tertiary">22 / 64</p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Birthdays + Work Anniversaries + Recent Joinees ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in glass-panel">
            <div className="flex items-center gap-2 mb-4">
              <span className="grid place-items-center size-9 rounded-full bg-[color-mix(in_oklab,var(--color-accent-500)_15%,transparent)] text-[var(--color-accent-600,var(--color-accent-500))]">
                <i className="icon-cake text-[16px]" />
              </span>
              <h2 className="font-display font-bold text-[14px]">Upcoming Birthdays</h2>
            </div>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-19.jpg"
                  alt="Jonas Nilsson"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Jonas Nilsson</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">بازاریابی</span>
                </span>
                <span className="text-[11px] font-semibold u-color-text-secondary">Jul 23</span>
              </li>
              <li className="flex items-center gap-3 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-11.jpg"
                  alt="Hana Watanabe"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Hana Watanabe</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">مهندسی</span>
                </span>
                <span className="text-[11px] font-semibold u-color-text-secondary">Jul 25</span>
              </li>
              <li className="flex items-center gap-3 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-29.jpg"
                  alt="Chidi Okafor"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Chidi Okafor</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">عملیات</span>
                </span>
                <span className="text-[11px] font-semibold u-color-text-secondary">Jul 29</span>
              </li>
            </ul>
          </div>
          <div className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-5 lg:p-6 animate-rise-in glass-panel">
            <div className="flex items-center gap-2 mb-4">
              <span className="grid place-items-center size-9 rounded-full bg-[color-mix(in_oklab,var(--color-warning-500)_15%,transparent)] text-[var(--color-warning-600,var(--color-warning-500))]">
                <i className="icon-award text-[16px]" />
              </span>
              <h2 className="font-display font-bold text-[14px]">Work Anniversaries</h2>
            </div>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-22.jpg"
                  alt="Lena Torres"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Lena Torres</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">5 years · People &amp; HR</span>
                </span>
                <span className="text-[11px] font-semibold u-color-text-secondary">Jul 24</span>
              </li>
              <li className="flex items-center gap-3 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  alt="Ben Priestly"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Ben Priestly</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">2 years · Sales</span>
                </span>
                <span className="text-[11px] font-semibold u-color-text-secondary">Jul 30</span>
              </li>
              <li className="flex items-center gap-3 py-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-24.jpg"
                  alt="Sara Nolan"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-semibold truncate">Sara Nolan</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">8 years · Finance</span>
                </span>
                <span className="text-[11px] font-semibold u-color-text-secondary">Aug 3</span>
              </li>
            </ul>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center gap-2 mb-4">
              <span className="grid place-items-center size-9 rounded-full bg-[color-mix(in_oklab,var(--color-info-500)_15%,transparent)] text-[var(--color-info-600,var(--color-info-500))]">
                <i className="icon-user-plus text-[16px]" />
              </span>
              <h2 className="font-display font-bold text-[14px]">Recent Joinees</h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <div className="flex items-center gap-2 rounded-full pe-3 ps-1 py-1 u-background-surface-sunken">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-04.jpg"
                  alt="Noah Fischer"
                  className="size-7 rounded-full object-cover"
                />
                <span className="text-[11px] font-medium">Noah Fischer</span>
              </div>
              <div className="flex items-center gap-2 rounded-full pe-3 ps-1 py-1 u-background-surface-sunken">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-20.jpg"
                  alt="Ines Yilmaz"
                  className="size-7 rounded-full object-cover"
                />
                <span className="text-[11px] font-medium">Ines Yilmaz</span>
              </div>
              <div className="flex items-center gap-2 rounded-full pe-3 ps-1 py-1 u-background-surface-sunken">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-13.jpg"
                  alt="Ravi Menon"
                  className="size-7 rounded-full object-cover"
                />
                <span className="text-[11px] font-medium">Ravi Menon</span>
              </div>
              <div className="flex items-center gap-2 rounded-full pe-3 ps-1 py-1 u-background-surface-sunken">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-16.jpg"
                  alt="Kara Lindgren"
                  className="size-7 rounded-full object-cover"
                />
                <span className="text-[11px] font-medium">Kara Lindgren</span>
              </div>
            </div>
            <p className="text-[10.5px] mt-4 u-color-text-tertiary">14 employees onboarded in the last 30 days</p>
            <div className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-dashed-border-subtle">
              <span className="text-[11px] u-color-text-tertiary">Onboarding checklist avg. completion</span>
              <span className="font-semibold text-[12px]">87%</span>
            </div>
          </div>
        </div>
        {/* ============ Shift Overview + Employee Requests ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Shift Overview</h2>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">Coverage across a 24-hour window</p>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-semibold flex items-center gap-1.5">
                    <i className="icon-sunrise text-[12px] u-color-color-warning-500" />
                    Morning · 6 AM – 2 PM
                  </span>
                  <span className="u-color-text-tertiary">86 staff</span>
                </div>
                <div className="relative h-3 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[34%] ml-[25%] bg-[linear-gradient(90deg,var(--color-warning-500),var(--color-warning-600,var(--color-warning-500)))]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-semibold flex items-center gap-1.5">
                    <i className="icon-sun text-[12px] u-color-color-info-500" />
                    Day · 9 AM – 6 PM
                  </span>
                  <span className="u-color-text-tertiary">142 staff</span>
                </div>
                <div className="relative h-3 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[38%] ml-[38%] bg-[linear-gradient(90deg,var(--color-info-500),var(--color-info-600,var(--color-info-500)))]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-semibold flex items-center gap-1.5">
                    <i className="icon-sunset text-[12px] u-color-color-accent-500" />
                    Evening · 2 PM – 10 PM
                  </span>
                  <span className="u-color-text-tertiary">54 staff</span>
                </div>
                <div className="relative h-3 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[33%] ml-[58%] bg-[linear-gradient(90deg,var(--color-accent-500),var(--color-accent-600))]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11.5px] mb-1">
                  <span className="font-semibold flex items-center gap-1.5">
                    <i className="icon-moon text-[12px] u-color-color-neutral-400" />
                    Night · 10 PM – 6 AM
                  </span>
                  <span className="u-color-text-tertiary">19 staff</span>
                </div>
                <div className="relative h-3 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[33%] ml-[83%] bg-[linear-gradient(90deg,var(--color-neutral-400),var(--color-neutral-500))]" />
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-6 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[15px]">Employee Requests</h2>
              <span className="badge-soft badge-warning">5 pending</span>
            </div>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-07.jpg"
                  alt="Tom Whitfield"
                  className="size-8 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-medium truncate">
                    Tom Whitfield requested equipment upgrade
                  </span>
                  <span className="block text-[10.5px] u-color-text-tertiary">2 hours ago</span>
                </span>
                <button type="button" className="btn btn-outline !text-[10.5px] !py-1 !px-2.5">
                  بررسی
                </button>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-17.jpg"
                  alt="Priya Chandran"
                  className="size-8 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-medium truncate">Priya Chandran submitted leave request</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">5 hours ago</span>
                </span>
                <button type="button" className="btn btn-outline !text-[10.5px] !py-1 !px-2.5">
                  بررسی
                </button>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-04.jpg"
                  alt="Noah Fischer"
                  className="size-8 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-medium truncate">
                    Noah Fischer asked to update bank details
                  </span>
                  <span className="block text-[10.5px] u-color-text-tertiary">دیروز</span>
                </span>
                <button type="button" className="btn btn-outline !text-[10.5px] !py-1 !px-2.5">
                  بررسی
                </button>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-13.jpg"
                  alt="Ravi Menon"
                  className="size-8 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-medium truncate">
                    Ravi Menon requested remote-work extension
                  </span>
                  <span className="block text-[10.5px] u-color-text-tertiary">دیروز</span>
                </span>
                <button type="button" className="btn btn-outline !text-[10.5px] !py-1 !px-2.5">
                  بررسی
                </button>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Upcoming Reviews + Company Events ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[15px]">Upcoming Performance Reviews</h2>
              <Link
                to={all_routes.employeePerformanceReport}
                className="text-[11.5px] font-semibold u-color-color-primary-600"
              >
                View schedule
              </Link>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[560px]">
                <thead>
                  <tr>
                    <th scope="col">Employee</th>
                    <th scope="col">واحد</th>
                    <th scope="col">بازبین</th>
                    <th scope="col">نوع</th>
                    <th scope="col">Due</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View profile: ${employees[0].name}`}
                    onClick={() => setSelectedEmployee(employees[0])}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedEmployee(employees[0]);
                      }
                    }}
                  >
                    <td>
                      <span className="flex items-center gap-2.5">
                        <ImageWithBasePath
                          src="assets/img/avatar/avatar-03.jpg"
                          alt="Aiden Kessler"
                          className="size-8 rounded-full object-cover shrink-0"
                        />
                        <span className="font-medium">Aiden Kessler</span>
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">مهندسی</td>
                    <td>Reena Shah</td>
                    <td>
                      <span className="badge-soft badge-info">Quarterly</span>
                    </td>
                    <td>Jul 24</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View profile: ${employees[1].name}`}
                    onClick={() => setSelectedEmployee(employees[1])}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedEmployee(employees[1]);
                      }
                    }}
                  >
                    <td>
                      <span className="flex items-center gap-2.5">
                        <ImageWithBasePath
                          src="assets/img/avatar/avatar-20.jpg"
                          alt="Ines Yilmaz"
                          className="size-8 rounded-full object-cover shrink-0"
                        />
                        <span className="font-medium">Ines Yilmaz</span>
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">بازاریابی</td>
                    <td>Lena Torres</td>
                    <td>
                      <span className="badge-soft badge-warning">Probation</span>
                    </td>
                    <td>Jul 25</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View profile: ${employees[2].name}`}
                    onClick={() => setSelectedEmployee(employees[2])}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedEmployee(employees[2]);
                      }
                    }}
                  >
                    <td>
                      <span className="flex items-center gap-2.5">
                        <ImageWithBasePath
                          src="assets/img/avatar/avatar-13.jpg"
                          alt="Ravi Menon"
                          className="size-8 rounded-full object-cover shrink-0"
                        />
                        <span className="font-medium">Ravi Menon</span>
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">عملیات</td>
                    <td>Chidi Okafor</td>
                    <td>
                      <span className="badge-soft badge-info">Quarterly</span>
                    </td>
                    <td>Jul 28</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View profile: ${employees[3].name}`}
                    onClick={() => setSelectedEmployee(employees[3])}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedEmployee(employees[3]);
                      }
                    }}
                  >
                    <td>
                      <span className="flex items-center gap-2.5">
                        <ImageWithBasePath
                          src="assets/img/avatar/avatar-16.jpg"
                          alt="Kara Lindgren"
                          className="size-8 rounded-full object-cover shrink-0"
                        />
                        <span className="font-medium">Kara Lindgren</span>
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">فروش</td>
                    <td>Marcus Jenner</td>
                    <td>
                      <span className="badge-soft badge-danger">سررسید گذشته</span>
                    </td>
                    <td>Jul 18</td>
                  </tr>
                  <tr
                    className="cursor-pointer"
                    tabIndex={0}
                    aria-label={`View profile: ${employees[4].name}`}
                    onClick={() => setSelectedEmployee(employees[4])}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedEmployee(employees[4]);
                      }
                    }}
                  >
                    <td>
                      <span className="flex items-center gap-2.5">
                        <ImageWithBasePath
                          src="assets/img/avatar/avatar-09.jpg"
                          alt="Elena Petrova"
                          className="size-8 rounded-full object-cover shrink-0"
                        />
                        <span className="font-medium">Elena Petrova</span>
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">بازاریابی</td>
                    <td>Sofia Fernandez</td>
                    <td>
                      <span className="badge-soft badge-success">طبق برنامه</span>
                    </td>
                    <td>Aug 05</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Company Events</h2>
              <span className="badge-soft badge-neutral">4 upcoming</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3.5 rounded-xl p-2.5 u-background-surface-sunken">
                <div className="shrink-0 rounded-lg overflow-hidden text-center w-12 u-border-1px-solid-border-subtle">
                  <div className="text-[9px] font-semibold py-0.5 u-background-color-danger-500_color-fff">JUL</div>
                  <div className="font-display font-bold text-[16px] py-1 u-background-surface-raised">24</div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">All-Hands Town Hall</p>
                  <p className="text-[10.5px] mt-0.5 flex items-center gap-1 u-color-text-tertiary">
                    <i className="icon-clock text-[10px]" />
                    10:00 AM · Main Auditorium
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3.5 rounded-xl p-2.5 u-background-surface-sunken">
                <div className="shrink-0 rounded-lg overflow-hidden text-center w-12 u-border-1px-solid-border-subtle">
                  <div className="text-[9px] font-semibold py-0.5 u-background-color-info-500_color-fff">JUL</div>
                  <div className="font-display font-bold text-[16px] py-1 u-background-surface-raised">27</div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">New Hire Orientation</p>
                  <p className="text-[10.5px] mt-0.5 flex items-center gap-1 u-color-text-tertiary">
                    <i className="icon-clock text-[10px]" />
                    9:30 AM · Training Room B
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3.5 rounded-xl p-2.5 u-background-surface-sunken">
                <div className="shrink-0 rounded-lg overflow-hidden text-center w-12 u-border-1px-solid-border-subtle">
                  <div className="text-[9px] font-semibold py-0.5 u-background-color-accent-500_color-fff">AUG</div>
                  <div className="font-display font-bold text-[16px] py-1 u-background-surface-raised">2</div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">Summer Team Offsite</p>
                  <p className="text-[10.5px] mt-0.5 flex items-center gap-1 u-color-text-tertiary">
                    <i className="icon-clock text-[10px]" />
                    All day · Lakeside Retreat
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3.5 rounded-xl p-2.5 u-background-surface-sunken">
                <div className="shrink-0 rounded-lg overflow-hidden text-center w-12 u-border-1px-solid-border-subtle">
                  <div className="text-[9px] font-semibold py-0.5 u-background-color-success-500_color-fff">AUG</div>
                  <div className="font-display font-bold text-[16px] py-1 u-background-surface-raised">8</div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">Benefits Enrollment Deadline</p>
                  <p className="text-[10.5px] mt-0.5 flex items-center gap-1 u-color-text-tertiary">
                    <i className="icon-clock text-[10px]" />
                    5:00 PM · HR Portal
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Engagement Survey Results + Recognition Feed ============ */}
        <div className="bento-grid">
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px]">Q3 Engagement Survey</h2>
              <span className="badge-soft badge-success">228 / 248 responded</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl p-3 u-background-color-mix-in-oklab-color-success-500-10-surface-s">
                <p className="font-display font-bold text-[22px] u-color-color-success-600-var-color-success-500 counter-up">
                  88%
                </p>
                <p className="text-[10.5px] mt-0.5 leading-tight u-color-text-tertiary">I feel valued at work</p>
              </div>
              <div className="rounded-xl p-3 bg-[color-mix(in_oklab,var(--color-info-500)_10%,var(--surface-sunken))]">
                <p className="font-display font-bold text-[22px] u-color-color-info-600-var-color-info-500 counter-up">
                  74%
                </p>
                <p className="text-[10.5px] mt-0.5 leading-tight u-color-text-tertiary">I have growth opportunities</p>
              </div>
              <div className="rounded-xl p-3 bg-[color-mix(in_oklab,var(--color-accent-500)_10%,var(--surface-sunken))]">
                <p className="font-display font-bold text-[22px] u-color-color-accent-600-var-color-accent-500 counter-up">
                  81%
                </p>
                <p className="text-[10.5px] mt-0.5 leading-tight u-color-text-tertiary">
                  Manager gives useful feedback
                </p>
              </div>
              <div className="rounded-xl p-3 u-background-color-mix-in-oklab-color-warning-500-10-surface-s">
                <p className="font-display font-bold text-[22px] u-color-color-warning-600-var-color-warning-500 counter-up">
                  62%
                </p>
                <p className="text-[10.5px] mt-0.5 leading-tight u-color-text-tertiary">Workload is manageable</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3 u-border-top-1px-dashed-border-subtle">
              <span className="text-[11px] u-color-text-tertiary">Overall eNPS this quarter</span>
              <span className="font-semibold text-[12px] u-color-color-success-600-var-color-success-500">
                84 <i className="icon-arrow-up-right text-[10px]" />
              </span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-[11px] u-color-text-tertiary">Response rate</span>
              <span className="font-semibold text-[12px]">92%</span>
            </div>
          </div>
          {/* Recognition & Kudos feed */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px]">Recognition &amp; Kudos</h2>
              <span className="badge-soft badge-accent">31 this month</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  alt="Aiden Kessler"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px]">
                    <strong className="font-semibold">Aiden Kessler</strong> was recognized by Reena Shah for shipping
                    the payments migration ahead of schedule.
                  </span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">Engineering · 3 hours ago</span>
                </span>
                <span className="badge-soft badge-primary shrink-0">
                  <i className="icon-star text-[9px]" />
                  Impact
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-20.jpg"
                  alt="Ines Yilmaz"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px]">
                    <strong className="font-semibold">Ines Yilmaz</strong> earned praise from the marketing team for the
                    Q3 campaign launch deck.
                  </span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">Marketing · Yesterday</span>
                </span>
                <span className="badge-soft badge-accent shrink-0">
                  <i className="icon-heart text-[9px]" />
                  Teamwork
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-13.jpg"
                  alt="Ravi Menon"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px]">
                    <strong className="font-semibold">Ravi Menon</strong> was thanked by 4 teammates for mentoring new
                    hires this sprint.
                  </span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">Operations · 2 days ago</span>
                </span>
                <span className="badge-soft badge-success shrink-0">
                  <i className="icon-users text-[9px]" />
                  Mentorship
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-16.jpg"
                  alt="Kara Lindgren"
                  className="size-9 rounded-full object-cover shrink-0"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px]">
                    <strong className="font-semibold">Kara Lindgren</strong> closed the Meridian account renewal, the
                    largest deal this quarter.
                  </span>
                  <span className="block text-[10.5px] mt-0.5 u-color-text-tertiary">Sales · 3 days ago</span>
                </span>
                <span className="badge-soft badge-info shrink-0">
                  <i className="icon-trending-up text-[9px]" />
                  Results
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ Organization Structure (premium org chart) ============ */}
        <div className="surface-card is-interactive p-5 lg:p-7 animate-rise-in overflow-hidden">
          <div className="flex items-start justify-between gap-3 mb-6">
            <div>
              <h2 className="font-display font-bold text-[15px]">Organization Structure</h2>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Executive reporting line · live snapshot · 248 total headcount
              </p>
            </div>
            <Link to="#" className="text-[11.5px] font-semibold flex items-center gap-1 u-color-color-primary-600">
              View full chart
              <i className="icon-arrow-up-right text-[10px]" />
            </Link>
          </div>
          <div className="flex flex-col items-center gap-4">
            {/* CEO — gradient hero card */}
            <div className="rounded-2xl p-[1.5px] w-full max-w-xs u-background-linear-gradient-135deg-color-primary-500-color-ac">
              <div className="rounded-2xl p-4 flex items-center gap-3 u-background-surface-raised">
                <div className="rounded-full p-[2px] shrink-0 u-background-linear-gradient-135deg-color-primary-500-color-ac-2">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-01.jpg"
                    alt="Nathan Voss"
                    className="size-12 rounded-full object-cover block u-border-2px-solid-surface-raised"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display font-bold text-[13.5px] truncate">Nathan Voss</p>
                  <p className="text-[11px] flex items-center gap-1 u-color-text-tertiary">
                    <i className="icon-crown text-[10px] u-color-color-warning-500" />
                    Chief Executive Officer
                  </p>
                </div>
                <span className="badge-soft badge-primary shrink-0 !text-[10.5px]">248</span>
              </div>
            </div>
            {/* Connector */}
            <div className="w-px h-6 bg-[linear-gradient(var(--border-default),transparent)]" />
            <div className="relative w-full max-w-5xl h-px u-background-border-default">
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,var(--color-primary-400),transparent)] opacity-[0.5]" />
            </div>
            {/* Branch columns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 w-full max-w-5xl">
              {/* Engineering (primary) */}
              <div className="flex flex-col items-center gap-0 rounded-2xl p-2.5 pt-3 u-background-color-mix-in-oklab-color-primary-500-6-surface-su">
                <div className="w-px h-3 u-background-color-primary-400" />
                <div className="is-interactive rounded-xl p-2.5 flex items-center gap-2 w-full mt-1 bg-[var(--surface-raised)] border border-[color-mix(in_oklab,var(--color-primary-500)_30%,var(--border-subtle))]">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-08.jpg"
                    alt="Reena Shah"
                    className="size-8 rounded-full object-cover shrink-0 border-2 border-[var(--color-primary-500)]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[11.5px] truncate">Reena Shah</p>
                    <p className="text-[9.5px] truncate u-color-text-tertiary">VP Engineering</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 w-full mt-1.5 text-[9.5px] font-semibold u-color-color-primary-600">
                  <i className="icon-users text-[10px]" />
                  64 people
                  <span className="ms-auto flex items-center gap-0.5 u-color-color-success-600-var-color-success-500">
                    <i className="icon-arrow-up-right text-[9px]" />
                    +8
                  </span>
                </div>
                <div className="w-full space-y-1.5 mt-2">
                  <div className="rounded-lg p-1.5 flex items-center gap-1.5 u-background-surface-raised_border-left-2px-solid-color-primar">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-03.jpg"
                      alt="Aiden Kessler"
                      className="size-6 rounded-full object-cover shrink-0"
                    />
                    <p className="text-[10.5px] font-medium truncate flex-1">Aiden Kessler</p>
                    <span className="text-[9px] u-color-text-tertiary">98.4</span>
                  </div>
                  <div className="rounded-lg p-1.5 flex items-center gap-1.5 u-background-surface-raised_border-left-2px-solid-color-primar">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-11.jpg"
                      alt="Hana Watanabe"
                      className="size-6 rounded-full object-cover shrink-0"
                    />
                    <p className="text-[10.5px] font-medium truncate flex-1">Hana Watanabe</p>
                    <span className="text-[9px] u-color-text-tertiary">Lead</span>
                  </div>
                </div>
              </div>
              {/* Sales (info) */}
              <div className="flex flex-col items-center gap-0 rounded-2xl p-2.5 pt-3 bg-[color-mix(in_oklab,var(--color-info-500)_6%,var(--surface-sunken))]">
                <div className="w-px h-3 bg-[var(--color-info-400,var(--color-info-500))]" />
                <div className="is-interactive rounded-xl p-2.5 flex items-center gap-2 w-full mt-1 bg-[var(--surface-raised)] border border-[color-mix(in_oklab,var(--color-info-500)_30%,var(--border-subtle))]">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-14.jpg"
                    alt="Marcus Jenner"
                    className="size-8 rounded-full object-cover shrink-0 border-2 border-[var(--color-info-500)]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[11.5px] truncate">Marcus Jenner</p>
                    <p className="text-[9.5px] truncate u-color-text-tertiary">VP Sales</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 w-full mt-1.5 text-[9.5px] font-semibold u-color-color-info-600-var-color-info-500">
                  <i className="icon-users text-[10px]" />
                  41 people
                  <span className="ms-auto flex items-center gap-0.5 u-color-color-success-600-var-color-success-500">
                    <i className="icon-arrow-up-right text-[9px]" />
                    +3
                  </span>
                </div>
                <div className="w-full space-y-1.5 mt-2">
                  <div className="rounded-lg p-1.5 flex items-center gap-1.5 u-background-surface-raised_border-left-2px-solid-color-info-5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-16.jpg"
                      alt="Kara Lindgren"
                      className="size-6 rounded-full object-cover shrink-0"
                    />
                    <p className="text-[10.5px] font-medium truncate flex-1">Kara Lindgren</p>
                    <span className="text-[9px] u-color-text-tertiary">Top deal</span>
                  </div>
                  <div className="rounded-lg p-1.5 flex items-center gap-1.5 u-background-surface-raised_border-left-2px-solid-color-info-5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-05.jpg"
                      alt="Ben Priestly"
                      className="size-6 rounded-full object-cover shrink-0"
                    />
                    <p className="text-[10.5px] font-medium truncate flex-1">Ben Priestly</p>
                    <span className="text-[9px] u-color-text-tertiary">2 yrs</span>
                  </div>
                </div>
              </div>
              {/* Marketing (danger/rose) */}
              <div className="flex flex-col items-center gap-0 rounded-2xl p-2.5 pt-3 u-background-color-mix-in-oklab-color-danger-500-6-surface-sun">
                <div className="w-px h-3 bg-[var(--color-danger-400,var(--color-danger-500))]" />
                <div className="is-interactive rounded-xl p-2.5 flex items-center gap-2 w-full mt-1 bg-[var(--surface-raised)] border border-[color-mix(in_oklab,var(--color-danger-500)_30%,var(--border-subtle))]">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-19.jpg"
                    alt="Jonas Nilsson"
                    className="size-8 rounded-full object-cover shrink-0 border-2 border-[var(--color-danger-500)]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[11.5px] truncate">Jonas Nilsson</p>
                    <p className="text-[9.5px] truncate u-color-text-tertiary">CMO · Marketing</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 w-full mt-1.5 text-[9.5px] font-semibold u-color-color-danger-600-var-color-danger-500">
                  <i className="icon-users text-[10px]" />
                  28 people
                  <span className="ms-auto flex items-center gap-0.5 u-color-color-success-600-var-color-success-500">
                    <i className="icon-arrow-up-right text-[9px]" />
                    +2
                  </span>
                </div>
                <div className="w-full space-y-1.5 mt-2">
                  <div className="rounded-lg p-1.5 flex items-center gap-1.5 bg-[var(--surface-raised)] border-l-2 border-l-[var(--color-danger-500)]">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-20.jpg"
                      alt="Ines Yilmaz"
                      className="size-6 rounded-full object-cover shrink-0"
                    />
                    <p className="text-[10.5px] font-medium truncate flex-1">Ines Yilmaz</p>
                    <span className="text-[9px] u-color-text-tertiary">Lead</span>
                  </div>
                </div>
              </div>
              {/* People & HR (success) */}
              <div className="flex flex-col items-center gap-0 rounded-2xl p-2.5 pt-3 u-background-color-mix-in-oklab-color-success-500-6-surface-su">
                <div className="w-px h-3 bg-[var(--color-success-400,var(--color-success-500))]" />
                <div className="is-interactive rounded-xl p-2.5 flex items-center gap-2 w-full mt-1 bg-[var(--surface-raised)] border border-[color-mix(in_oklab,var(--color-success-500)_30%,var(--border-subtle))]">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-22.jpg"
                    alt="Lena Torres"
                    className="size-8 rounded-full object-cover shrink-0 border-2 border-[var(--color-success-500)]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[11.5px] truncate">Lena Torres</p>
                    <p className="text-[9.5px] truncate u-color-text-tertiary">Head of People</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 w-full mt-1.5 text-[9.5px] font-semibold u-color-color-success-600-var-color-success-500">
                  <i className="icon-users text-[10px]" />
                  12 people
                  <span className="ms-auto flex items-center gap-0.5 u-color-text-tertiary">5 yrs tenure</span>
                </div>
                <div className="w-full space-y-1.5 mt-2">
                  <div className="rounded-lg p-1.5 flex items-center gap-1.5 bg-[var(--surface-raised)] border-l-2 border-l-[var(--color-success-500)]">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-24.jpg"
                      alt="Sara Nolan"
                      className="size-6 rounded-full object-cover shrink-0"
                    />
                    <p className="text-[10.5px] font-medium truncate flex-1">Sara Nolan</p>
                    <span className="text-[9px] u-color-text-tertiary">8 yrs</span>
                  </div>
                </div>
              </div>
              {/* Finance (warning) */}
              <div className="flex flex-col items-center gap-0 rounded-2xl p-2.5 pt-3 u-background-color-mix-in-oklab-color-warning-500-6-surface-su">
                <div className="w-px h-3 bg-[var(--color-warning-400,var(--color-warning-500))]" />
                <div className="is-interactive rounded-xl p-2.5 flex items-center gap-2 w-full mt-1 bg-[var(--surface-raised)] border border-[color-mix(in_oklab,var(--color-warning-500)_30%,var(--border-subtle))]">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-27.jpg"
                    alt="Deepak Kapoor"
                    className="size-8 rounded-full object-cover shrink-0 border-2 border-[var(--color-warning-500)]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[11.5px] truncate">Deepak Kapoor</p>
                    <p className="text-[9.5px] truncate u-color-text-tertiary">CFO</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 w-full mt-1.5 text-[9.5px] font-semibold u-color-color-warning-600-var-color-warning-500">
                  <i className="icon-users text-[10px]" />9 people
                  <span className="ms-auto flex items-center gap-0.5 u-color-text-tertiary">9 yrs tenure</span>
                </div>
                <div className="w-full space-y-1.5 mt-2">
                  <div className="rounded-lg p-1.5 flex items-center gap-1.5 bg-[var(--surface-raised)] border-l-2 border-l-[var(--color-warning-500)]">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-29.jpg"
                      alt="Chidi Okafor"
                      className="size-6 rounded-full object-cover shrink-0"
                    />
                    <p className="text-[10.5px] font-medium truncate flex-1">Chidi Okafor</p>
                    <span className="text-[9px] u-color-text-tertiary">Controller</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Summary strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-2 w-full max-w-5xl">
              <div className="rounded-xl p-2.5 flex items-center gap-2 u-background-surface-sunken">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 badge-solid-primary">
                  <i className="icon-users text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[13px] leading-none counter-up">5</p>
                  <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Direct reports</p>
                </div>
              </div>
              <div className="rounded-xl p-2.5 flex items-center gap-2 u-background-surface-sunken">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 badge-solid-info">
                  <i className="icon-git-branch text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[13px] leading-none counter-up">3</p>
                  <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Org levels</p>
                </div>
              </div>
              <div className="rounded-xl p-2.5 flex items-center gap-2 u-background-surface-sunken">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 badge-solid-success">
                  <i className="icon-trending-up text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[13px] leading-none counter-up">30.8</p>
                  <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Avg span of control</p>
                </div>
              </div>
              <div className="rounded-xl p-2.5 flex items-center gap-2 u-background-surface-sunken">
                <span className="grid place-items-center size-7 rounded-lg shrink-0 badge-solid-warning">
                  <i className="icon-user-plus text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[13px] leading-none counter-up">2</p>
                  <p className="text-[9.5px] mt-0.5 u-color-text-tertiary">Roles in succession planning</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <HrmDashboardModal
        employee={selectedEmployee}
        onEmployeeClose={() => setSelectedEmployee(null)}
        postJobOpen={postJobOpen}
        onPostJobClose={() => setPostJobOpen(false)}
      />
    </>
  );
};

export default HrmDashboard;
