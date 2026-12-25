import { useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import flatpickr from "flatpickr";
import { HSOverlay } from "../../utils/preline";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import DateRangeButton from "../../components/date-range-picker/DateRangeButton";
import Select from "../../components/select/Select";
import TodoModal, { type TaskFormValues, type TaskPriority, type TaskStatus } from "./modals/todoModal";

type Category = "Social" | "Research" | "Web Design" | "Reminder";

type Task = {
  id: number;
  title: string;
  priority: TaskPriority;
  status: TaskStatus;
  // "20 Jun 2025", as shown in the table.
  created: string;
  updated: string;
  progress: number;
  // Only used by the sidebar's Categories filter (the table has no column for it).
  category?: Category;
  due?: string;
  description?: string;
  assignee?: string;
};

const TASKS: Task[] = [
  {
    id: 1,
    title: "Update calendar and schedule",
    priority: "Low",
    created: "20 Jun 2025",
    status: "In Progress",
    updated: "25 Jun 2025",
    progress: 80,
    category: "Reminder",
  },
  {
    id: 2,
    title: "Finalize project proposal",
    priority: "Medium",
    created: "15 Jun 2025",
    status: "On Hold",
    updated: "20 Jun 2025",
    progress: 60,
    category: "Research",
  },
  {
    id: 3,
    title: "Submit to supervisor by EOD",
    priority: "Low",
    created: "02 Jun 2025",
    status: "Pending",
    updated: "07 Jun 2025",
    progress: 50,
    category: "Reminder",
  },
  {
    id: 4,
    title: "Prepare presentation slides",
    priority: "High",
    created: "24 May 2025",
    status: "Completed",
    updated: "30 May 2025",
    progress: 100,
    category: "Web Design",
  },
  {
    id: 5,
    title: "Check and respond to emails",
    priority: "Low",
    created: "18 May 2025",
    status: "Pending",
    updated: "25 May 2025",
    progress: 55,
    category: "Social",
  },
  {
    id: 6,
    title: "Daily admin tasks organized",
    priority: "Medium",
    created: "13 May 2025",
    status: "In Progress",
    updated: "18 May 2025",
    progress: 70,
    category: "Social",
  },
  {
    id: 7,
    title: "Verify insurance eligibility",
    priority: "High",
    created: "25 Apr 2025",
    status: "Completed",
    updated: "27 Apr 2025",
    progress: 80,
    category: "Research",
  },
  {
    id: 8,
    title: "Send lab results to patient portal",
    priority: "Low",
    created: "17 Apr 2025",
    status: "Pending",
    updated: "20 Apr 2025",
    progress: 50,
    category: "Web Design",
  },
  {
    id: 9,
    title: "Keep tasks clear and specific",
    priority: "Medium",
    created: "01 Mar 2025",
    status: "Completed",
    updated: "05 Mar 2025",
    progress: 100,
    category: "Research",
  },
  {
    id: 10,
    title: "Use reminders for anything time",
    priority: "High",
    created: "21 Mar 2025",
    status: "In Progress",
    updated: "25 Mar 2025",
    progress: 40,
    category: "Reminder",
  },
];

const PRIORITY_BADGE: Record<TaskPriority, string> = {
  Low: "badge-success",
  Medium: "badge-warning",
  High: "badge-danger",
};
const STATUS_BADGE: Record<TaskStatus, string> = {
  Pending: "badge-warning",
  "In Progress": "badge-info",
  Completed: "badge-success",
  "On Hold": "badge-neutral",
};
const PRIORITY_RANK: Record<TaskPriority, number> = { Low: 0, Medium: 1, High: 2 };

type Filter = "All" | "Starred" | "Trash" | TaskPriority | Category;
type Sort = "A - Z" | "Z - A" | "Newest" | "Oldest" | "High" | "Low";

const FOLDERS: { name: "Starred" | "Trash"; icon: string }[] = [
  { name: "Starred", icon: "icon-star" },
  { name: "Trash", icon: "icon-trash-2" },
];
const FILTER_GROUPS: { title: string; items: { name: TaskPriority | Category; dot: string }[] }[] = [
  {
    title: "Priority",
    items: [
      { name: "Low", dot: "u-background-color-success-500" },
      { name: "Medium", dot: "u-background-color-warning-500" },
      { name: "High", dot: "u-background-color-danger-500" },
    ],
  },
  {
    title: "Categories",
    items: [
      { name: "Social", dot: "u-background-color-accent-500" },
      { name: "Research", dot: "u-background-color-info-500" },
      { name: "Web Design", dot: "u-background-color-accent-500" },
      { name: "Reminder", dot: "u-background-color-danger-500" },
    ],
  },
];
// Static (all rows fit on one page).
const PAGE_SIZE_OPTIONS = ["10 / Page", "25 / Page", "50 / Page", "100 / Page"].map((value) => ({
  value,
  label: value,
}));
const SORTS: Sort[] = ["A - Z", "Z - A", "Newest", "Oldest", "High", "Low"];

const TABLE_DATE_FORMAT = "d M Y";
const toTime = (date: string) => flatpickr.parseDate(date, TABLE_DATE_FORMAT)?.getTime() ?? 0;
const today = () => flatpickr.formatDate(new Date(), TABLE_DATE_FORMAT);

const compareTasks: Record<Sort, (a: Task, b: Task) => number> = {
  "A - Z": (a, b) => a.title.localeCompare(b.title),
  "Z - A": (a, b) => b.title.localeCompare(a.title),
  Newest: (a, b) => toTime(b.created) - toTime(a.created),
  Oldest: (a, b) => toTime(a.created) - toTime(b.created),
  High: (a, b) => PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority],
  Low: (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority],
};

const SIDEBAR_ITEM = "flex items-center gap-2 px-3 py-2 rounded-lg text-[12.5px]";
const itemTone = (active: boolean) =>
  active ? "font-semibold u-background-surface-sunken_color-color-primary-600" : "u-color-text-secondary";
const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";

// The ring's circumference is 2π·14 ≈ 88, so the dash length is 0.88 per percent.
const ringDash = (progress: number) => `${Number((progress * 0.88).toFixed(1))} 100`;

const toTask = (values: TaskFormValues) => ({
  title: values.title.trim(),
  status: values.status as TaskStatus,
  priority: values.priority as TaskPriority,
  created: values.created,
  due: values.due,
  description: values.description.trim(),
  assignee: values.assignee,
});

const Todo = () => {
  const [tasks, setTasks] = useState(TASKS);
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<Sort | null>(null);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [editing, setEditing] = useState<{ key: number; id: number; values: TaskFormValues } | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const query = search.trim().toLowerCase();
  const visible = tasks.filter((task) => {
    if (query && !task.title.toLowerCase().includes(query)) return false;
    if (filter === "All") return true;
    if (filter === "Starred" || filter === "Trash") return false;
    return task.priority === filter || task.category === filter;
  });
  if (sort) visible.sort(compareTasks[sort]);

  const inProgress = tasks.filter((task) => task.status === "In Progress").length;
  const completed = tasks.filter((task) => task.status === "Completed").length;

  const selectFilter = (next: Filter) => (event: MouseEvent) => {
    event.preventDefault();
    setFilter(next);
  };

  const openEdit = (task: Task) => (event: MouseEvent) => {
    event.preventDefault();
    setEditing({
      key: Date.now(),
      id: task.id,
      values: {
        title: task.title,
        status: task.status,
        priority: task.priority,
        created: task.created,
        due: task.due ?? "",
        description: task.description ?? "",
        assignee: task.assignee ?? "",
      },
    });
    HSOverlay.open("#todo-edit-modal");
  };

  const askDelete = (task: Task) => (event: MouseEvent) => {
    event.preventDefault();
    setDeletingId(task.id);
    HSOverlay.open("#todo-delete-modal");
  };

  const confirmDelete = () => {
    setTasks((list) => list.filter((task) => task.id !== deletingId));
    setDeletingId(null);
    HSOverlay.close("#todo-delete-modal");
  };

  const createTask = (values: TaskFormValues) => {
    const task = toTask(values);
    setTasks((list) => [
      {
        id: Math.max(0, ...list.map((item) => item.id)) + 1,
        ...task,
        updated: today(),
        progress: task.status === "Completed" ? 100 : 0,
      },
      ...list,
    ]);
    HSOverlay.close("#todo-add-modal");
  };

  const saveTask = (values: TaskFormValues) => {
    if (!editing) return;
    const changes = toTask(values);
    setTasks((list) =>
      list.map((task) =>
        task.id === editing.id
          ? {
              ...task,
              ...changes,
              updated: today(),
              progress: changes.status === "Completed" ? 100 : task.progress,
            }
          : task,
      ),
    );
    HSOverlay.close("#todo-edit-modal");
  };

  return (
    <>
      <Breadcrumb title="کارها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title Area ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">کارها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              {`${tasks.length} tasks · ${inProgress} in progress · ${completed} completed`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-primary !text-[12.5px]" data-hs-overlay="#todo-add-modal">
              <i className="icon-plus text-[13px]" />
              Add Task
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* ============ Sidebar ============ */}
          <div className="lg:col-span-3">
            <div className="surface-card p-4">
              <div className="space-y-1 mb-4">
                <Link
                  to="#"
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[12.5px] ${itemTone(filter === "All")}`}
                  aria-current={filter === "All" || undefined}
                  onClick={selectFilter("All")}
                >
                  <span className="inline-flex items-center gap-2">
                    <i className="icon-list-checks text-[14px]" />
                    All Tasks
                  </span>
                  <span className="badge-soft badge-danger !text-[10px] !py-0 !px-1.5">6</span>
                </Link>
                {FOLDERS.map((folder) => (
                  <Link
                    key={folder.name}
                    to="#"
                    className={`${SIDEBAR_ITEM} ${itemTone(filter === folder.name)}`}
                    aria-current={filter === folder.name || undefined}
                    onClick={selectFilter(folder.name)}
                  >
                    <i className={`${folder.icon} text-[14px]`} />
                    {folder.name}
                  </Link>
                ))}
              </div>
              {FILTER_GROUPS.map((group, index) => {
                const isCollapsed = !!collapsed[group.title];
                return (
                  <div
                    key={group.title}
                    className={`${index === 0 ? "mb-4 " : ""}pt-3 border-t u-border-color-border-subtle`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                        {group.title}
                      </p>
                      <button
                        type="button"
                        className="header-icon-btn !size-6"
                        aria-label={isCollapsed ? "Expand" : "Collapse"}
                        aria-expanded={!isCollapsed}
                        onClick={() => setCollapsed((state) => ({ ...state, [group.title]: !isCollapsed }))}
                      >
                        <i className={`icon-chevron-down text-[12px]${isCollapsed ? " -rotate-90" : ""}`} />
                      </button>
                    </div>
                    <div className={`space-y-1${isCollapsed ? " hidden" : ""}`}>
                      {group.items.map((item) => (
                        <Link
                          key={item.name}
                          to="#"
                          className={`${SIDEBAR_ITEM} ${itemTone(filter === item.name)}`}
                          aria-current={filter === item.name || undefined}
                          onClick={selectFilter(item.name)}
                        >
                          <span className={`size-2 rounded-full ${item.dot}`} />
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* ============ Task List ============ */}
          <div className="lg:col-span-9 space-y-4">
            {/* Toolbar */}
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="relative w-64">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
                  <input
                    type="text"
                    placeholder="جستجو"
                    aria-label="Search tasks"
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <div className="flex items-center flex-wrap gap-2">
                  <DateRangeButton label="Jan 1 – Jan 20" />
                  <div className="hs-dropdown [--placement:bottom-end] relative">
                    <button
                      type="button"
                      className="hs-dropdown-toggle btn btn-outline !text-[12.5px]"
                      aria-haspopup="menu"
                      aria-expanded="false"
                    >
                      <i className="icon-arrow-up-down text-[13px]" />
                      Sort By <i className="icon-chevron-down text-[11px]" />
                    </button>
                    <div
                      className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      {SORTS.map((option) => (
                        <Link
                          key={option}
                          to="#"
                          className="flex items-center px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                          aria-current={sort === option || undefined}
                          onClick={(event: MouseEvent) => {
                            event.preventDefault();
                            setSort(option);
                          }}
                        >
                          {option}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Task table */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[900px]">
                  <thead>
                    <tr>
                      <th scope="col">Task Title</th>
                      <th scope="col">اولویت</th>
                      <th scope="col">Created Date</th>
                      <th scope="col">وضعیت</th>
                      <th scope="col">Updated Date</th>
                      <th scope="col">پیشرفت</th>
                      <th className="w-10" scope="col" />
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((task) => (
                      <tr key={task.id}>
                        <td className="font-medium">{task.title}</td>
                        <td>
                          <span className={`badge-soft ${PRIORITY_BADGE[task.priority]}`}>{task.priority}</span>
                        </td>
                        <td className="u-color-text-tertiary">{task.created}</td>
                        <td>
                          <span className={`badge-soft ${STATUS_BADGE[task.status]}`}>{task.status}</span>
                        </td>
                        <td className="u-color-text-tertiary">{task.updated}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="relative size-8 shrink-0">
                              <svg className="size-8 -rotate-90" viewBox="0 0 36 36">
                                <circle
                                  cx={18}
                                  cy={18}
                                  r={14}
                                  fill="none"
                                  stroke="var(--border-subtle)"
                                  strokeWidth={3}
                                />
                                <circle
                                  cx={18}
                                  cy={18}
                                  r={14}
                                  fill="none"
                                  stroke={
                                    task.status === "Completed"
                                      ? "var(--color-success-500)"
                                      : "var(--color-warning-500)"
                                  }
                                  strokeWidth={3}
                                  strokeDasharray={ringDash(task.progress)}
                                  strokeLinecap="round"
                                />
                              </svg>
                            </div>
                            <span className="text-[11px] font-semibold">{`${task.progress}%`}</span>
                          </div>
                        </td>
                        <td>
                          <div className="hs-dropdown [--placement:bottom-end] relative">
                            <button
                              type="button"
                              className="hs-dropdown-toggle header-icon-btn !size-8"
                              aria-haspopup="menu"
                              aria-expanded="false"
                              aria-label="گزینه‌های بیشتر"
                            >
                              <i className="icon-more-vertical text-[15px]" />
                            </button>
                            <div
                              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                              role="menu"
                              aria-orientation="vertical"
                            >
                              <Link to="#" className={MENU_ITEM} onClick={openEdit(task)}>
                                <i className="icon-edit text-[13px]" />
                                ویرایش
                              </Link>
                              <Link
                                to="#"
                                className={`${MENU_ITEM} u-color-color-danger-600`}
                                onClick={askDelete(task)}
                              >
                                <i className="icon-trash-2 text-[13px]" />
                                حذف
                              </Link>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {visible.length === 0 && (
                      <tr>
                        <td colSpan={7}>
                          <div className="flex flex-col items-center justify-center text-center py-16 px-4">
                            <span className="grid place-items-center size-14 rounded-full mb-3 u-background-surface-sunken text-[var(--text-tertiary)]">
                              <i className="icon-list-checks text-[22px]" />
                            </span>
                            <p className="font-display font-bold text-[14px]">No tasks here</p>
                            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                              {query ? "No tasks match your search." : "There are no tasks in this view."}
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              {/* Pagination */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 border-t u-border-color-border-subtle">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] u-color-text-tertiary">Showing</span>
                  <Select
                    aria-label="Rows per page"
                    options={PAGE_SIZE_OPTIONS}
                    defaultValue="10 / Page"
                    isSearchable={false}
                  />
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="grid place-items-center size-8 rounded-lg text-[12px] font-semibold u-background-color-primary-600_color-fff"
                  >
                    1
                  </button>
                  <button type="button" className="header-icon-btn !size-8 text-[12px] font-semibold">
                    2
                  </button>
                  <button type="button" className="header-icon-btn !size-8 text-[12px] font-semibold">
                    3
                  </button>
                  <button type="button" className="header-icon-btn !size-8" aria-label="قبلی">
                    <i className="icon-chevron-left text-[14px]" />
                  </button>
                  <button type="button" className="header-icon-btn !size-8" aria-label="بعدی">
                    <i className="icon-chevron-right text-[14px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <TodoModal editing={editing} onCreate={createTask} onSave={saveTask} onConfirmDelete={confirmDelete} />
    </>
  );
};

export default Todo;
