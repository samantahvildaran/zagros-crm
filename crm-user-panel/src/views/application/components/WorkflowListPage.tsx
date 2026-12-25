import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import flatpickr from "flatpickr";
import { HSDropdown } from "../../../utils/preline";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import WorkflowApprovalsModal, {
  type ExportRequest,
  type RecordField,
  type RecordForm,
} from "../modals/workflowApprovalsModal";

export type WorkflowRow = Record<string, string> & { id: string };

export type WorkflowColumn = {
  header: string;
  className?: string;
  render: (row: WorkflowRow) => ReactNode;
};

export type WorkflowPageConfig = {
  tab: "Workflow" | "Approval Levels" | "Requests" | "Actions / Audit";
  // "WFL" → WFL0021 for the next record.
  idPrefix: string;
  rows: WorkflowRow[];
  tableWidth: string;
  // The columns after ID.
  columns: WorkflowColumn[];
  // The Filter menu: which column its checkboxes match, and the ones ticked at first.
  filter: { field: string; options: string[]; initial: string[]; menuWidth: string };
  // Requests / Actions have a date-range field beside the search.
  dateRange?: { id?: string; width: string; iconSize: string };
  // A - Z / Z - A sort on this column.
  sortText: string;
  // Newest / Oldest use this date column ("11 Sep 2025"), otherwise the ID number.
  sortDate?: string;
  // High / Low use this number, otherwise the ID number.
  sortRank?: (row: WorkflowRow) => number;
  fields: RecordField[];
  // Columns the Add form doesn't ask for (e.g. the date) on a new record.
  newRow?: (values: Record<string, string>, rows: WorkflowRow[]) => Record<string, string>;
};

const TABS: { label: WorkflowPageConfig["tab"]; to: string }[] = [
  { label: "Workflow", to: all_routes.workflowApprovals },
  { label: "Approval Levels", to: all_routes.workflowApprovalLevels },
  { label: "Requests", to: all_routes.workflowRequests },
  { label: "Actions / Audit", to: all_routes.workflowActions },
];
const SORTS = ["A - Z", "Z - A", "Newest", "Oldest", "High", "Low"] as const;
type Sort = (typeof SORTS)[number];
const STATUS_TONE: Record<string, string> = {
  Active: "badge-success",
  Inactive: "badge-neutral",
  Approved: "badge-success",
  Pending: "badge-warning",
  Rejected: "badge-danger",
};
const PAGE_SIZE_OPTIONS = ["10 / Page", "25 / Page", "50 / Page", "100 / Page"].map((value) => ({
  value,
  label: value,
}));
const RANGE_OPTIONS = { mode: "range" as const, dateFormat: "d M y" };
const RANGE_START = ["01 Jan 26", "20 Jan 26"];

const MENU =
  "hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 surface-card z-50";
const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";

const idNumber = (row: WorkflowRow) => Number(row.id.replace(/\D/g, "")) || 0;

export const StatusBadge = ({ status }: { status: string }) => (
  <span className={`badge-soft ${STATUS_TONE[status] ?? "badge-neutral"}`}>{status}</span>
);

// The four Workflow & Approvals tabs. Search, the Filter menu (Apply / Cancel) and Sort By narrow and order
// the table; Add New / Edit / Delete change it; Export shows the quick-export status and Print prints. Manage
// columns, Rotate and pagination stay static.
const WorkflowListPage = ({ config }: { config: WorkflowPageConfig }) => {
  const [rows, setRows] = useState(config.rows);
  const [search, setSearch] = useState("");
  const [pendingFilter, setPendingFilter] = useState(config.filter.initial);
  const [appliedFilter, setAppliedFilter] = useState<string[] | null>(null);
  const [sort, setSort] = useState<Sort | null>(null);
  const [form, setForm] = useState<RecordForm | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [exportRequest, setExportRequest] = useState<ExportRequest | null>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  const query = search.trim().toLowerCase();
  const visible = rows.filter(
    (row) =>
      (!query || Object.values(row).some((value) => value.toLowerCase().includes(query))) &&
      (!appliedFilter || appliedFilter.includes(row[config.filter.field])),
  );
  if (sort) {
    const text = (row: WorkflowRow) => row[config.sortText] ?? "";
    const time = (row: WorkflowRow) =>
      config.sortDate ? (flatpickr.parseDate(row[config.sortDate], "d M Y")?.getTime() ?? 0) : idNumber(row);
    const rank = config.sortRank ?? idNumber;
    const compare: Record<Sort, (a: WorkflowRow, b: WorkflowRow) => number> = {
      "A - Z": (a, b) => text(a).localeCompare(text(b)),
      "Z - A": (a, b) => text(b).localeCompare(text(a)),
      Newest: (a, b) => time(b) - time(a),
      Oldest: (a, b) => time(a) - time(b),
      High: (a, b) => rank(b) - rank(a),
      Low: (a, b) => rank(a) - rank(b),
    };
    visible.sort(compare[sort]);
  }

  const nextId = () => `${config.idPrefix}${String(Math.max(0, ...rows.map(idNumber)) + 1).padStart(4, "0")}`;

  const openAdd = () =>
    setForm({
      mode: "add",
      key: Date.now(),
      id: nextId(),
      values: Object.fromEntries(config.fields.map((field) => [field.key, ""])),
    });

  const openEdit = (row: WorkflowRow) => (event: MouseEvent) => {
    event.preventDefault();
    setForm({
      mode: "edit",
      key: Date.now(),
      id: row.id,
      values: Object.fromEntries(config.fields.map((field) => [field.key, row[field.key] ?? ""])),
    });
  };

  const askDelete = (row: WorkflowRow) => (event: MouseEvent) => {
    event.preventDefault();
    setDeletingId(row.id);
  };

  const submitForm = (values: Record<string, string>) => {
    if (!form) return;
    const trimmed = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]));
    if (form.mode === "add") {
      setRows((list) => [{ ...trimmed, ...config.newRow?.(trimmed, list), id: form.id }, ...list]);
    } else {
      setRows((list) => list.map((row) => (row.id === form.id ? { ...row, ...trimmed } : row)));
    }
    setForm(null);
  };

  const closeFilter = () => {
    if (filterRef.current) HSDropdown.close(filterRef.current);
  };

  const searchField = (
    <div className="relative flex-1 min-w-[220px] max-w-xs">
      <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
      <input
        type="text"
        placeholder="جستجو"
        aria-label="Search records"
        className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
    </div>
  );

  return (
    <>
      <Breadcrumb title="گردش‌کار و تأییدها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title Area ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">Workflow &amp; Approvals</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Configure approval workflows and routing rules across modules
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => window.print()}>
              <i className="icon-printer text-[13px]" />
              چاپ
            </button>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle btn btn-outline !text-[12.5px]"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                <i className="icon-file-down text-[13px]" />
                خروجی
                <i className="icon-chevron-down text-[11px]" />
              </button>
              <div className={`${MENU} w-40 !p-1.5`} role="menu" aria-orientation="vertical">
                {["PDF", "Excel"].map((format) => (
                  <Link
                    key={format}
                    to="#"
                    className={MENU_ITEM}
                    onClick={(event: MouseEvent) => {
                      event.preventDefault();
                      setExportRequest({ key: Date.now(), format });
                    }}
                  >
                    {`Export as ${format}`}
                  </Link>
                ))}
              </div>
            </div>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={openAdd}>
              <i className="icon-plus text-[13px]" />
              Add New
            </button>
          </div>
        </div>
        {/* ============ Tabs ============ */}
        <div className="flex items-center flex-wrap gap-1 border-b u-border-color-border-subtle">
          {TABS.map((tab) => (
            <Link
              key={tab.label}
              to={tab.to}
              className={`px-4 py-2 text-[12.5px] ${
                tab.label === config.tab
                  ? "font-semibold u-color-color-primary-600_border-bottom-2px-solid-color-primar"
                  : "u-color-text-tertiary"
              }`}
              aria-current={tab.label === config.tab ? "page" : undefined}
            >
              {tab.label}
            </Link>
          ))}
        </div>
        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {config.dateRange ? (
              <div className="flex items-center gap-2 flex-wrap">
                {searchField}
                <div className="relative">
                  <i
                    className={`icon-calendar absolute top-1/2 -translate-y-1/2 start-3 ${config.dateRange.iconSize} u-color-text-tertiary`}
                  />
                  <FlatpickrInput
                    id={config.dateRange.id}
                    aria-label="بازهٔ زمانی"
                    className={`ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none ${config.dateRange.width} u-background-surface-sunken_border-1px-solid-border-subtle`}
                    options={RANGE_OPTIONS}
                    defaultValue={RANGE_START}
                  />
                </div>
              </div>
            ) : (
              searchField
            )}
            <div className="flex items-center flex-wrap gap-2">
              {/* Stays open while boxes are ticked. */}
              <div ref={filterRef} className="hs-dropdown [--placement:bottom-end] [--auto-close:outside] relative">
                <button
                  type="button"
                  className="hs-dropdown-toggle btn btn-outline !text-[12.5px]"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  <i className="icon-filter text-[13px]" />
                  Filter
                  <i className="icon-chevron-down text-[11px]" />
                </button>
                <div
                  className={`${MENU} ${config.filter.menuWidth} !p-2 space-y-1`}
                  role="menu"
                  aria-orientation="vertical"
                >
                  {config.filter.options.map((option) => (
                    <label
                      key={option}
                      className="flex items-center gap-2 text-[12.5px] px-2 py-1.5 rounded-md hover:bg-[var(--surface-sunken)]"
                    >
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                        checked={pendingFilter.includes(option)}
                        onChange={(event) =>
                          setPendingFilter((current) =>
                            event.target.checked ? [...current, option] : current.filter((item) => item !== option),
                          )
                        }
                      />
                      {option}
                    </label>
                  ))}
                  <div className="flex items-center gap-2 pt-2 mt-1 border-t u-border-color-border-subtle">
                    <button
                      type="button"
                      className="btn btn-outline !text-[11.5px] !py-1 flex-1 order-last ms-auto"
                      onClick={() => {
                        setPendingFilter(appliedFilter ?? config.filter.initial);
                        closeFilter();
                      }}
                    >
                      انصراف
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary !text-[11.5px] !py-1 flex-1"
                      onClick={() => {
                        setAppliedFilter(pendingFilter.length ? pendingFilter : null);
                        closeFilter();
                      }}
                    >
                      اعمال
                    </button>
                  </div>
                </div>
              </div>
              <div className="hs-dropdown [--placement:bottom-end] relative">
                <button
                  type="button"
                  className="hs-dropdown-toggle btn btn-outline !text-[12.5px]"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  <i className="icon-arrow-up-down text-[13px]" />
                  Sort By
                  <i className="icon-chevron-down text-[11px]" />
                </button>
                <div className={`${MENU} w-40 !p-1.5`} role="menu" aria-orientation="vertical">
                  {SORTS.map((option) => (
                    <Link
                      key={option}
                      to="#"
                      className={MENU_ITEM}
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
              <button type="button" className="header-icon-btn" aria-label="Manage columns">
                <i className="icon-columns text-[15px]" />
              </button>
              <button type="button" className="header-icon-btn" aria-label="چرخش">
                <i className="icon-rotate-cw text-[15px]" />
              </button>
            </div>
          </div>
        </div>
        {/* ============ Data Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className={`data-table w-full ${config.tableWidth}`}>
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  {config.columns.map((column) => (
                    <th key={column.header} scope="col">
                      {column.header}
                    </th>
                  ))}
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visible.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <Link to="#" className="u-color-color-primary-600" onClick={openEdit(row)}>
                        {`#${row.id}`}
                      </Link>
                    </td>
                    {config.columns.map((column) => (
                      <td key={column.header} className={column.className}>
                        {column.render(row)}
                      </td>
                    ))}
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
                        <div className={`${MENU} w-40 !p-1.5`} role="menu" aria-orientation="vertical">
                          <Link to="#" className={MENU_ITEM} onClick={openEdit(row)}>
                            <i className="icon-edit text-[13px]" />
                            ویرایش
                          </Link>
                          <Link to="#" className={`${MENU_ITEM} u-color-color-danger-600`} onClick={askDelete(row)}>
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
                    <td colSpan={config.columns.length + 2}>
                      <div className="flex flex-col items-center justify-center text-center py-16 px-4">
                        <span className="grid place-items-center size-14 rounded-full mb-3 u-background-surface-sunken text-[var(--text-tertiary)]">
                          <i className="icon-search text-[22px]" />
                        </span>
                        <p className="font-display font-bold text-[14px]">No records found</p>
                        <p className="text-[12.5px] mt-1 u-color-text-tertiary">Try another search or filter.</p>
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
      </main>
      <WorkflowApprovalsModal
        fields={config.fields}
        form={form}
        onFormClose={() => setForm(null)}
        onFormSubmit={submitForm}
        deleteOpen={deletingId !== null}
        onDeleteClose={() => setDeletingId(null)}
        onDeleteConfirm={() => {
          setRows((list) => list.filter((row) => row.id !== deletingId));
          setDeletingId(null);
        }}
        exportRequest={exportRequest}
        onExportClose={() => setExportRequest(null)}
      />
    </>
  );
};

export default WorkflowListPage;
