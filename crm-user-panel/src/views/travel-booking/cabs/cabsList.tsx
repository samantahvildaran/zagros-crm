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
  CAB_FILTERS,
  CAB_OPERATORS,
  CAB_STATUSES,
  CAB_TYPES,
  CABS,
  fareOf,
  typeOf,
  type Cab,
} from "./cabsListData";
import { CabsFilterDrawer } from "./cabsListModal";

type ColumnKey =
  | "no"
  | "rider"
  | "route"
  | "pickup"
  | "vehicle"
  | "driver"
  | "fare"
  | "status";

const COLUMNS: { key: ColumnKey; label: string }[] = [
  { key: "no", label: "Booking" },
  { key: "rider", label: "Rider" },
  { key: "route", label: "Route" },
  { key: "pickup", label: "Pickup Time" },
  { key: "vehicle", label: "Vehicle" },
  { key: "driver", label: "Driver" },
  { key: "fare", label: "Fare" },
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
const OPERATOR_OPTIONS = toOptions(["All Operators", ...CAB_OPERATORS]);
const STATUS_OPTIONS = toOptions(["All Statuses", ...CAB_STATUSES]);
const TYPE_OPTIONS = toOptions(["All Vehicle Types", ...CAB_TYPES]);

const CANCEL_ACTION: Omit<ActionRequest, "onConfirm"> & { titleBulk: string } = {
  title: "Cancel booking?",
  titleBulk: "Cancel bookings?",
  message: "This action cannot be undone. Riders will be notified.",
  icon: "icon-x-circle",
  bg: "var(--color-danger-100)",
  color: "var(--color-danger-700)",
  confirmBg: "var(--color-danger-600)",
  confirmLabel: "Cancel",
};

const cellText = (cab: Cab, key: ColumnKey) => {
  switch (key) {
    case "no":
      return cab.no;
    case "rider":
      return cab.rider;
    case "route":
      return `${cab.fromPlace} ${cab.toPlace}`;
    case "pickup":
      return cab.pickup;
    case "vehicle":
      return cab.vehicle;
    case "driver":
      return cab.driver;
    case "fare":
      return cab.fare;
    case "status":
      return cab.status;
  }
};

const matchesDrawer = (cab: Cab, filters: FilterValues | null) => {
  if (!filters) return true;
  const { min, max } = CAB_FILTERS.ranges.fare;
  return (
    matchesGroup(filters.checks.Status, cab.status) &&
    matchesGroup(filters.checks["Vehicle Type"], typeOf(cab)) &&
    matchesRange(filters.ranges.fare, fareOf(cab), { min, max })
  );
};

const CabsList = () => {
  const [cabs, setCabs] = useState(CABS);
  const [operator, setOperator] = useState("All Operators");
  const [status, setStatus] = useState("All Statuses");
  const [vehicleType, setVehicleType] = useState("All Vehicle Types");
  const [view, setView] = useState<"list" | "grid">("grid");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(CAB_FILTERS);

  // The rows carry no operator, so that select only narrows the drawer's Operator group.
  const matchesToolbar = (cab: Cab) =>
    (status === "All Statuses" || cab.status === status) &&
    (vehicleType === "All Vehicle Types" || typeOf(cab) === vehicleType);
  const visibleCabs = cabs.filter(
    (cab) => matchesToolbar(cab) && matchesDrawer(cab, filters.applied),
  );
  const draftCount = cabs.filter(
    (cab) => matchesToolbar(cab) && matchesDrawer(cab, filters.values),
  ).length;

  const table = useDataTable(visibleCabs, {
    cellText: (cab, column) => cellText(cab, COLUMNS[column - 1]?.key ?? "no"),
    rowText: (cab) => COLUMNS.map((column) => cellText(cab, column.key)).join("\n"),
    sortValue: (cab, column) =>
      COLUMNS[column - 1]?.key === "fare" ? fareOf(cab) : undefined,
  });
  usePrelineDropdowns(
    `${view}:${table.rows.map((cab) => `${cab.no}:${cab.status}`).join()}`,
  );
  const selection = useRowSelection(
    table.rows.map((cab) => cab.no),
    cabs.map((cab) => cab.no),
  );

  const openCancel = (nos: string[], bulk = false) => {
    const { titleBulk, ...copy } = CANCEL_ACTION;
    setAction({
      ...copy,
      title: bulk ? titleBulk : copy.title,
      message: bulk ? `This will apply to ${nos.length} selected item(s).` : copy.message,
      onConfirm: () => {
        const targets = new Set(nos);
        setCabs((current) =>
          current.map((cab) =>
            targets.has(cab.no)
              ? {
                  ...cab,
                  status: "Cancelled",
                  badge: "badge-danger",
                  icon: "icon-x-circle",
                }
              : cab,
          ),
        );
        if (bulk) selection.clear();
      },
    });
  };

  const lastRowNo = table.rows[table.rows.length - 1]?.no;

  const rowMenu = (cab: Cab, size: "sm" | "md" = "md") => (
    <div className="hs-dropdown [--placement:bottom-end] relative">
      <button
        type="button"
        className={`hs-dropdown-toggle header-icon-btn ${size === "sm" ? "!size-7" : "!size-8"}`}
        aria-haspopup="menu"
        aria-expanded="false"
        aria-label="گزینه‌های بیشتر"
      >
        <i className={`icon-more-vertical ${size === "sm" ? "text-[13px]" : "text-[15px]"}`} />
      </button>
      <div
        className="hidden mt-1 w-44 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
        role="menu"
        aria-orientation="vertical"
      >
        <Link to={all_routes.cabDetails} className={MENU_LINK}>
          <i className="icon-eye text-[13px]" />
          مشاهده
        </Link>
        <Link to={all_routes.cabEdit} className={MENU_LINK}>
          <i className="icon-edit text-[13px]" />
          ویرایش
        </Link>
        <div className="h-px my-1 u-background-border-subtle" />
        <button
          type="button"
          className={`${MENU_ITEM} u-color-color-danger-600`}
          onClick={() => openCancel([cab.no])}
        >
          <i className="icon-x-circle text-[13px]" />
          انصراف
        </button>
      </div>
    </div>
  );

  const renderCell = (cab: Cab, key: ColumnKey, cellStyle?: CSSProperties) => {
    switch (key) {
      case "no":
        return (
          <td key={key} style={cellStyle}>
            <Link
              to={all_routes.cabDetails}
              className="font-semibold hover:underline u-color-color-primary-600"
            >
              {cab.no}
            </Link>
          </td>
        );
      case "route":
        return (
          <td key={key} style={cellStyle}>
            {cab.fromPlace}{" "}
            <i className="icon-move-right text-[10px] mx-1 u-color-text-tertiary" />{" "}
            {cab.toPlace}
          </td>
        );
      case "fare":
        return (
          <td key={key} style={cellStyle}>
            {cab.fare}
          </td>
        );
      case "status":
        return (
          <td key={key} style={cellStyle}>
            <span className={`badge-soft ${cab.badge}`}>
              <i className={`${cab.icon} text-[9px]`} />
              {cab.status}
            </span>
          </td>
        );
      case "rider":
        return (
          <td key={key} style={cellStyle}>
            {cab.rider}
          </td>
        );
      default:
        return (
          <td key={key} className="u-color-text-tertiary" style={cellStyle}>
            {cellText(cab, key)}
          </td>
        );
    }
  };

  return (
    <>
      <Breadcrumb title="تاکسی‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">تاکسی‌ها</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              312 active cab bookings across 18 operators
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
            <Link to={all_routes.cabAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Cab
            </Link>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="اپراتور"
              options={OPERATOR_OPTIONS}
              value={operator}
              onChange={(value) => setOperator(value ?? "All Operators")}
            />
            <Select
              aria-label="وضعیت"
              options={STATUS_OPTIONS}
              value={status}
              onChange={(value) => setStatus(value ?? "All Statuses")}
            />
            <Select
              aria-label="Vehicle type"
              options={TYPE_OPTIONS}
              value={vehicleType}
              onChange={(value) => setVehicleType(value ?? "All Vehicle Types")}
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
              <span>{selection.count}</span> cabs selected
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
            <h2 className="text-[15px] font-display font-bold">Cab Bookings</h2>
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
            <table className="datatable data-table w-full min-w-[1000px]">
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
                {table.rows.map((cab) => {
                  const cellStyle =
                    cab.no === lastRowNo ? LAST_ROW_CELL_STYLE : undefined;
                  return (
                    <tr key={cab.no}>
                      <td style={cellStyle}>
                        <input
                          type="checkbox"
                          className="row-select size-4 rounded u-accent-color-color-primary-600"
                          checked={selection.isSelected(cab.no)}
                          onChange={() => selection.toggle(cab.no)}
                          aria-label={`Select ${cab.no}`}
                        />
                      </td>
                      {COLUMNS.map((column) => renderCell(cab, column.key, cellStyle))}
                      <td style={cellStyle}>{rowMenu(cab)}</td>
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
            {table.rows.map((cab) => (
              <div
                key={cab.no}
                className="surface-card !p-0 overflow-hidden hover:shadow-md transition-shadow"
              >
                <ImageWithBasePath
                  src={cab.image}
                  alt="Cab"
                  className="w-full h-36 object-cover"
                />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={`icon-chip ${cab.chip} size-10 shrink-0`}>
                        <i className={`${cab.chipIcon} text-[16px]`} />
                      </span>
                      <span className="min-w-0">
                        <Link
                          to={all_routes.cabDetails}
                          className="block text-[13.5px] font-bold hover:underline leading-tight truncate"
                        >
                          {cab.no}
                        </Link>
                        <span className="block text-[11px] u-color-text-tertiary truncate">
                          {cab.rider}
                        </span>
                      </span>
                    </div>
                    <span className={`badge-soft ${cab.badge} !text-[10px] shrink-0`}>
                      <i className={`${cab.icon} text-[9px]`} />
                      {cab.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[12px] mb-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-map-pin text-[13px] leading-none" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold truncate">
                        {cab.fromPlace}{" "}
                        <i className="icon-move-right text-[9px] mx-1" /> {cab.toPlace}
                      </span>
                      <span className="block text-[10.5px] u-color-text-tertiary">
                        Pickup {cab.pickup}
                      </span>
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11.5px] mb-3">
                    <span className="flex items-center gap-1.5 u-color-text-tertiary">
                      <i className="icon-truck text-[11px]" />
                      {cab.vehicle}
                    </span>
                    <span className="flex items-center gap-1.5 u-color-text-tertiary">
                      <i className="icon-user text-[11px]" />
                      {cab.driver}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t u-border-color-border-subtle">
                    <span className="text-[15px] font-bold">{cab.fare}</span>
                    <div className="flex items-center gap-1">
                      <Link
                        to={all_routes.cabDetails}
                        className="header-icon-btn !size-7"
                        title="مشاهده"
                        aria-label="مشاهده"
                      >
                        <i className="icon-eye text-[13px]" />
                      </Link>
                      {rowMenu(cab, "sm")}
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

      <CabsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <ActionModal request={action} onClose={() => setAction(null)} />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Cabs"
        selectedCount={selection.count}
      />
    </>
  );
};

export default CabsList;
