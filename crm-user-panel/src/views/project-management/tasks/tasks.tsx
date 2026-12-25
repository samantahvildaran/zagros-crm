import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DateRangePicker from "../../../components/date-range-picker/DateRangePicker";
import type { DateRange } from "../../../components/date-range-picker/rangePresets";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import {
  matchesGroup,
  matchesSelect,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import Select from "../../../components/select/Select";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  ASSIGNEE_FILTER_OPTIONS,
  ASSIGNEE_OPTIONS,
  parseDue,
  PROJECT_FILTER_OPTIONS,
  STATUS_OPTIONS,
  STATUS_STYLES,
  TASK_ACTIONS,
  TASK_FILTERS,
  TASKS,
  type Task,
  type TaskAction,
} from "./tasksData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const BULK_BUTTON = "btn btn-outline !text-[12px] !py-1.5";

const matchesDrawer = (task: Task, values: FilterValues | null) =>
  !values ||
  (matchesGroup(values.checks.Status, task.status) &&
    matchesGroup(values.checks.Priority, task.priority.label) &&
    matchesSelect(values.selects.project, "All Projects", task.project) &&
    matchesSelect(values.selects.assignee, "All Assignees", task.assignee.name));

const inRange = (range: DateRange | null, due: string) => {
  if (!range) return true;
  const date = parseDue(due).getTime();
  const [start, end] = range;
  const last = new Date(end);
  last.setHours(23, 59, 59, 999);
  return date >= start.getTime() && date <= last.getTime();
};

// The toolbar range picker starts on this range.
const DEFAULT_RANGE: DateRange = [new Date(2026, 6, 1), new Date(2026, 6, 31)];

const Tasks = () => {
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [assigneeFilter, setAssigneeFilter] = useState("Assignee: All");
  // Tasks are filtered by due date only once a range is picked.
  const [dateRange, setDateRange] = useState<DateRange | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(TASK_FILTERS);

  const matchesToolbar = (task: Task) =>
    matchesSelect(statusFilter, "All Statuses", task.status) &&
    matchesSelect(assigneeFilter, "Assignee: All", task.assignee.name) &&
    inRange(dateRange, task.due);
  const visible = tasks.filter((task) => matchesToolbar(task) && matchesDrawer(task, filters.applied));
  const draftCount = tasks.filter((task) => matchesToolbar(task) && matchesDrawer(task, filters.values)).length;
  const selection = useRowSelection(
    visible.map((task) => task.id),
    tasks.map((task) => task.id),
  );

  const applyAction = (kind: TaskAction, ids: number[]) => {
    if (kind === "delete") setTasks((current) => current.filter((task) => !ids.includes(task.id)));
    if (kind === "done")
      setTasks((current) =>
        current.map((task) =>
          ids.includes(task.id) ? { ...task, status: "Done", subtasks: [task.subtasks[1], task.subtasks[1]] } : task,
        ),
      );
    // Reassign has no member to choose in its dialog, so confirming leaves the task as it is.
  };

  const openAction = (kind: TaskAction, ids: number[], bulk = false) => {
    const { titleBulk, ...copy } = TASK_ACTIONS[kind];
    setAction({
      ...copy,
      title: bulk ? titleBulk : copy.title,
      message: bulk ? `This will apply to ${ids.length} selected item(s).` : copy.message,
      onConfirm: () => {
        applyAction(kind, ids);
        if (bulk) selection.clear();
      },
    });
  };

  return (
    <>
      <Breadcrumb title="وظایف" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">وظایف</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">312 tasks across 18 active projects</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setImportOpen(true)}>
              <i className="icon-file-up text-[13px]" />
              ورود اطلاعات
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.tasksAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Task
            </Link>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="وضعیت"
              options={STATUS_OPTIONS}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "All Statuses")}
            />
            <Select
              aria-label="مسئول"
              options={ASSIGNEE_OPTIONS}
              value={assigneeFilter}
              onChange={(value) => setAssigneeFilter(value ?? "Assignee: All")}
            />
            <DateRangePicker
              aria-label="Due date range"
              placeholder="Select due date range"
              className="btn btn-outline !text-[12.5px] cursor-pointer focus:!outline-none focus:!shadow-none focus-visible:!outline-none focus-visible:!shadow-none u-width-auto_min-width-190px_box-shadow-none"
              defaultValue={DEFAULT_RANGE}
              onChange={setDateRange}
            />
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDrawerOpen(true)}>
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
              )}
            </button>
            <label className="flex items-center gap-2 text-[12.5px] font-medium ms-auto px-1">
              <input
                type="checkbox"
                className="size-4 rounded u-accent-color-color-primary-600"
                checked={selection.allSelected}
                onChange={selection.toggleAll}
              />
              انتخاب همه
            </label>
          </div>
        </div>

        {/* ============ Bulk Actions Bar (hidden until rows selected) ============ */}
        <div className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}>
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> tasks selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className={BULK_BUTTON}
                onClick={() => openAction("done", selection.selectedIds, true)}
              >
                <i className="icon-badge-check text-[12px]" />
                Mark Done
              </button>
              <button
                type="button"
                className={BULK_BUTTON}
                onClick={() => openAction("reassign", selection.selectedIds, true)}
              >
                <i className="icon-user-plus text-[12px]" />
                Reassign
              </button>
              <button type="button" className={BULK_BUTTON} onClick={() => setExportOpen(true)}>
                <i className="icon-file-down text-[12px]" />
                خروجی
              </button>
              <button
                type="button"
                className={`${BULK_BUTTON} u-color-color-danger-600_border-color-color-danger-200`}
                onClick={() => openAction("delete", selection.selectedIds, true)}
              >
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>

        {/* ============ Task Cards ============ */}
        <h2 className="text-[15px] font-display font-bold">Task List</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {visible.map((task) => {
            const style = STATUS_STYLES[task.status];
            return (
              <div key={task.id} className="surface-card !p-0 overflow-hidden relative">
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <label className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600 shrink-0"
                        aria-label={`Select ${task.title}`}
                        checked={selection.isSelected(task.id)}
                        onChange={() => selection.toggle(task.id)}
                      />
                      <span className={`icon-chip ${style.chip} size-9 shrink-0`}>
                        <i className={`${style.icon} text-[16px] leading-none`} />
                      </span>
                    </label>
                    <span className={`badge-soft ${style.badge} shrink-0`}>{task.status}</span>
                  </div>
                  <p className={`text-[14px] font-display font-bold mt-2.5${style.title}`}>{task.title}</p>
                  <Link
                    to={all_routes.projectManagement}
                    className="flex items-center gap-1 text-[11.5px] mt-0.5 u-color-color-primary-600 hover:underline"
                  >
                    <i className="icon-folder-kanban text-[10px]" />
                    {task.project}
                  </Link>
                  <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                    {task.tags.map((tag) => (
                      <span key={tag.label} className={`badge-soft ${tag.badge} !text-[10px]`}>
                        {tag.label}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-3.5 pt-3.5 border-t u-border-color-border-subtle text-[11px] u-color-text-tertiary">
                    <span className={`badge-soft ${task.priority.badge} !text-[10px]`}>
                      <i className="icon-flag text-[9px]" />
                      {task.priority.label}
                    </span>
                    <span className={`flex items-center gap-1${style.subtasks}`}>
                      <i className="icon-list-checks text-[12px]" />
                      {task.subtasks[0]}/{task.subtasks[1]}
                    </span>
                    <span className="flex items-center gap-1">
                      <i className="icon-message-circle text-[12px]" />
                      {task.comments}
                    </span>
                    <span className="flex items-center gap-1">
                      <i className="icon-paperclip text-[12px]" />
                      {task.attachments}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="flex items-center gap-2 text-[12px] font-medium">
                      <ImageWithBasePath
                        src={`assets/img/avatar/${task.assignee.avatar}.jpg`}
                        className="size-7 rounded-full"
                        alt={`${task.assignee.name} profile photo`}
                      />
                      {task.assignee.name}
                    </span>
                    <span className={`flex items-center gap-1 text-[11.5px] ${style.due}`}>
                      <i className="icon-calendar text-[12px]" />
                      {task.due}
                    </span>
                  </div>
                </div>
                <div className="px-4 py-2.5 flex items-center justify-between u-background-surface-sunken">
                  <div className="flex items-center gap-1">
                    <Link
                      to={all_routes.taskDetails}
                      className="header-icon-btn !size-8"
                      title="مشاهده"
                      aria-label="مشاهده"
                    >
                      <i className="icon-eye text-[13px]" />
                    </Link>
                    <Link to={all_routes.tasksAdd} className="header-icon-btn !size-8" title="ویرایش" aria-label="ویرایش">
                      <i className="icon-edit text-[13px]" />
                    </Link>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline !text-[11px] !py-1 text-[var(--color-success-600)] border-[var(--color-success-200)]"
                    onClick={() => openAction("done", [task.id])}
                  >
                    <i className="icon-check text-[11px]" />
                    Complete
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ============ Empty State ============ */}
        <div
          className={`${visible.length === 0 ? "flex" : "hidden"} surface-card p-10 flex-col items-center text-center`}
        >
          <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken">
            <i className="icon-inbox text-[24px] u-color-text-tertiary" />
          </span>
          <h3 className="font-display font-bold text-[15px]">No tasks found</h3>
          <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
            Try adjusting your search or filters, or add your first task to get started.
          </p>
          <Link to={all_routes.tasksAdd} className="btn btn-primary !text-[12.5px] mt-4">
            <i className="icon-plus text-[13px]" />
            Add Task
          </Link>
        </div>
      </main>

      <FilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} filters={filters} resultCount={draftCount}>
        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-toggle-right text-[12px]" />
            وضعیت
          </p>
          <div className="grid grid-cols-2 gap-2">
            {TASK_FILTERS.checks.Status.options.map((status) => (
              <label key={status} className={CHECK_LABEL}>
                <input
                  type="checkbox"
                  className={CHECK_INPUT}
                  checked={filters.isChecked("Status", status)}
                  onChange={() => filters.toggleCheck("Status", status)}
                />
                {status}
              </label>
            ))}
          </div>
        </div>
        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-flame text-[12px]" />
            اولویت
          </p>
          <div className="grid grid-cols-3 gap-2">
            {TASK_FILTERS.checks.Priority.options.map((priority) => (
              <label key={priority} className={CHECK_LABEL}>
                <input
                  type="checkbox"
                  className={CHECK_INPUT}
                  checked={filters.isChecked("Priority", priority)}
                  onChange={() => filters.toggleCheck("Priority", priority)}
                />
                {priority}
              </label>
            ))}
          </div>
        </div>
        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-folder-kanban text-[12px]" />
            Project
          </p>
          <Select
            aria-label="Project"
            options={PROJECT_FILTER_OPTIONS}
            value={filters.values.selects.project}
            onChange={(value) => filters.setSelect("project", value ?? "All Projects")}
          />
        </div>
        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-user text-[12px]" />
            مسئول
          </p>
          <Select
            aria-label="مسئول"
            options={ASSIGNEE_FILTER_OPTIONS}
            value={filters.values.selects.assignee}
            onChange={(value) => filters.setSelect("assignee", value ?? "All Assignees")}
          />
        </div>
      </FilterDrawer>

      <ActionModal request={action} onClose={() => setAction(null)} />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Tasks" />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Tasks"
        selectedCount={selection.count}
      />
    </>
  );
};

export default Tasks;
