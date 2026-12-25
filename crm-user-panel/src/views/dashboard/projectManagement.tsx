import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import SparklineChart from "../../components/charts/SparklineChart";
import ImageWithBasePath from "../../components/image-with-base-path";
import { useChartPalette } from "../../hooks/useChartPalette";
import { useKanban, type KanbanColumn } from "../../hooks/useKanban";
import { all_routes } from "../../routes/all_routes";
import { kpiSparklines } from "./charts/projectManagementCharts";
import ProjectManagementModal from "./modal/projectManagementModal";

type SprintTask = {
  id: string;
  title: string;
  avatar: string;
  priority: { label: string; badge: string; icon?: string };
  due: string;
  // Bar width for in-progress tasks, e.g. "62%".
  progress?: string;
  inReview?: boolean;
  done?: boolean;
};

const high = { label: "High", badge: "badge-danger" };
const medium = { label: "Medium", badge: "badge-warning" };
const low = { label: "Low", badge: "badge-neutral" };
const completed = { label: "Done", badge: "badge-success", icon: "icon-check" };

const sprintColumns: KanbanColumn<SprintTask>[] = [
  {
    stage: "To Do",
    cards: [
      {
        id: "task-1",
        title: "Design empty-state illustrations",
        avatar: "assets/img/avatar/avatar-08.jpg",
        priority: high,
        due: "Jul 25",
      },
      {
        id: "task-2",
        title: "Wire up saved-address autofill",
        avatar: "assets/img/avatar/avatar-11.jpg",
        priority: medium,
        due: "Jul 27",
      },
      {
        id: "task-3",
        title: "Draft release notes for v3.2",
        avatar: "assets/img/avatar/avatar-14.jpg",
        priority: low,
        due: "Jul 29",
      },
    ],
  },
  {
    stage: "In Progress",
    cards: [
      {
        id: "task-4",
        title: "Refactor checkout payment step",
        avatar: "assets/img/avatar/avatar-03.jpg",
        priority: high,
        due: "Jul 23",
        progress: "62%",
      },
      {
        id: "task-5",
        title: "Build shipment tracking widget",
        avatar: "assets/img/avatar/avatar-06.jpg",
        priority: medium,
        due: "Jul 24",
        progress: "40%",
      },
      {
        id: "task-6",
        title: "API contract for loyalty points",
        avatar: "assets/img/avatar/avatar-17.jpg",
        priority: medium,
        due: "Jul 26",
        progress: "20%",
      },
    ],
  },
  {
    stage: "Review",
    cards: [
      {
        id: "task-7",
        title: "QA regression — multi-currency",
        avatar: "assets/img/avatar/avatar-20.jpg",
        priority: high,
        due: "",
        inReview: true,
      },
      {
        id: "task-8",
        title: "Copy review — onboarding emails",
        avatar: "assets/img/avatar/avatar-14.jpg",
        priority: low,
        due: "",
        inReview: true,
      },
    ],
  },
  {
    stage: "Done",
    cards: [
      {
        id: "task-9",
        title: "Set up feature-flag rollout",
        avatar: "assets/img/avatar/avatar-03.jpg",
        priority: completed,
        due: "Jul 20",
        done: true,
      },
      {
        id: "task-10",
        title: "Migrate cart service to v2 API",
        avatar: "assets/img/avatar/avatar-06.jpg",
        priority: completed,
        due: "Jul 19",
        done: true,
      },
    ],
  },
];

const stageDot: Record<string, string> = {
  "To Do": "u-background-color-neutral-400",
  "In Progress": "u-background-color-info-500",
  Review: "u-background-color-warning-500",
  Done: "u-background-color-success-500",
};

const ProjectManagement = () => {
  const palette = useChartPalette();
  const sparklines = kpiSparklines(palette);
  const sprintBoard = useKanban(sprintColumns);
  const [taskOpen, setTaskOpen] = useState(false);

  const renderTaskCard = (task: SprintTask) => (
    <div
      key={task.id}
      {...sprintBoard.getCardProps(task)}
      className={`kanban-card rounded-xl p-3 cursor-move${task.done ? " opacity-80" : ""}${sprintBoard.isDragging(task.id) ? " is-dragging" : ""} u-background-surface-raised_border-1px-solid-border-subtle`}
    >
      <div className="flex items-start justify-between gap-2">
        <i className="icon-grip-vertical text-[12px] opacity-40" />
        <span className={`badge-soft ${task.priority.badge} !text-[9.5px] ms-auto`}>
          {task.priority.icon && <i className={`${task.priority.icon} text-[9px]`} />}
          {task.priority.label}
        </span>
      </div>
      <p className={`text-[12.5px] font-medium mt-1.5${task.done ? " line-through u-color-text-tertiary" : ""}`}>
        {task.title}
      </p>
      {task.progress && (
        <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
          <div className="h-full rounded-full bg-[var(--color-info-500)]" style={{ width: task.progress }} />
        </div>
      )}
      <div className={`flex items-center justify-between ${task.progress ? "mt-2" : "mt-2.5"}`}>
        <ImageWithBasePath
          src={task.avatar}
          className="size-6 rounded-full shrink-0"
          alt={`Assignee avatar for ${task.title}`}
        />
        {task.inReview ? (
          <span className="badge-soft badge-warning !text-[9.5px]">
            <i className="icon-eye text-[9px]" />
            In review
          </span>
        ) : (
          <span className="text-[10.5px] u-color-text-tertiary">
            {!task.done && <i className="icon-calendar text-[10px] me-0.5" />}
            {task.due}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="مدیریت پروژه" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Header ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-[21px]">Project Management Dashboard</h1>
              <span className="badge-soft badge-success">
                <span className="relative flex size-1.5 me-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 u-background-color-success-500" />
                  <span className="relative inline-flex rounded-full size-1.5 u-background-color-success-500" />
                </span>
                12 sprints live
              </span>
            </div>
          </div>
        </div>
        {/* ============ 1. Welcome Widget (Hero Card) ============ */}
        <div className="rounded-2xl p-[1.5px] animate-rise-in u-background-linear-gradient-120deg-color-primary-500-color-ac">
          <div className="rounded-2xl p-5 lg:p-6 grid grid-cols-1 lg:grid-cols-3 gap-5 u-background-surface-raised">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-4">
                <span className="rounded-2xl p-[2px] shrink-0 u-background-linear-gradient-135deg-color-primary-500-color-ac-2">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-05.jpg"
                    alt="David"
                    className="size-14 rounded-2xl object-cover block"
                  />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-[18px]">Welcome back, David 👋</h2>
                  <p className="text-[12.5px] mt-0.5 u-color-text-tertiary">
                    Senior Project Manager · CloudNova Technologies
                  </p>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-4 text-[12.5px]">
                <li className="flex items-center gap-2">
                  <i className="icon-check-circle text-[13px] u-color-color-success-500" />
                  18 tasks completed yesterday
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-flag text-[13px] u-color-color-primary-500" />6 milestones achieved
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-alert-triangle text-[13px] u-color-color-danger-500" />2 high-priority issues need
                  attention
                </li>
                <li className="flex items-center gap-2">
                  <i className="icon-activity text-[13px] u-color-color-info-500" />
                  Sprint 18 is 76% complete
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <Link to={all_routes.projectAdd} className="btn btn-primary !text-[12.5px]">
                  <i className="icon-plus text-[13px]" />
                  New Project
                </Link>
                <Link to={all_routes.projectManagement} className="btn btn-outline !text-[12.5px]">
                  <i className="icon-rocket text-[13px]" />
                  Create Sprint
                </Link>
                <Link to={all_routes.team} className="btn btn-outline !text-[12.5px]">
                  <i className="icon-user-plus text-[13px]" />
                  Invite Team
                </Link>
                <Link to={all_routes.generatedReports} className="btn btn-outline !text-[12.5px]">
                  <i className="icon-download text-[13px]" />
                  خروجی گزارش
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary">Active Projects</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 counter-up">148</p>
                </div>
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary">اعضای تیم</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 counter-up">84</p>
                </div>
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary">Sprint Velocity</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 u-color-color-success-600 counter-up">92%</p>
                </div>
                <div className="rounded-lg p-2.5 u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary">بهره‌وری</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 u-color-color-success-600 counter-up">96%</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl p-4 hidden lg:flex flex-col justify-center gap-3 project-management-card-gradient-bg">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0 rounded-full grid place-items-center w-[88px] h-[88px] project-management-ring-success-86">
                  <div className="rounded-full grid place-items-center w-[70px] h-[70px] bg-[var(--surface-raised)]">
                    <div className="text-center">
                      <span className="block font-display font-bold text-[18px] counter-up">86%</span>
                      <span className="block text-[9px] u-color-text-tertiary">طبق برنامه</span>
                    </div>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                    Portfolio Health
                  </p>
                  <p className="text-[12.5px] mt-1 u-color-text-secondary">
                    127 of 148 projects delivering on schedule this quarter
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl p-3 u-background-surface-raised">
                <span className="flex -space-x-2 shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-05.jpg"
                    className="size-8 rounded-full ring-2 ring-[var(--surface-raised)] border-[2px_solid_var(--surface-raised)]"
                    alt="Team member avatar"
                  />
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-09.jpg"
                    className="size-8 rounded-full u-border-2px-solid-surface-raised"
                    alt="Team member avatar"
                  />
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-14.jpg"
                    className="size-8 rounded-full u-border-2px-solid-surface-raised"
                    alt="Team member avatar"
                  />
                  <span className="size-8 rounded-full grid place-items-center text-[10px] font-bold bg-[var(--color-primary-600)] text-[#fff] border-[2px_solid_var(--surface-raised)]">
                    +81
                  </span>
                </span>
                <p className="text-[11.5px] font-medium min-w-0">84 team members across 12 active sprints</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl p-2.5 u-background-surface-raised">
                  <p className="text-[10.5px] u-color-text-tertiary">Client NPS</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 u-color-color-primary-600 counter-up">+58</p>
                </div>
                <div className="rounded-xl p-2.5 u-background-surface-raised">
                  <p className="text-[10.5px] u-color-text-tertiary">Revenue Impact</p>
                  <p className="font-display font-bold text-[15px] mt-0.5 counter-up">$4.8M</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ 2. Executive KPI Cards ============ */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-9 rounded-lg badge-solid-primary">
                <i className="icon-folder-kanban text-[15px]" />
              </span>
              <span className="badge-soft badge-success !text-[9.5px]">
                <i className="icon-arrow-up-right text-[9px]" />
                4.2%
              </span>
            </div>
            <p className="font-display font-bold text-[21px] mt-2.5 counter-up">148</p>
            <p className="text-[11px] u-color-text-tertiary">Active Projects</p>
            <SparklineChart
              className="mt-1.5 u-height-32px"
              type="line"
              height={32}
              data={sparklines[0].data}
              color={sparklines[0].color}
            />
            <p className="text-[10px] mt-1 u-color-text-tertiary">
              vs last week <span className="font-semibold u-color-color-success-600">+6</span> · month{" "}
              <span className="font-semibold u-color-color-success-600">+22</span>
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-9 rounded-lg badge-solid-success">
                <i className="icon-check-circle-2 text-[15px]" />
              </span>
              <span className="badge-soft badge-success !text-[9.5px]">
                <i className="icon-arrow-up-right text-[9px]" />
                8.1%
              </span>
            </div>
            <p className="font-display font-bold text-[21px] mt-2.5 counter-up">96</p>
            <p className="text-[11px] u-color-text-tertiary">Completed Projects</p>
            <SparklineChart
              className="mt-1.5 u-height-32px"
              type="line"
              height={32}
              data={sparklines[1].data}
              color={sparklines[1].color}
            />
            <p className="text-[10px] mt-1 u-color-text-tertiary">
              vs last week <span className="font-semibold u-color-color-success-600">+9</span> · month{" "}
              <span className="font-semibold u-color-color-success-600">+31</span>
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-9 rounded-lg badge-solid-warning">
                <i className="icon-list-todo text-[15px]" />
              </span>
              <span className="badge-soft badge-danger !text-[9.5px]">
                <i className="icon-arrow-down-right text-[9px]" />
                2.4%
              </span>
            </div>
            <p className="font-display font-bold text-[21px] mt-2.5 counter-up">312</p>
            <p className="text-[11px] u-color-text-tertiary">Pending Tasks</p>
            <SparklineChart
              className="mt-1.5 u-height-32px"
              type="line"
              height={32}
              data={sparklines[2].data}
              color={sparklines[2].color}
            />
            <p className="text-[10px] mt-1 u-color-text-tertiary">
              vs last week <span className="font-semibold u-color-color-danger-600">-14</span> · month{" "}
              <span className="font-semibold u-color-color-success-600">-52</span>
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-start justify-between">
              <span className="grid place-items-center size-9 rounded-lg badge-solid-info">
                <i className="icon-trending-up text-[15px]" />
              </span>
              <span className="badge-soft badge-success !text-[9.5px]">
                <i className="icon-arrow-up-right text-[9px]" />
                3.6%
              </span>
            </div>
            <p className="font-display font-bold text-[21px] mt-2.5 counter-up">96%</p>
            <p className="text-[11px] u-color-text-tertiary">Team Productivity</p>
            <SparklineChart
              className="mt-1.5 u-height-32px"
              type="line"
              height={32}
              data={sparklines[3].data}
              color={sparklines[3].color}
            />
            <p className="text-[10px] mt-1 u-color-text-tertiary">
              vs last week <span className="font-semibold u-color-color-success-600">+3.6%</span> · month{" "}
              <span className="font-semibold u-color-color-success-600">+11%</span>
            </p>
          </div>
        </div>
        {/* ============ 3. Project Health Overview + 4. Progress Analytics ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Project Health Overview</h2>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">Status breakdown · 148 projects</p>
            <div className="flex items-center gap-4">
              <div className="relative shrink-0 rounded-full grid place-items-center w-[92px] h-[92px] project-management-ring-success-84">
                <div className="rounded-full grid place-items-center u-width-74px_height-74px_background-surface-raised">
                  <div className="text-center">
                    <span className="block font-display font-bold text-[19px] counter-up">84</span>
                    <span className="block text-[9px] u-color-text-tertiary">امتیاز سلامت</span>
                  </div>
                </div>
              </div>
              <div className="min-w-0 space-y-1.5 text-[11.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Average Progress</span>
                  <span className="font-semibold">67%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Budget Used</span>
                  <span className="font-semibold">78%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Timeline Accuracy</span>
                  <span className="font-semibold u-color-color-warning-600">91%</span>
                </div>
              </div>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-wide mt-5 mb-2 u-color-text-tertiary">
              Status Breakdown · 148 total
            </p>
            <div className="flex h-2.5 rounded-full overflow-hidden u-background-surface-sunken">
              <span className="w-[39.2%] bg-[var(--color-success-500)]" title="On Track 58" />
              <span className="w-[28.4%] bg-[var(--color-primary-500)]" title="Completed 42" />
              <span className="w-[16.2%] bg-[var(--color-warning-500)]" title="At Risk 24" />
              <span className="w-[8.1%] bg-[var(--color-danger-500)]" title="Delayed 12" />
              <span className="w-[8.1%] bg-[var(--color-neutral-400)]" title="Cancelled 12" />
            </div>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-3 text-[11px]">
              <li className="flex items-center gap-1.5 py-1">
                <span className="size-2 rounded-full shrink-0 u-background-color-success-500" />
                طبق برنامه<span className="ms-auto font-semibold">58</span>
              </li>
              <li className="flex items-center gap-1.5 py-1">
                <span className="size-2 rounded-full shrink-0 u-background-color-primary-500" />
                تکمیل‌شده<span className="ms-auto font-semibold">42</span>
              </li>
              <li className="flex items-center gap-1.5 py-1">
                <span className="size-2 rounded-full shrink-0 u-background-color-warning-500" />
                در معرض خطر<span className="ms-auto font-semibold">24</span>
              </li>
              <li className="flex items-center gap-1.5 py-1">
                <span className="size-2 rounded-full shrink-0 u-background-color-danger-500" />
                با تأخیر<span className="ms-auto font-semibold">12</span>
              </li>
            </ul>
          </div>
          <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in lg:col-span-2">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display font-bold text-[15px]">Project Progress Analytics</h2>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Quarterly completion rate vs. prior period</p>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">Q1</span>
                  <span className="badge-soft badge-success !text-[9.5px]">
                    <i className="icon-arrow-up-right text-[9px]" />
                    4%
                  </span>
                </div>
                <p className="font-display font-bold text-[19px] mt-2">61%</p>
                <p className="text-[10.5px] u-color-text-tertiary">نرخ تکمیل</p>
                <div className="h-1.5 rounded-full overflow-hidden mt-2.5 u-background-surface-raised">
                  <div className="h-full rounded-full w-[61%] bg-[var(--color-success-500)]" />
                </div>
                <ul className="mt-3 space-y-1 text-[10.5px]">
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-success-500" />
                      تکمیل‌شده
                    </span>
                    <span className="font-semibold">27</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-info-500" />
                      در حال انجام
                    </span>
                    <span className="font-semibold">19</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-warning-500" />
                      با تأخیر
                    </span>
                    <span className="font-semibold">9</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-danger-500" />
                      لغوشده
                    </span>
                    <span className="font-semibold">3</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">Q2</span>
                  <span className="badge-soft badge-success !text-[9.5px]">
                    <i className="icon-arrow-up-right text-[9px]" />
                    9%
                  </span>
                </div>
                <p className="font-display font-bold text-[19px] mt-2">70%</p>
                <p className="text-[10.5px] u-color-text-tertiary">نرخ تکمیل</p>
                <div className="h-1.5 rounded-full overflow-hidden mt-2.5 u-background-surface-raised">
                  <div className="h-full rounded-full u-width-70_background-color-success-500" />
                </div>
                <ul className="mt-3 space-y-1 text-[10.5px]">
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-success-500" />
                      تکمیل‌شده
                    </span>
                    <span className="font-semibold">34</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-info-500" />
                      در حال انجام
                    </span>
                    <span className="font-semibold">21</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-warning-500" />
                      با تأخیر
                    </span>
                    <span className="font-semibold">7</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-danger-500" />
                      لغوشده
                    </span>
                    <span className="font-semibold">4</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">Q3</span>
                  <span className="badge-soft badge-warning !text-[9.5px]">
                    <i className="icon-arrow-down-right text-[9px]" />
                    2%
                  </span>
                </div>
                <p className="font-display font-bold text-[19px] mt-2">68%</p>
                <p className="text-[10.5px] u-color-text-tertiary">نرخ تکمیل</p>
                <div className="h-1.5 rounded-full overflow-hidden mt-2.5 u-background-surface-raised">
                  <div className="h-full rounded-full u-width-68_background-color-warning-500" />
                </div>
                <ul className="mt-3 space-y-1 text-[10.5px]">
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-success-500" />
                      تکمیل‌شده
                    </span>
                    <span className="font-semibold">31</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-info-500" />
                      در حال انجام
                    </span>
                    <span className="font-semibold">24</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-warning-500" />
                      با تأخیر
                    </span>
                    <span className="font-semibold">11</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-danger-500" />
                      لغوشده
                    </span>
                    <span className="font-semibold">5</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl p-3.5 u-background-surface-sunken">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">Q4</span>
                  <span className="badge-soft badge-success !text-[9.5px]">
                    <i className="icon-arrow-up-right text-[9px]" />
                    6%
                  </span>
                </div>
                <p className="font-display font-bold text-[19px] mt-2">74%</p>
                <p className="text-[10.5px] u-color-text-tertiary">نرخ تکمیل</p>
                <div className="h-1.5 rounded-full overflow-hidden mt-2.5 u-background-surface-raised">
                  <div className="h-full rounded-full u-width-74_background-color-primary-500" />
                </div>
                <ul className="mt-3 space-y-1 text-[10.5px]">
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-success-500" />
                      تکمیل‌شده
                    </span>
                    <span className="font-semibold">40</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-info-500" />
                      در حال انجام
                    </span>
                    <span className="font-semibold">22</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-warning-500" />
                      با تأخیر
                    </span>
                    <span className="font-semibold">8</span>
                  </li>
                  <li className="flex items-center justify-between py-1">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full u-background-color-danger-500" />
                      لغوشده
                    </span>
                    <span className="font-semibold">3</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* ============ 6. Project Timeline ============ */}
        <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="font-display font-bold text-[15px]">Project Timeline</h2>
            <span className="badge-soft badge-info">6 tracked</span>
          </div>
          <div className="overflow-x-auto scroll-thin -mx-1">
            <table className="w-full min-w-[1080px] text-[12px]">
              <thead>
                <tr className="text-left u-color-text-tertiary">
                  <th className="font-medium pb-2" scope="col">
                    Project
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    مالک
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    پیشرفت
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    شروع
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    Deadline
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    اولویت
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    وضعیت
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    Milestone
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    Dependencies
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2.5 font-medium">Apollo CRM</td>
                  <td className="py-2.5">Amelia Hart</td>
                  <td className="py-2.5 w-32 pe-4">
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className="h-full rounded-full u-width-82_background-color-success-500" />
                    </div>
                  </td>
                  <td className="py-2.5">Jun 02</td>
                  <td className="py-2.5">Aug 10</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-danger !text-[9.5px]">زیاد</span>
                  </td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-success !text-[9.5px]">طبق برنامه</span>
                  </td>
                  <td className="py-2.5">UAT sign-off</td>
                  <td className="py-2.5 u-color-text-tertiary">Data migration</td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2.5 font-medium">Healthcare Portal</td>
                  <td className="py-2.5">Rahul Khanna</td>
                  <td className="py-2.5 w-32 pe-4">
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className="h-full rounded-full u-width-54_background-color-warning-500" />
                    </div>
                  </td>
                  <td className="py-2.5">May 14</td>
                  <td className="py-2.5">Sep 02</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-danger !text-[9.5px]">زیاد</span>
                  </td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-warning !text-[9.5px]">در معرض خطر</span>
                  </td>
                  <td className="py-2.5">Security audit</td>
                  <td className="py-2.5 u-color-text-tertiary">HIPAA review</td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2.5 font-medium">ERP Migration</td>
                  <td className="py-2.5">Liam Novak</td>
                  <td className="py-2.5 w-32 pe-4">
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className="h-full rounded-full w-[31%] bg-[var(--color-danger-500)]" />
                    </div>
                  </td>
                  <td className="py-2.5">Mar 20</td>
                  <td className="py-2.5">Jul 18</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-danger !text-[9.5px]">بحرانی</span>
                  </td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-danger !text-[9.5px]">با تأخیر</span>
                  </td>
                  <td className="py-2.5">Legacy cutover</td>
                  <td className="py-2.5 u-color-text-tertiary">Vendor API</td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2.5 font-medium">تحلیل هوش مصنوعی</td>
                  <td className="py-2.5">Maya Serrano</td>
                  <td className="py-2.5 w-32 pe-4">
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className="h-full rounded-full u-width-91_background-color-success-500" />
                    </div>
                  </td>
                  <td className="py-2.5">Apr 08</td>
                  <td className="py-2.5">Jul 30</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-warning !text-[9.5px]">متوسط</span>
                  </td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-success !text-[9.5px]">طبق برنامه</span>
                  </td>
                  <td className="py-2.5">Model validation</td>
                  <td className="py-2.5 u-color-text-tertiary">GPU cluster</td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2.5 font-medium">Mobile Banking</td>
                  <td className="py-2.5">Priya Jain</td>
                  <td className="py-2.5 w-32 pe-4">
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className="h-full rounded-full u-width-68_background-color-info-500" />
                    </div>
                  </td>
                  <td className="py-2.5">Feb 12</td>
                  <td className="py-2.5">Aug 22</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-danger !text-[9.5px]">زیاد</span>
                  </td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-success !text-[9.5px]">طبق برنامه</span>
                  </td>
                  <td className="py-2.5">Compliance review</td>
                  <td className="py-2.5 u-color-text-tertiary">Core banking API</td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2.5 font-medium">Website Redesign</td>
                  <td className="py-2.5">Sofia Fernandez</td>
                  <td className="py-2.5 w-32 pe-4">
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className="h-full rounded-full u-width-100_background-color-success-500" />
                    </div>
                  </td>
                  <td className="py-2.5">Jan 06</td>
                  <td className="py-2.5">Jun 30</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-neutral !text-[9.5px]">کم</span>
                  </td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-info !text-[9.5px]">تکمیل‌شده</span>
                  </td>
                  <td className="py-2.5">Launch</td>
                  <td className="py-2.5 u-color-text-tertiary">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* ============ Active Projects (progress rings) + Project Timeline (Gantt-lite) ============ */}
        <div className="bento-grid">
          {/* Active Projects (progress rings) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-bold text-[15px]">Active Projects</h2>
              <Link to={all_routes.projects} className="text-[11.5px] font-semibold u-color-color-primary-600">
                مشاهده همه
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl p-3 text-center u-background-surface-sunken">
                <div className="mx-auto rounded-full grid place-items-center w-[56px] h-[56px] project-management-ring-primary-74">
                  <div className="rounded-full grid place-items-center u-width-44px_height-44px_background-surface-sunken">
                    <span className="text-[11px] font-bold">74%</span>
                  </div>
                </div>
                <p className="text-[11.5px] font-semibold mt-2 truncate">Nimbus Checkout</p>
                <p className="text-[10px] u-color-text-tertiary">Due Aug 4</p>
              </div>
              <div className="rounded-xl p-3 text-center u-background-surface-sunken">
                <div className="mx-auto rounded-full grid place-items-center w-[56px] h-[56px] project-management-ring-success-92">
                  <div className="rounded-full grid place-items-center u-width-44px_height-44px_background-surface-sunken">
                    <span className="text-[11px] font-bold">92%</span>
                  </div>
                </div>
                <p className="text-[11.5px] font-semibold mt-2 truncate">Orion Mobile App</p>
                <p className="text-[10px] u-color-text-tertiary">Due Jul 26</p>
              </div>
              <div className="rounded-xl p-3 text-center u-background-surface-sunken">
                <div className="mx-auto rounded-full grid place-items-center w-[56px] h-[56px] project-management-ring-warning-38">
                  <div className="rounded-full grid place-items-center u-width-44px_height-44px_background-surface-sunken">
                    <span className="text-[11px] font-bold">38%</span>
                  </div>
                </div>
                <p className="text-[11.5px] font-semibold mt-2 truncate">Atlas Data Pipeline</p>
                <p className="text-[10px] u-color-text-tertiary">Due Sep 12</p>
              </div>
              <div className="rounded-xl p-3 text-center u-background-surface-sunken">
                <div className="mx-auto rounded-full grid place-items-center w-[56px] h-[56px] project-management-ring-danger-15">
                  <div className="rounded-full grid place-items-center u-width-44px_height-44px_background-surface-sunken">
                    <span className="text-[11px] font-bold">15%</span>
                  </div>
                </div>
                <p className="text-[11.5px] font-semibold mt-2 truncate">Helios Rebrand</p>
                <p className="text-[10px] font-semibold u-color-color-danger-500">2 days overdue</p>
              </div>
            </div>
          </div>
          {/* Project Timeline (Gantt-lite) */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Project Timeline</h2>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">Jul 20 – Sep 30 delivery window</p>
            <div className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium">Nimbus Checkout Redesign</span>
                  <span className="u-color-text-tertiary">Jul 12 → Aug 4</span>
                </div>
                <div className="relative h-2.5 rounded-full u-background-surface-sunken">
                  <div className="absolute h-full rounded-full left-[4%] w-[34%] project-management-bar-primary" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium">Orion Mobile App</span>
                  <span className="u-color-text-tertiary">Jun 18 → Jul 26</span>
                </div>
                <div className="relative h-2.5 rounded-full u-background-surface-sunken">
                  <div className="absolute h-full rounded-full left-[0%] w-[30%] project-management-bar-success" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium">Atlas Data Pipeline</span>
                  <span className="u-color-text-tertiary">Jul 20 → Sep 12</span>
                </div>
                <div className="relative h-2.5 rounded-full u-background-surface-sunken">
                  <div className="absolute h-full rounded-full left-[6%] w-[46%] project-management-bar-info" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium">Helios Brand Refresh</span>
                  <span className="font-semibold u-color-color-danger-500">Jun 30 → Jul 20 (overdue)</span>
                </div>
                <div className="relative h-2.5 rounded-full u-background-surface-sunken">
                  <div className="absolute h-full rounded-full left-[0%] w-[62%] project-management-bar-danger" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="font-medium">Vega Partner Portal</span>
                  <span className="u-color-text-tertiary">Aug 4 → Sep 30</span>
                </div>
                <div className="relative h-2.5 rounded-full u-background-surface-sunken">
                  <div className="absolute h-full rounded-full left-[18%] w-[4%] project-management-bar-accent" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Tasks Due Soon + Team Workload (Heatmap) ============ */}
        <div className="bento-grid">
          {/* Tasks Due */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[15px]">Tasks Due Soon</h2>
              <span className="badge-soft badge-danger">3 overdue</span>
            </div>
            <ul className="space-y-1 -mx-1.5">
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-danger">
                  <i className="icon-alert-triangle text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium truncate">Fix payment webhook retry loop</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Helios Rebrand · Sofia Fernandez</span>
                </span>
                <span className="badge-soft badge-danger shrink-0">2d overdue</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-danger">
                  <i className="icon-alert-triangle text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium truncate">Legal review — vendor contract</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Vega Partner Portal · Rahul Khanna</span>
                </span>
                <span className="badge-soft badge-danger shrink-0">1d overdue</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-warning">
                  <i className="icon-clock text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium truncate">Finalize checkout QA sign-off</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Nimbus Checkout · Amelia Hart</span>
                </span>
                <span className="badge-soft badge-warning shrink-0">Due today</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-info">
                  <i className="icon-calendar text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium truncate">App Store submission — Orion</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Orion Mobile App · Liam Novak</span>
                </span>
                <span className="badge-soft badge-info shrink-0">Due in 2d</span>
              </li>
              <li className="flex items-center gap-3 px-1.5 py-2 rounded-lg hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-neutral">
                  <i className="icon-calendar text-[13px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium truncate">Data pipeline load-test</span>
                  <span className="block text-[10.5px] u-color-text-tertiary">Atlas Data Pipeline · Maya Serrano</span>
                </span>
                <span className="badge-soft badge-neutral shrink-0">Due in 5d</span>
              </li>
            </ul>
          </div>
          {/* Team Workload */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Team Workload</h2>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">Assigned hours per day, this week</p>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="w-full min-w-[520px] text-[11.5px]">
                <thead>
                  <tr>
                    <th className="text-left font-medium pb-2 u-color-text-tertiary" scope="col">
                      عضو
                    </th>
                    <th className="font-medium pb-2 u-color-text-tertiary" scope="col">
                      Mon
                    </th>
                    <th className="font-medium pb-2 u-color-text-tertiary" scope="col">
                      Tue
                    </th>
                    <th className="font-medium pb-2 u-color-text-tertiary" scope="col">
                      Wed
                    </th>
                    <th className="font-medium pb-2 u-color-text-tertiary" scope="col">
                      Thu
                    </th>
                    <th className="font-medium pb-2 u-color-text-tertiary" scope="col">
                      Fri
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-1 font-medium">Amelia Hart</td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-danger-500_opacity-9" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded bg-[var(--color-danger-500)] opacity-[.75]" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-warning-500_opacity-8" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-danger-500_opacity-9" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded bg-[var(--color-warning-500)] opacity-[.7]" />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 font-medium">Rahul Khanna</td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-success-500_opacity-6" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-warning-500_opacity-8" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-warning-500_opacity-8" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-success-500_opacity-5" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded bg-[var(--color-warning-500)] opacity-[.75]" />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 font-medium">Liam Novak</td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-success-500_opacity-5" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded bg-[var(--color-success-500)] opacity-[.55]" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-success-500_opacity-6" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded bg-[var(--color-warning-500)] opacity-[.6]" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-success-500_opacity-45" />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 font-medium">Maya Serrano</td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded bg-[var(--color-success-500)] opacity-[.4]" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-success-500_opacity-45" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-success-500_opacity-5" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-success-500_opacity-5" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded bg-[var(--color-success-500)] opacity-[.35]" />
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1 font-medium">Sofia Fernandez</td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded bg-[var(--color-danger-500)] opacity-[.95]" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded bg-[var(--color-danger-500)] opacity-[1]" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-danger-500_opacity-9" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded bg-[var(--color-danger-500)] opacity-[.85]" />
                    </td>
                    <td className="py-1 px-1">
                      <div className="h-6 rounded u-background-color-danger-500_opacity-9" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex items-center gap-4 mt-3 text-[10.5px] u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded u-background-color-success-500" />
                روشن
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded u-background-color-warning-500" />
                متوسط
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded u-background-color-danger-500" />
                Overloaded
              </span>
            </div>
          </div>
        </div>
        {/* ============ Sprint Health Snapshot + Client Feedback Panel ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl p-[1px] animate-rise-in u-background-linear-gradient-135deg-color-primary-500-color-ac">
            <div className="rounded-2xl h-full p-5 lg:p-6 glass-panel">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-wide u-color-color-primary-600">
                    Sprint Health Snapshot
                  </p>
                  <h2 className="font-display font-bold text-[19px] mt-1">
                    Sprint 24 is tracking 4% ahead of forecast
                  </h2>
                </div>
                <span className="grid place-items-center size-10 rounded-xl badge-solid-primary shrink-0">
                  <i className="icon-sparkles text-[18px]" />
                </span>
              </div>
              <p className="text-[12.5px] leading-relaxed mt-3 u-color-text-secondary">
                Velocity has held steady at <strong>21 points/day</strong> across the last three sprints.{" "}
                <strong>Sofia Fernandez</strong> is over-allocated at 104% capacity and is the primary risk to the Aug 4
                delivery date. Reassigning 1-2 tasks from her queue would bring the team back into healthy range.
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-wide mt-5 mb-2 u-color-text-tertiary">
                Capacity Watchlist
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-14.jpg"
                    className="size-7 rounded-full shrink-0"
                    alt="Sofia Fernandez avatar"
                  />
                  <span className="min-w-0 flex-1 text-[12px] font-medium truncate">Sofia Fernandez</span>
                  <span className="text-[12px] font-bold shrink-0 u-color-color-danger-600">104%</span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-21.jpg"
                    className="size-7 rounded-full shrink-0"
                    alt="Priya Sharma avatar"
                  />
                  <span className="min-w-0 flex-1 text-[12px] font-medium truncate">Priya Sharma</span>
                  <span className="text-[12px] font-bold shrink-0 u-color-color-success-600">76%</span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-16.jpg"
                    className="size-7 rounded-full shrink-0"
                    alt="Marco Diaz avatar"
                  />
                  <span className="min-w-0 flex-1 text-[12px] font-medium truncate">Marco Diaz</span>
                  <span className="text-[12px] font-bold shrink-0 u-color-color-warning-600">91%</span>
                </div>
              </div>
              <button type="button" className="btn btn-primary !text-[12.5px] w-full justify-center mt-4">
                <i className="icon-shuffle text-[13px]" />
                Reassign Overloaded Tasks
              </button>
            </div>
          </div>
          {/* Client Feedback Panel */}
          <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Client Feedback Panel</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">NPS Score</p>
                <p className="font-display font-bold text-[15px] mt-0.5 u-color-color-success-600 counter-up">+58</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">CSAT</p>
                <p className="font-display font-bold text-[15px] mt-0.5 counter-up">4.6 / 5</p>
              </div>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-18.jpg"
                  className="size-7 rounded-full shrink-0"
                  alt="Jordan B. avatar"
                />
                <div className="min-w-0">
                  <p className="text-[12px]">
                    <span className="font-semibold">Jordan B.</span> · Nimbus Retail
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-secondary">
                    "Checkout redesign preview looks sharp — excited for the beta."
                  </p>
                  <span className="flex items-center gap-0.5 mt-1 u-color-color-warning-500">
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-04.jpg"
                  className="size-7 rounded-full shrink-0"
                  alt="Elena C. avatar"
                />
                <div className="min-w-0">
                  <p className="text-[12px]">
                    <span className="font-semibold">Elena C.</span> · Orion Partners
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-secondary">
                    "App Store submission timeline works well for our launch window."
                  </p>
                  <span className="flex items-center gap-0.5 mt-1 u-color-color-warning-500">
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px] u-color-border-default" />
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-13.jpg"
                  className="size-7 rounded-full shrink-0"
                  alt="Tariq W. avatar"
                />
                <div className="min-w-0">
                  <p className="text-[12px]">
                    <span className="font-semibold">Tariq W.</span> · Helios Group
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-secondary">
                    "Sandbox instability is delaying our QA sign-off, please prioritize."
                  </p>
                  <span className="flex items-center gap-0.5 mt-1 u-color-color-warning-500">
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px]" />
                    <i className="icon-star text-[10px] u-color-border-default" />
                    <i className="icon-star text-[10px] u-color-border-default" />
                  </span>
                </div>
              </li>
            </ul>
            <div className="flex items-center justify-between mt-4 pt-3 border-t u-border-color-border-subtle">
              <span className="text-[11px] u-color-text-tertiary">
                <i className="icon-message-square text-[11px] me-1" />
                12 reviews this quarter
              </span>
              <Link to={all_routes.reviewsList} className="text-[11.5px] font-semibold u-color-color-primary-600">
                View all feedback
              </Link>
            </div>
          </div>
        </div>
        {/* ============ 9. Workload Distribution + 10. Team Performance ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-1">Workload Distribution</h2>
            <p className="text-[11.5px] mb-4 u-color-text-tertiary">Hours logged share, by team · 322h total</p>
            <div className="flex items-center gap-4">
              <div className="relative shrink-0 rounded-full grid place-items-center w-[96px] h-[96px] project-management-ring-portfolio-status">
                <div className="rounded-full grid place-items-center u-width-74px_height-74px_background-surface-raised">
                  <div className="text-center">
                    <span className="block font-display font-bold text-[16px] counter-up">126</span>
                    <span className="block text-[9px] u-color-text-tertiary">tasks</span>
                  </div>
                </div>
              </div>
              <ul className="min-w-0 flex-1 space-y-2 text-[11.5px]">
                <li className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium truncate">
                    <span className="size-2 rounded-full shrink-0 u-background-color-success-500" />
                    Development
                  </span>
                  <span className="shrink-0 u-color-text-tertiary">44 · 96h</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium truncate">
                    <span className="size-2 rounded-full shrink-0 u-background-color-danger-500" />
                    QA
                  </span>
                  <span className="shrink-0 u-color-text-tertiary">38 · 104h</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium truncate">
                    <span className="size-2 rounded-full shrink-0 u-background-color-accent-500" />
                    UI/UX
                  </span>
                  <span className="shrink-0 u-color-text-tertiary">26 · 70h</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium truncate">
                    <span className="size-2 rounded-full shrink-0 u-background-color-info-500" />
                    بازاریابی
                  </span>
                  <span className="shrink-0 u-color-text-tertiary">18 · 52h</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-2.5 mt-4">
              <div className="rounded-lg p-2.5 flex items-center gap-2 u-background-surface-sunken">
                <span className="size-2 rounded-full shrink-0 u-background-color-danger-500" />
                <span className="text-[11px]">
                  QA is <strong>overloaded</strong>
                </span>
              </div>
              <div className="rounded-lg p-2.5 flex items-center gap-2 u-background-surface-sunken">
                <span className="size-2 rounded-full shrink-0 u-background-color-success-500" />
                <span className="text-[11px]">
                  Marketing has <strong>headroom</strong>
                </span>
              </div>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-wide mt-4 mb-2 u-color-text-tertiary">
              Hours logged, last 4 weeks
            </p>
            <div className="flex items-end gap-2 h-[44px]">
              <div className="flex-1 rounded-sm h-[62%] bg-[var(--color-primary-300,var(--color-primary-400))]" />
              <div className="flex-1 rounded-sm h-[78%] bg-[var(--color-primary-400)]" />
              <div className="flex-1 rounded-sm u-height-70_background-color-primary-400" />
              <div className="flex-1 rounded-sm u-height-100_background-color-primary-600" />
            </div>
            <div className="flex items-center justify-between mt-1 text-[10px] u-color-text-tertiary">
              <span>Wk 1</span>
              <span>Wk 2</span>
              <span>Wk 3</span>
              <span>Wk 4 · 322h</span>
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-14.jpg"
                  className="size-11 rounded-xl shrink-0"
                  alt="Amelia Hart avatar"
                />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">Amelia Hart</p>
                  <p className="text-[10.5px] u-color-text-tertiary">UI/UX Lead</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3 text-[11px]">
                <span className="u-color-text-tertiary">
                  تکمیل‌شده<span className="font-semibold u-color-text-primary">86</span>
                </span>
                <span className="u-color-text-tertiary">
                  فعلی<span className="font-semibold u-color-text-primary">7</span>
                </span>
                <span className="u-color-text-tertiary">
                  پروژه‌ها<span className="font-semibold u-color-text-primary">4</span>
                </span>
                <span className="u-color-text-tertiary">
                  امتیاز<span className="font-semibold u-color-text-primary">4.9</span>
                </span>
              </div>
              <div className="flex items-center justify-between mt-2.5 text-[11px]">
                <span>بهره‌وری</span>
                <span className="font-semibold">92%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full u-width-92_background-color-danger-500" />
              </div>
              <span className="badge-soft badge-danger !text-[9.5px] mt-2 inline-block">اضافه‌بار</span>
            </div>
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-09.jpg"
                  className="size-11 rounded-xl shrink-0"
                  alt="Rahul Khanna avatar"
                />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">Rahul Khanna</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Backend Engineer</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3 text-[11px]">
                <span className="u-color-text-tertiary">
                  تکمیل‌شده<span className="font-semibold u-color-text-primary">64</span>
                </span>
                <span className="u-color-text-tertiary">
                  فعلی<span className="font-semibold u-color-text-primary">5</span>
                </span>
                <span className="u-color-text-tertiary">
                  پروژه‌ها<span className="font-semibold u-color-text-primary">3</span>
                </span>
                <span className="u-color-text-tertiary">
                  امتیاز<span className="font-semibold u-color-text-primary">4.7</span>
                </span>
              </div>
              <div className="flex items-center justify-between mt-2.5 text-[11px]">
                <span>بهره‌وری</span>
                <span className="font-semibold">78%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full u-width-78_background-color-warning-500" />
              </div>
              <span className="badge-soft badge-success !text-[9.5px] mt-2 inline-block">در دسترس</span>
            </div>
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-21.jpg"
                  className="size-11 rounded-xl shrink-0"
                  alt="Liam Novak avatar"
                />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">Liam Novak</p>
                  <p className="text-[10.5px] u-color-text-tertiary">DevOps Engineer</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3 text-[11px]">
                <span className="u-color-text-tertiary">
                  تکمیل‌شده<span className="font-semibold u-color-text-primary">51</span>
                </span>
                <span className="u-color-text-tertiary">
                  فعلی<span className="font-semibold u-color-text-primary">4</span>
                </span>
                <span className="u-color-text-tertiary">
                  پروژه‌ها<span className="font-semibold u-color-text-primary">3</span>
                </span>
                <span className="u-color-text-tertiary">
                  امتیاز<span className="font-semibold u-color-text-primary">4.6</span>
                </span>
              </div>
              <div className="flex items-center justify-between mt-2.5 text-[11px]">
                <span>بهره‌وری</span>
                <span className="font-semibold">64%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full w-[64%] bg-[var(--color-success-500)]" />
              </div>
              <span className="badge-soft badge-success !text-[9.5px] mt-2 inline-block">در دسترس</span>
            </div>
            <div className="surface-card is-interactive p-4 animate-rise-in">
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-16.jpg"
                  className="size-11 rounded-xl shrink-0"
                  alt="Sofia Fernandez avatar"
                />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">Sofia Fernandez</p>
                  <p className="text-[10.5px] u-color-text-tertiary">QA Lead</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3 text-[11px]">
                <span className="u-color-text-tertiary">
                  تکمیل‌شده<span className="font-semibold u-color-text-primary">73</span>
                </span>
                <span className="u-color-text-tertiary">
                  فعلی<span className="font-semibold u-color-text-primary">9</span>
                </span>
                <span className="u-color-text-tertiary">
                  پروژه‌ها<span className="font-semibold u-color-text-primary">5</span>
                </span>
                <span className="u-color-text-tertiary">
                  امتیاز<span className="font-semibold u-color-text-primary">4.5</span>
                </span>
              </div>
              <div className="flex items-center justify-between mt-2.5 text-[11px]">
                <span>بهره‌وری</span>
                <span className="font-semibold">104%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full w-[100%] bg-[var(--color-danger-600)]" />
              </div>
              <span className="badge-soft badge-danger !text-[9.5px] mt-2 inline-block">اضافه‌بار</span>
            </div>
          </div>
        </div>
        {/* ============ 13. Today's Tasks + 15. Recent Activity ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="font-display font-bold text-[15px]">Today's Tasks</h2>
              <span className="badge-soft badge-info">5 / 8 done</span>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center flex-nowrap gap-3 p-2 rounded-lg u-background-surface-sunken">
                <div className="flex items-center gap-3 w-1/2 min-w-0">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-4 rounded accent-[var(--color-primary-600)] shrink-0"
                  />
                  <span className="min-w-0 text-[12.5px] font-medium line-through truncate u-color-text-tertiary">
                    Review Sprint 18 backlog
                  </span>
                </div>
                <div className="flex items-center justify-end gap-3 w-1/2">
                  <span className="badge-soft badge-danger !text-[9.5px] shrink-0 whitespace-nowrap">زیاد</span>
                  <span className="text-[10.5px] shrink-0 whitespace-nowrap u-color-text-tertiary">Amelia · 9:00a</span>
                </div>
              </li>
              <li className="flex items-center flex-nowrap gap-3 p-2 rounded-lg u-background-surface-sunken">
                <div className="flex items-center gap-3 w-1/2 min-w-0">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-4 rounded accent-[var(--color-primary-600)] shrink-0"
                  />
                  <span className="min-w-0 text-[12.5px] font-medium line-through truncate u-color-text-tertiary">
                    Deploy API v2.3 to staging
                  </span>
                </div>
                <div className="flex items-center justify-end gap-3 w-1/2">
                  <span className="badge-soft badge-warning !text-[9.5px] shrink-0 whitespace-nowrap">متوسط</span>
                  <span className="text-[10.5px] shrink-0 whitespace-nowrap u-color-text-tertiary">Rahul · 10:30a</span>
                </div>
              </li>
              <li className="flex items-center flex-nowrap gap-3 p-2 rounded-lg u-background-surface-sunken">
                <div className="flex items-center gap-3 w-1/2 min-w-0">
                  <input type="checkbox" className="size-4 rounded accent-[var(--color-primary-600)] shrink-0" />
                  <span className="min-w-0 text-[12.5px] font-medium truncate">
                    Fix authentication bug — SSO redirect
                  </span>
                </div>
                <div className="flex items-center justify-end gap-3 w-1/2">
                  <span className="badge-soft badge-danger !text-[9.5px] shrink-0 whitespace-nowrap">بحرانی</span>
                  <span className="text-[10.5px] shrink-0 whitespace-nowrap u-color-text-tertiary">
                    Liam · In progress
                  </span>
                </div>
              </li>
              <li className="flex items-center flex-nowrap gap-3 p-2 rounded-lg u-background-surface-sunken">
                <div className="flex items-center gap-3 w-1/2 min-w-0">
                  <input type="checkbox" className="size-4 rounded accent-[var(--color-primary-600)] shrink-0" />
                  <span className="min-w-0 text-[12.5px] font-medium truncate">
                    Design updated dashboard components
                  </span>
                </div>
                <div className="flex items-center justify-end gap-3 w-1/2">
                  <span className="badge-soft badge-warning !text-[9.5px] shrink-0 whitespace-nowrap">متوسط</span>
                  <span className="text-[10.5px] shrink-0 whitespace-nowrap u-color-text-tertiary">Maya · 60%</span>
                </div>
              </li>
              <li className="flex items-center flex-nowrap gap-3 p-2 rounded-lg u-background-surface-sunken">
                <div className="flex items-center gap-3 w-1/2 min-w-0">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-4 rounded accent-[var(--color-primary-600)] shrink-0"
                  />
                  <span className="min-w-0 text-[12.5px] font-medium line-through truncate u-color-text-tertiary">
                    Client meeting — Nimbus Retail
                  </span>
                </div>
                <div className="flex items-center justify-end gap-3 w-1/2">
                  <span className="badge-soft badge-neutral !text-[9.5px] shrink-0 whitespace-nowrap">کم</span>
                  <span className="text-[10.5px] shrink-0 whitespace-nowrap u-color-text-tertiary">David · 11:00a</span>
                </div>
              </li>
              <li className="flex items-center flex-nowrap gap-3 p-2 rounded-lg u-background-surface-sunken">
                <div className="flex items-center gap-3 w-1/2 min-w-0">
                  <input type="checkbox" className="size-4 rounded accent-[var(--color-primary-600)] shrink-0" />
                  <span className="min-w-0 text-[12.5px] font-medium truncate">Prepare Q3 delivery documentation</span>
                </div>
                <div className="flex items-center justify-end gap-3 w-1/2">
                  <span className="badge-soft badge-neutral !text-[9.5px] shrink-0 whitespace-nowrap">کم</span>
                  <span className="text-[10.5px] shrink-0 whitespace-nowrap u-color-text-tertiary">David · 30%</span>
                </div>
              </li>
              <li className="flex items-center flex-nowrap gap-3 p-2 rounded-lg u-background-surface-sunken">
                <div className="flex items-center gap-3 w-1/2 min-w-0">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-4 rounded accent-[var(--color-primary-600)] shrink-0"
                  />
                  <span className="min-w-0 text-[12.5px] font-medium line-through truncate u-color-text-tertiary">
                    Code review — PR #482 cart service
                  </span>
                </div>
                <div className="flex items-center justify-end gap-3 w-1/2">
                  <span className="badge-soft badge-warning !text-[9.5px] shrink-0 whitespace-nowrap">متوسط</span>
                  <span className="text-[10.5px] shrink-0 whitespace-nowrap u-color-text-tertiary">Liam · 2:00p</span>
                </div>
              </li>
              <li className="flex items-center flex-nowrap gap-3 p-2 rounded-lg u-background-surface-sunken">
                <div className="flex items-center gap-3 w-1/2 min-w-0">
                  <input type="checkbox" className="size-4 rounded accent-[var(--color-primary-600)] shrink-0" />
                  <span className="min-w-0 text-[12.5px] font-medium truncate">
                    Database optimization — loyalty points
                  </span>
                </div>
                <div className="flex items-center justify-end gap-3 w-1/2">
                  <span className="badge-soft badge-warning !text-[9.5px] shrink-0 whitespace-nowrap">متوسط</span>
                  <span className="text-[10.5px] shrink-0 whitespace-nowrap u-color-text-tertiary">Priya · 20%</span>
                </div>
              </li>
              <li className="flex items-center flex-nowrap gap-3 p-2 rounded-lg u-background-surface-sunken">
                <div className="flex items-center gap-3 w-1/2 min-w-0">
                  <input type="checkbox" className="size-4 rounded accent-[var(--color-primary-600)] shrink-0" />
                  <span className="min-w-0 text-[12.5px] font-medium truncate">
                    API rate limiting — checkout endpoint
                  </span>
                </div>
                <div className="flex items-center justify-end gap-3 w-1/2">
                  <span className="badge-soft badge-danger !text-[9.5px] shrink-0 whitespace-nowrap">زیاد</span>
                  <span className="text-[10.5px] shrink-0 whitespace-nowrap u-color-text-tertiary">Noah · 10%</span>
                </div>
              </li>
            </ul>
          </div>
          {/* ============ 15. Recent Activity ============ */}
          <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
            <h2 className="font-display font-bold text-[15px] mb-4">فعالیت‌های اخیر</h2>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-full shrink-0 badge-solid-success mt-0.5">
                  <i className="icon-check text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11.5px]">
                    <span className="font-semibold">Amelia Hart</span> completed task "Design empty-state illustrations"
                  </p>
                  <p className="text-[10px] mt-0.5 u-color-text-tertiary">12 min ago</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-full shrink-0 badge-solid-danger mt-0.5">
                  <i className="icon-bug text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11.5px]">
                    <span className="font-semibold">Sofia Fernandez</span> fixed bug "Payment webhook retry loop"
                  </p>
                  <p className="text-[10px] mt-0.5 u-color-text-tertiary">30 min ago</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-full shrink-0 badge-solid-primary mt-0.5">
                  <i className="icon-rocket text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11.5px]">
                    <span className="font-semibold">Rahul Khanna</span> started Sprint 19 — Loyalty Rewards
                  </p>
                  <p className="text-[10px] mt-0.5 u-color-text-tertiary">45 min ago</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-full shrink-0 badge-solid-info mt-0.5">
                  <i className="icon-upload-cloud text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11.5px]">
                    <span className="font-semibold">Liam Novak</span> deployment to production succeeded
                  </p>
                  <p className="text-[10px] mt-0.5 u-color-text-tertiary">1h ago</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-full shrink-0 badge-solid-accent mt-0.5">
                  <i className="icon-folder-plus text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11.5px]">
                    <span className="font-semibold">Maya Serrano</span> created project "Loyalty Rewards Engine"
                  </p>
                  <p className="text-[10px] mt-0.5 u-color-text-tertiary">2h ago</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-full shrink-0 badge-solid-success mt-0.5">
                  <i className="icon-thumbs-up text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11.5px]">
                    <span className="font-semibold">Jordan B. (client)</span> approved checkout redesign preview
                  </p>
                  <p className="text-[10px] mt-0.5 u-color-text-tertiary">3h ago</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-full shrink-0 badge-solid-warning mt-0.5">
                  <i className="icon-git-merge text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11.5px]">
                    <span className="font-semibold">Liam Novak</span> merged PR #482 — cart-service-v2
                  </p>
                  <p className="text-[10px] mt-0.5 u-color-text-tertiary">4h ago</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="grid place-items-center size-7 rounded-full shrink-0 badge-solid-info mt-0.5">
                  <i className="icon-users text-[12px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11.5px]">Team meeting "Q3 delivery review" completed</p>
                  <p className="text-[10px] mt-0.5 u-color-text-tertiary">دیروز</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        {/* ============ 18. Client Requests ============ */}
        <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="font-display font-bold text-[15px]">Client Requests</h2>
            <span className="badge-soft badge-info">4 pending</span>
          </div>
          <div className="overflow-x-auto scroll-thin -mx-1">
            <table className="w-full min-w-[880px] text-[12px]">
              <thead>
                <tr className="text-left u-color-text-tertiary">
                  <th className="font-medium pb-2" scope="col">
                    Client
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    Project
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    Request
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    اولویت
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    Assigned To
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    Deadline
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    Approval
                  </th>
                  <th className="font-medium pb-2" scope="col">
                    وضعیت
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2.5 font-medium">Nimbus Retail</td>
                  <td className="py-2.5">Nimbus Checkout</td>
                  <td className="py-2.5">Add Apple Pay support</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-warning !text-[9.5px]">متوسط</span>
                  </td>
                  <td className="py-2.5">Amelia Hart</td>
                  <td className="py-2.5">Aug 08</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-success !text-[9.5px]">تأییدشده</span>
                  </td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-info !text-[9.5px]">در حال انجام</span>
                  </td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2.5 font-medium">Orion Partners</td>
                  <td className="py-2.5">Orion Mobile App</td>
                  <td className="py-2.5">Add biometric login</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-danger !text-[9.5px]">زیاد</span>
                  </td>
                  <td className="py-2.5">Liam Novak</td>
                  <td className="py-2.5">Jul 30</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-warning !text-[9.5px]">در انتظار</span>
                  </td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-warning !text-[9.5px]">بررسی</span>
                  </td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2.5 font-medium">Helios Group</td>
                  <td className="py-2.5">Helios Rebrand</td>
                  <td className="py-2.5">Extend QA sandbox window</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-danger !text-[9.5px]">بحرانی</span>
                  </td>
                  <td className="py-2.5">Sofia Fernandez</td>
                  <td className="py-2.5">Jul 24</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-warning !text-[9.5px]">در انتظار</span>
                  </td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-danger !text-[9.5px]">ارجاع‌شده</span>
                  </td>
                </tr>
                <tr className="border-t u-border-color-border-subtle">
                  <td className="py-2.5 font-medium">Vega Holdings</td>
                  <td className="py-2.5">Vega Partner Portal</td>
                  <td className="py-2.5">Add SSO for enterprise clients</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-neutral !text-[9.5px]">کم</span>
                  </td>
                  <td className="py-2.5">Rahul Khanna</td>
                  <td className="py-2.5">Sep 15</td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-neutral !text-[9.5px]">Not Submitted</span>
                  </td>
                  <td className="py-2.5">
                    <span className="badge-soft badge-neutral !text-[9.5px]">Planning</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* ============ Sprint Board (Kanban Strip) ============ */}
        <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">Sprint 24 — Board</h2>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                Nimbus Checkout Redesign · ends in 4 days · drag cards between columns
              </p>
            </div>
            <span className="badge-soft badge-info">32 tasks</span>
          </div>
          <div className="overflow-x-auto scroll-thin -mx-1 pb-1">
            <div className="flex items-start gap-4 px-1 min-w-[980px]">
              {sprintBoard.columns.map((column) => (
                <div key={column.stage} className="flex-1 min-w-[230px] kanban-col">
                  <div className="flex items-center justify-between mb-2.5 px-0.5">
                    <span className="flex items-center gap-1.5 text-[12px] font-semibold">
                      <span className={`size-2 rounded-full ${stageDot[column.stage]}`} />
                      {column.stage}
                    </span>
                    <span className="text-[10.5px] font-semibold kanban-count u-color-text-tertiary">
                      {column.cards.length}
                    </span>
                  </div>
                  <div
                    {...sprintBoard.getListProps(column.stage)}
                    className={`space-y-2.5 kanban-list${sprintBoard.isDropTarget(column.stage) ? " is-drop-target" : ""}`}
                  >
                    {column.cards.map(renderTaskCard)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <ProjectManagementModal taskOpen={taskOpen} onTaskClose={() => setTaskOpen(false)} />
    </>
  );
};

export default ProjectManagement;
