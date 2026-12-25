import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  DataTableLength,
  DataTablePagination,
  DataTableSearch,
  DataTableTh,
} from "../../../components/data-table/DataTableControls";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import DateRangePicker from "../../../components/date-range-picker/DateRangePicker";
import {
  matchesGroup,
  matchesRange,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import Select from "../../../components/select/Select";
import { LAST_ROW_CELL_STYLE, useDataTable } from "../../../hooks/useDataTable";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  CABIN_CLASSES,
  CRUISE_FILTERS,
  CRUISE_LINES,
  CRUISE_STATUSES,
  CRUISES,
  occupancyOf,
  statusGroupOf,
  type Cruise,
} from "./cruisesListData";
import { CruisesFilterDrawer } from "./cruisesListModal";

type ColumnKey =
  | "no"
  | "line"
  | "route"
  | "departure"
  | "ret"
  | "ship"
  | "cabins"
  | "status";

const COLUMNS: { key: ColumnKey; label: string }[] = [
  { key: "no", label: "Sailing" },
  { key: "line", label: "Cruise Line" },
  { key: "route", label: "Route" },
  { key: "departure", label: "Departure" },
  { key: "ret", label: "Return" },
  { key: "ship", label: "Ship" },
  { key: "cabins", label: "Cabins" },
  { key: "status", label: "Status" },
];
const COLUMN_INDEX = Object.fromEntries(
  COLUMNS.map((column, index) => [column.key, index + 1]),
) as Record<ColumnKey, number>;

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const MENU_LINK =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const LINE_OPTIONS = toOptions(["All Cruise Lines", ...CRUISE_LINES]);
const STATUS_OPTIONS = toOptions(["All Statuses", ...CRUISE_STATUSES]);
const CABIN_OPTIONS = toOptions(["All Cabin Classes", ...CABIN_CLASSES]);

const CANCEL_ACTION: Omit<ActionRequest, "onConfirm"> & { titleBulk: string } = {
  title: "Cancel sailing?",
  titleBulk: "Cancel sailings?",
  message: "This action cannot be undone. Passengers will be notified.",
  icon: "icon-x-circle",
  bg: "var(--color-danger-100)",
  color: "var(--color-danger-700)",
  confirmBg: "var(--color-danger-600)",
  confirmLabel: "Cancel",
};

const cellText = (cruise: Cruise, key: ColumnKey) => {
  switch (key) {
    case "no":
      return cruise.no;
    case "line":
      return cruise.line;
    case "route":
      return `${cruise.fromPort} ${cruise.toPort}`;
    case "departure":
      return cruise.departure;
    case "ret":
      return cruise.ret;
    case "ship":
      return cruise.ship;
    case "cabins":
      return cruise.cabins;
    case "status":
      return cruise.status;
  }
};

const matchesDrawer = (cruise: Cruise, filters: FilterValues | null) => {
  if (!filters) return true;
  const { min, max } = CRUISE_FILTERS.ranges.occupancy;
  return (
    matchesGroup(filters.checks.Status, statusGroupOf(cruise)) &&
    matchesGroup(filters.checks["Cruise Line"], cruise.line) &&
    matchesRange(filters.ranges.occupancy, occupancyOf(cruise), { min, max })
  );
};

const CruisesList = () => {
  const [cruises, setCruises] = useState(CRUISES);
  const [line, setLine] = useState("All Cruise Lines");
  const [status, setStatus] = useState("All Statuses");
  const [cabinClass, setCabinClass] = useState("All Cabin Classes");
  const [view, setView] = useState<"list" | "grid">("grid");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(CRUISE_FILTERS);

  // The rows carry no cabin class, so that select only narrows the drawer's group.
  const matchesToolbar = (cruise: Cruise) =>
    (line === "All Cruise Lines" || cruise.line === line) &&
    (status === "All Statuses" || statusGroupOf(cruise) === status);
  const visibleCruises = cruises.filter(
    (cruise) => matchesToolbar(cruise) && matchesDrawer(cruise, filters.applied),
  );
  const draftCount = cruises.filter(
    (cruise) => matchesToolbar(cruise) && matchesDrawer(cruise, filters.values),
  ).length;

  const table = useDataTable(visibleCruises, {
    cellText: (cruise, column) => cellText(cruise, COLUMNS[column - 1]?.key ?? "no"),
    rowText: (cruise) => COLUMNS.map((column) => cellText(cruise, column.key)).join("\n"),
    sortValue: (cruise, column) =>
      COLUMNS[column - 1]?.key === "cabins" ? occupancyOf(cruise) : undefined,
  });
  usePrelineDropdowns(
    `${view}:${table.rows.map((cruise) => `${cruise.no}:${cruise.status}`).join()}`,
  );
  const selection = useRowSelection(
    table.rows.map((cruise) => cruise.no),
    cruises.map((cruise) => cruise.no),
  );

  const openCancel = (nos: string[], bulk = false) => {
    const { titleBulk, ...copy } = CANCEL_ACTION;
    setAction({
      ...copy,
      title: bulk ? titleBulk : copy.title,
      message: bulk ? `This will apply to ${nos.length} selected item(s).` : copy.message,
      onConfirm: () => {
        const targets = new Set(nos);
        setCruises((current) =>
          current.map((cruise) =>
            targets.has(cruise.no)
              ? {
                  ...cruise,
                  status: "Cancelled",
                  badge: "badge-danger",
                  icon: "icon-x-circle",
                }
              : cruise,
          ),
        );
        if (bulk) selection.clear();
      },
    });
  };

  const lastRowNo = table.rows[table.rows.length - 1]?.no;

  const rowMenu = (cruise: Cruise, size: "sm" | "md" = "md") => (
    <div className="hs-dropdown [--placement:bottom-end] relative">
      <button
        type="button"
        className={`hs-dropdown-toggle header-icon-btn ${size === "sm" ? "!size-7" : "!size-8"}`}
        aria-haspopup="menu"
        aria-expanded="false"
        aria-label="گزینه‌های بیشتر"
      >
        <i
          className={`icon-more-vertical ${size === "sm" ? "text-[13px]" : "text-[15px]"}`}
        />
      </button>
      <div
        className="hidden mt-1 w-44 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
        role="menu"
        aria-orientation="vertical"
      >
        <Link to={all_routes.cruiseDetails} className={MENU_LINK}>
          <i className="icon-eye text-[13px]" />
          مشاهده
        </Link>
        <Link to={all_routes.cruiseEdit} className={MENU_LINK}>
          <i className="icon-edit text-[13px]" />
          ویرایش
        </Link>
        <div className="h-px my-1 u-background-border-subtle" />
        <button
          type="button"
          className={`${MENU_ITEM} u-color-color-danger-600`}
          onClick={() => openCancel([cruise.no])}
        >
          <i className="icon-x-circle text-[13px]" />
          انصراف
        </button>
      </div>
    </div>
  );

  const renderCell = (cruise: Cruise, key: ColumnKey, cellStyle?: CSSProperties) => {
    switch (key) {
      case "no":
        return (
          <td key={key} style={cellStyle}>
            <Link
              to={all_routes.cruiseDetails}
              className="font-semibold hover:underline u-color-color-primary-600"
            >
              {cruise.no}
            </Link>
          </td>
        );
      case "route":
        return (
          <td key={key} style={cellStyle}>
            {cruise.fromPort}{" "}
            <i className="icon-move-right text-[10px] mx-1 u-color-text-tertiary" />{" "}
            {cruise.toPort}
          </td>
        );
      case "cabins":
        return (
          <td key={key} style={cellStyle}>
            {cruise.cabins}
          </td>
        );
      case "status":
        return (
          <td key={key} style={cellStyle}>
            <span className={`badge-soft ${cruise.badge}`}>
              <i className={`${cruise.icon} text-[9px]`} />
              {cruise.status}
            </span>
          </td>
        );
      default:
        return (
          <td key={key} className="u-color-text-tertiary" style={cellStyle}>
            {cellText(cruise, key)}
          </td>
        );
    }
  };

  return (
    <>
      <Breadcrumb title="کشتی‌های تفریحی" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">کشتی‌های تفریحی</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              186 sailings across 12 cruise lines
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link
              to={all_routes.cruiseAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Add Cruise
            </Link>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="Cruise line"
              options={LINE_OPTIONS}
              value={line}
              onChange={(value) => setLine(value ?? "All Cruise Lines")}
            />
            <Select
              aria-label="وضعیت"
              options={STATUS_OPTIONS}
              value={status}
              onChange={(value) => setStatus(value ?? "All Statuses")}
            />
            <Select
              aria-label="Cabin class"
              options={CABIN_OPTIONS}
              value={cabinClass}
              onChange={(value) => setCabinClass(value ?? "All Cabin Classes")}
            />
            <DateRangePicker
              aria-label="بازهٔ زمانی"
              defaultValue={[new Date(2026, 6, 1), new Date(2026, 6, 20)]}
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] !rounded-[5px]"
              onClick={() => setDrawerOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
                  {filters.appliedCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* ============ Bulk Actions Bar (shown while rows are selected) ============ */}
        <div
          className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> sailings selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => setExportOpen(true)}
              >
                <i className="icon-file-down text-[12px]" />
                خروجی
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-200"
                onClick={() => openCancel(selection.selectedIds, true)}
              >
                <i className="icon-x-circle text-[12px]" />
                انصراف
              </button>
            </div>
          </div>
        </div>

        {/* ============ Data Table ============ */}
        <div className="surface-card !p-3.5 overflow-hidden">
          <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
            <h2 className="text-[15px] font-display font-bold">Sailings</h2>
            <div className="flex items-center gap-3">
              <div>
                <DataTableSearch value={table.search} onChange={table.setSearch} />
              </div>
              <div className="flex items-center rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                <button
                  type="button"
                  className={`header-icon-btn !size-9 !rounded-none${view === "list" ? " u-background-surface-sunken" : ""}`}
                  onClick={() => setView("list")}
                  aria-label="نمای فهرستی"
                >
                  <i className="icon-list text-[15px]" />
                </button>
                <button
                  type="button"
                  className={`header-icon-btn !size-9 !rounded-none${view === "grid" ? " u-background-surface-sunken" : ""}`}
                  onClick={() => setView("grid")}
                  aria-label="نمای شبکه‌ای"
                >
                  <i className="icon-grid-3x3 text-[15px]" />
                </button>
              </div>
            </div>
          </div>

          <div
            className={`${view === "list" ? "" : "hidden "}overflow-x-auto scroll-thin`}
          >
            <table className="datatable data-table w-full min-w-[1080px]">
              <thead>
                <tr>
                  <DataTableTh
                    className="w-10 no-sort"
                    sort={table.sort}
                    onSort={table.toggleSort}
                  >
                    <SelectAllCheckbox
                      indeterminate={selection.someSelected}
                      checked={selection.allSelected}
                      onChange={selection.toggleAll}
                      className="size-4 rounded u-accent-color-color-primary-600"
                    />
                  </DataTableTh>
                  {COLUMNS.map((column) => (
                    <DataTableTh
                      key={column.key}
                      column={COLUMN_INDEX[column.key]}
                      sort={table.sort}
                      onSort={table.toggleSort}
                    >
                      {column.label}
                    </DataTableTh>
                  ))}
                  <DataTableTh
                    className="w-10 no-sort"
                    sort={table.sort}
                    onSort={table.toggleSort}
                  />
                </tr>
              </thead>
              <tbody>
                {table.rows.map((cruise) => {
                  const cellStyle =
                    cruise.no === lastRowNo ? LAST_ROW_CELL_STYLE : undefined;
                  return (
                    <tr key={cruise.no}>
                      <td style={cellStyle}>
                        <input
                          type="checkbox"
                          className="row-select size-4 rounded u-accent-color-color-primary-600"
                          checked={selection.isSelected(cruise.no)}
                          onChange={() => selection.toggle(cruise.no)}
                          aria-label={`Select ${cruise.no}`}
                        />
                      </td>
                      {COLUMNS.map((column) =>
                        renderCell(cruise, column.key, cellStyle),
                      )}
                      <td style={cellStyle}>{rowMenu(cruise)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* ============ Grid/Card View ============ */}
          <div
            className={`${view === "grid" ? "" : "hidden "}grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5`}
          >
            {table.rows.map((cruise) => (
              <div
                key={cruise.no}
                className="surface-card !p-0 overflow-hidden hover:shadow-md transition-shadow"
              >
                <ImageWithBasePath
                  src={cruise.image}
                  alt={cruise.ship}
                  className="w-full h-36 object-cover"
                />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={`icon-chip ${cruise.chip} size-10 shrink-0`}>
                        <i className={`${cruise.chipIcon} text-[16px]`} />
                      </span>
                      <span className="min-w-0">
                        <Link
                          to={all_routes.cruiseDetails}
                          className="block text-[13.5px] font-bold hover:underline leading-tight truncate"
                        >
                          {cruise.no}
                        </Link>
                        <span className="block text-[11px] u-color-text-tertiary truncate">
                          {cruise.line}
                        </span>
                      </span>
                    </div>
                    <span
                      className={`badge-soft ${cruise.badge} !text-[10px] shrink-0`}
                    >
                      <i className={`${cruise.icon} text-[9px]`} />
                      {cruise.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[12px] mb-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-map-pin text-[13px] leading-none" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold truncate">
                        {cruise.fromPort}{" "}
                        <i className="icon-move-right text-[9px] mx-1" />{" "}
                        {cruise.toPort}
                      </span>
                      <span className="block text-[10.5px] u-color-text-tertiary">
                        {cruise.ship}
                      </span>
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11.5px] mb-3">
                    <span className="flex items-center gap-1.5 u-color-text-tertiary">
                      <i className="icon-calendar text-[11px]" />
                      Dep {cruise.departure}
                    </span>
                    <span className="flex items-center gap-1.5 u-color-text-tertiary">
                      <i className="icon-calendar-check text-[11px]" />
                      Ret {cruise.ret}
                    </span>
                    <span className="flex items-center gap-1.5 u-color-text-tertiary col-span-2">
                      <i className="icon-armchair text-[11px]" />
                      {cruise.cabins} cabins booked
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t u-border-color-border-subtle">
                    <span className="text-[15px] font-bold">{cruise.occupancy}</span>
                    <div className="flex items-center gap-1">
                      <Link
                        to={all_routes.cruiseDetails}
                        className="header-icon-btn !size-7"
                        title="مشاهده"
                        aria-label="مشاهده"
                      >
                        <i className="icon-eye text-[13px]" />
                      </Link>
                      {rowMenu(cruise, "sm")}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* DataTables Controls */}
          <div className="grid grid-cols-12 gap-2 p-3.5 border-t u-border-color-border-subtle">
            <div className="sm:col-span-6 col-span-12">
              <div className="flex justify-center sm:block">
                <DataTableLength value={table.pageSize} onChange={table.setPageSize} />
              </div>
            </div>
            <div className="sm:col-span-6 col-span-12 flex items-center sm:justify-end justify-center">
              <div className="flex justify-center sm:block">
                <DataTablePagination
                  page={table.page}
                  totalPages={table.totalPages}
                  onChange={table.setPage}
                />
              </div>
            </div>
            <div className="hidden">{table.info}</div>
          </div>
        </div>
      </main>

      <CruisesFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <ActionModal request={action} onClose={() => setAction(null)} />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Cruises"
        selectedCount={selection.count}
      />
    </>
  );
};

export default CruisesList;
