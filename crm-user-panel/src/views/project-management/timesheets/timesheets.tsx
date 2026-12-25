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
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  EMPLOYEE_OPTIONS,
  ENTRIES,
  ENTRY_ACTIONS,
  parseEntryDate,
  PROJECT_FILTER_OPTIONS,
  STATUS_OPTIONS,
  STATUS_STYLES,
  TIMESHEET_FILTERS,
  type EntryAction,
  type TimeEntry,
} from "./timesheetsData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const BULK_BUTTON = "btn btn-outline !text-[12px] !py-1.5";

const matchesDrawer = (entry: TimeEntry, values: FilterValues | null) =>
  !values ||
  (matchesGroup(values.checks.Status, entry.status) &&
    matchesGroup(values.checks.Billable, entry.billable ? "Billable" : "Non-billable") &&
    matchesSelect(values.selects.project, "All Projects", entry.project));

const inRange = (range: DateRange | null, date: string) => {
  if (!range) return true;
  const time = parseEntryDate(date).getTime();
  const last = new Date(range[1]);
  last.setHours(23, 59, 59, 999);
  return time >= range[0].getTime() && time <= last.getTime();
};

// The toolbar range picker starts on this range.
const DEFAULT_RANGE: DateRange = [new Date(2026, 6, 14), new Date(2026, 6, 20)];

const Timesheets = () => {
  const [entries, setEntries] = useState<TimeEntry[]>(ENTRIES);
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [employeeFilter, setEmployeeFilter] = useState("Employee: All");
  // Entries are filtered by date only once a range is picked.
  const [dateRange, setDateRange] = useState<DateRange | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(TIMESHEET_FILTERS);

  const matchesToolbar = (entry: TimeEntry) =>
    matchesSelect(statusFilter, "All Statuses", entry.status) &&
    matchesSelect(employeeFilter, "Employee: All", entry.name) &&
    inRange(dateRange, entry.date);
  const visible = entries.filter((entry) => matchesToolbar(entry) && matchesDrawer(entry, filters.applied));
  const draftCount = entries.filter((entry) => matchesToolbar(entry) && matchesDrawer(entry, filters.values)).length;
  const selection = useRowSelection(
    visible.map((entry) => entry.id),
    entries.map((entry) => entry.id),
  );
  usePrelineDropdowns(visible.map((entry) => entry.id).join());

  const applyAction = (kind: EntryAction, ids: number[]) => {
    if (kind === "delete") {
      setEntries((current) => current.filter((entry) => !ids.includes(entry.id)));
      return;
    }
    const status = kind === "approve" ? "Approved" : "Rejected";
    setEntries((current) => current.map((entry) => (ids.includes(entry.id) ? { ...entry, status } : entry)));
  };

  const openAction = (kind: EntryAction, ids: number[], bulk = false) => {
    const { titleBulk, ...copy } = ENTRY_ACTIONS[kind];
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
      <Breadcrumb title="کارکردها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">کارکردها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">Week of Jul 14 – Jul 20, 2026</p>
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
            <Link to={all_routes.timesheetAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Log Time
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
              aria-label="Employee"
              options={EMPLOYEE_OPTIONS}
              value={employeeFilter}
              onChange={(value) => setEmployeeFilter(value ?? "Employee: All")}
            />
            <DateRangePicker
              aria-label="بازهٔ زمانی"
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
              <span>{selection.count}</span> entries selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className={BULK_BUTTON}
                onClick={() => openAction("approve", selection.selectedIds, true)}
              >
                <i className="icon-badge-check text-[12px]" />
                تأیید
              </button>
              <button
                type="button"
                className={BULK_BUTTON}
                onClick={() => openAction("reject", selection.selectedIds, true)}
              >
                <i className="icon-x-circle text-[12px]" />
                رد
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

        {/* ============ Time Entry Cards ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {visible.map((entry) => {
            const style = STATUS_STYLES[entry.status];
            return (
              <div key={entry.id} className="surface-card !p-0 overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="flex items-center gap-2.5 min-w-0">
                      <ImageWithBasePath
                        src={`assets/img/avatar/${entry.avatar}.jpg`}
                        className="size-10 rounded-full shrink-0 ring-2 ring-[var(--surface-raised)] shadow-sm"
                        alt={`${entry.name} profile photo`}
                      />
                      <span className="min-w-0">
                        <span className="block text-[13px] font-display font-bold truncate">{entry.name}</span>
                        <span className="block text-[11px] u-color-text-tertiary">{entry.date}</span>
                      </span>
                    </span>
                    <span className={`badge-soft ${style.badge} shrink-0`}>{entry.status}</span>
                  </div>
                  <Link
                    to={all_routes.projectManagement}
                    className="text-[13px] font-semibold u-color-color-primary-600 hover:underline"
                  >
                    {entry.project}
                  </Link>
                  <p className="text-[12px] mt-0.5 u-color-text-tertiary">{entry.description}</p>
                  <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                    {entry.billable ? (
                      <span className="badge-soft badge-primary !text-[10px]">
                        <i className="icon-dollar-sign text-[9px]" />
                        قابل صورتحساب
                      </span>
                    ) : (
                      <span className="badge-soft badge-neutral !text-[10px]">
                        <i className="icon-x text-[9px]" />
                        Non-billable
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-3 pt-3.5 border-t u-border-color-border-subtle text-center">
                    <div>
                      <p className={`text-[13px] font-display font-bold leading-none${style.logged}`}>{entry.logged}</p>
                      <p className="text-[10px] mt-1 u-color-text-tertiary">Logged</p>
                    </div>
                    <div>
                      <p className="text-[13px] font-display font-bold leading-none">{entry.remaining}</p>
                      <p className="text-[10px] mt-1 u-color-text-tertiary">باقی‌مانده</p>
                    </div>
                    <div>
                      <p className="text-[13px] font-display font-bold leading-none">{entry.clockIn}</p>
                      <p className="text-[10px] mt-1 u-color-text-tertiary">Clock In</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                    <span className="flex items-center gap-1 text-[11.5px] u-color-text-tertiary">
                      <i className={`${style.noteIcon} text-[12px]`} />
                      {style.note}
                    </span>
                    <div className="flex items-center gap-2">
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
                          className="hidden mt-1 w-44 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
                          role="menu"
                          aria-orientation="vertical"
                        >
                          <Link to={all_routes.timesheetDetails} className={MENU_ITEM}>
                            <i className="icon-eye text-[13px]" />
                            مشاهده
                          </Link>
                          <Link to={all_routes.timesheetAdd} className={MENU_ITEM}>
                            <i className="icon-edit text-[13px]" />
                            Edit Entry
                          </Link>
                          <Link to={all_routes.timeTrackingReport} className={MENU_ITEM}>
                            <i className="icon-bar-chart-2 text-[13px]" />
                            Time Report
                          </Link>
                          <div className="h-px my-1 u-background-border-subtle" />
                          <button
                            type="button"
                            className={`w-full ${MENU_ITEM} text-start u-color-color-danger-600`}
                            onClick={() => openAction("delete", [entry.id])}
                          >
                            <i className="icon-trash-2 text-[13px]" />
                            حذف
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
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
          <h2 className="font-display font-bold text-[15px]">No time entries found</h2>
          <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
            Try adjusting your search or filters, or log your first entry to get started.
          </p>
          <Link to={all_routes.timesheetAdd} className="btn btn-primary !text-[12.5px] mt-4">
            <i className="icon-plus text-[13px]" />
            Log Time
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
            {TIMESHEET_FILTERS.checks.Status.options.map((status) => (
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
            <i className="icon-dollar-sign text-[12px]" />
            قابل صورتحساب
          </p>
          <div className="grid grid-cols-2 gap-2">
            {TIMESHEET_FILTERS.checks.Billable.options.map((billable) => (
              <label key={billable} className={CHECK_LABEL}>
                <input
                  type="checkbox"
                  className={CHECK_INPUT}
                  checked={filters.isChecked("Billable", billable)}
                  onChange={() => filters.toggleCheck("Billable", billable)}
                />
                {billable}
              </label>
            ))}
          </div>
        </div>
      </FilterDrawer>

      <ActionModal request={action} onClose={() => setAction(null)} />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Timesheets" />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Timesheets"
        selectedCount={selection.count}
      />
    </>
  );
};

export default Timesheets;
