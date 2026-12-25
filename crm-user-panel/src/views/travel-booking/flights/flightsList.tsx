import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  DataTableLength,
  DataTablePagination,
  DataTableSearch,
  DataTableTh,
} from "../../../components/data-table/DataTableControls";
import { ManageColumnsList } from "../../../components/data-table/ManageColumns";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import DateRangePicker from "../../../components/date-range-picker/DateRangePicker";
import {
  matchesGroup,
  matchesRange,
  matchesSelect,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import ShareModal from "../../../components/modal/ShareModal";
import Select from "../../../components/select/Select";
import { LAST_ROW_CELL_STYLE, useDataTable } from "../../../hooks/useDataTable";
import { useManagedColumns } from "../../../hooks/useManagedColumns";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  AIRLINES,
  fareOf,
  FLIGHT_CLASSES,
  FLIGHT_FILTERS,
  FLIGHT_STATUSES,
  FLIGHTS,
  type Flight,
} from "./flightsListData";
import { FlightsFilterDrawer } from "./flightsListModal";

type ColumnKey =
  | "no"
  | "airline"
  | "route"
  | "departure"
  | "arrival"
  | "aircraft"
  | "seats"
  | "status";

const COLUMNS: { key: ColumnKey; label: string }[] = [
  { key: "no", label: "Flight" },
  { key: "airline", label: "Airline" },
  { key: "route", label: "Route" },
  { key: "departure", label: "Departure" },
  { key: "arrival", label: "Arrival" },
  { key: "aircraft", label: "Aircraft" },
  { key: "seats", label: "Seats" },
  { key: "status", label: "Status" },
];
// Sort index of each column (column 0 is the checkbox).
const COLUMN_INDEX = Object.fromEntries(
  COLUMNS.map((column, index) => [column.key, index + 1]),
) as Record<ColumnKey, number>;

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const MENU_LINK =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const AIRLINE_OPTIONS = toOptions(["All Airlines", ...AIRLINES]);
const STATUS_OPTIONS = toOptions(["All Statuses", ...FLIGHT_STATUSES]);
const CLASS_OPTIONS = toOptions(["All Classes", ...FLIGHT_CLASSES]);

type ActionKind = "reschedule" | "delay" | "cancel" | "delete";
const ACTIONS: Record<ActionKind, Omit<ActionRequest, "onConfirm"> & { titleBulk: string }> = {
  reschedule: {
    title: "Reschedule flight?",
    titleBulk: "Reschedule flights?",
    message:
      "You will be able to choose a new departure and arrival time for this flight.",
    icon: "icon-calendar-clock",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "Reschedule",
  },
  delay: {
    title: "Mark flight as delayed?",
    titleBulk: "Mark flights as delayed?",
    message: "Passengers will be notified of the updated departure time.",
    icon: "icon-clock",
    bg: "var(--color-warning-100)",
    color: "var(--color-warning-700)",
    confirmBg: "var(--color-warning-600)",
    confirmLabel: "Mark Delayed",
  },
  cancel: {
    title: "Cancel flight?",
    titleBulk: "Cancel flights?",
    message:
      "The flight will be marked as cancelled and passengers will be notified.",
    icon: "icon-x-circle",
    bg: "var(--color-warning-100)",
    color: "var(--color-warning-700)",
    confirmBg: "var(--color-warning-600)",
    confirmLabel: "Cancel Flight",
  },
  delete: {
    title: "Delete flight?",
    titleBulk: "Delete flights?",
    message:
      "This action cannot be undone. The flight will be permanently removed.",
    icon: "icon-trash-2",
    bg: "var(--color-danger-100)",
    color: "var(--color-danger-700)",
    confirmBg: "var(--color-danger-600)",
    confirmLabel: "Delete",
  },
};

const CANCELLED = {
  badge: "badge-danger",
  icon: "icon-x-circle",
  status: "Cancelled",
};

const cellText = (flight: Flight, key: ColumnKey) => {
  switch (key) {
    case "no":
      return flight.no;
    case "airline":
      return flight.airline;
    case "route":
      return `${flight.from} ${flight.to}`;
    case "departure":
      return flight.departure;
    case "arrival":
      return flight.arrival;
    case "aircraft":
      return flight.aircraft;
    case "seats":
      return flight.seats;
    case "status":
      return flight.status;
  }
};

const matchesDrawer = (flight: Flight, filters: FilterValues | null) => {
  if (!filters) return true;
  const { min, max } = FLIGHT_FILTERS.ranges.fare;
  return (
    matchesGroup(filters.checks.Status, flight.status.split(" ")[0] === "Delayed" ? "Delayed" : flight.status) &&
    matchesSelect(filters.selects.aircraft, "All Aircraft", flight.aircraft) &&
    matchesRange(filters.ranges.fare, fareOf(flight), { min, max })
  );
};

const FlightsList = () => {
  const [flights, setFlights] = useState(FLIGHTS);
  const [airline, setAirline] = useState("All Airlines");
  const [status, setStatus] = useState("All Statuses");
  const [cabinClass, setCabinClass] = useState("All Classes");
  const [view, setView] = useState<"list" | "grid">("grid");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(FLIGHT_FILTERS);
  const columns = useManagedColumns(COLUMNS);

  // The rows carry no cabin class, so that select only narrows the drawer's Class group.
  const matchesToolbar = (flight: Flight) =>
    (airline === "All Airlines" || flight.airline === airline) &&
    (status === "All Statuses" || flight.status.startsWith(status));
  const visibleFlights = flights.filter(
    (flight) => matchesToolbar(flight) && matchesDrawer(flight, filters.applied),
  );
  const draftCount = flights.filter(
    (flight) => matchesToolbar(flight) && matchesDrawer(flight, filters.values),
  ).length;

  const table = useDataTable(visibleFlights, {
    cellText: (flight, column) => cellText(flight, COLUMNS[column - 1]?.key ?? "no"),
    rowText: (flight) => COLUMNS.map((column) => cellText(flight, column.key)).join("\n"),
    sortValue: (flight, column) => {
      const key = COLUMNS[column - 1]?.key;
      if (key === "seats") return Number(flight.seats.split("/")[0].trim());
      return undefined;
    },
  });
  usePrelineDropdowns(
    `${view}:${table.rows.map((flight) => `${flight.no}:${flight.status}`).join()}`,
  );
  const selection = useRowSelection(
    table.rows.map((flight) => flight.no),
    flights.map((flight) => flight.no),
  );

  const applyAction = (kind: ActionKind, nos: string[]) => {
    const targets = new Set(nos);
    if (kind === "delete") {
      setFlights((current) => current.filter((flight) => !targets.has(flight.no)));
      return;
    }
    if (kind === "reschedule") return;
    setFlights((current) =>
      current.map((flight) => {
        if (!targets.has(flight.no)) return flight;
        if (kind === "cancel") return { ...flight, ...CANCELLED, cancelled: true };
        return {
          ...flight,
          status: "Delayed 20m",
          badge: "badge-warning",
          icon: "icon-alert-circle",
        };
      }),
    );
  };

  const openAction = (kind: ActionKind, nos: string[], bulk = false) => {
    const { titleBulk, ...copy } = ACTIONS[kind];
    setAction({
      ...copy,
      title: bulk ? titleBulk : copy.title,
      message: bulk ? `This will apply to ${nos.length} selected item(s).` : copy.message,
      onConfirm: () => {
        applyAction(kind, nos);
        if (bulk) selection.clear();
      },
    });
  };

  const lastRowNo = table.rows[table.rows.length - 1]?.no;

  const rowMenu = (flight: Flight) => (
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
        className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
        role="menu"
        aria-orientation="vertical"
      >
        <Link to={all_routes.flightDetails} className={MENU_LINK}>
          <i className="icon-eye text-[13px]" />
          مشاهده
        </Link>
        <Link to={all_routes.flightEdit} className={MENU_LINK}>
          <i className="icon-edit text-[13px]" />
          ویرایش
        </Link>
        <button
          type="button"
          className={MENU_ITEM}
          onClick={() => openAction("reschedule", [flight.no])}
        >
          <i className="icon-calendar-clock text-[13px]" />
          Reschedule
        </button>
        <button type="button" className={MENU_ITEM} onClick={() => setShareOpen(true)}>
          <i className="icon-share-2 text-[13px]" />
          اشتراک‌گذاری
        </button>
        <div className="h-px my-1 u-background-border-subtle" />
        <button
          type="button"
          className={`${MENU_ITEM} u-color-color-danger-600`}
          onClick={() => openAction("cancel", [flight.no])}
        >
          <i className="icon-x-circle text-[13px]" />
          Cancel Flight
        </button>
      </div>
    </div>
  );

  const renderCell = (flight: Flight, key: ColumnKey, cellStyle?: CSSProperties) => {
    switch (key) {
      case "no":
        return (
          <td key={key} style={cellStyle}>
            <Link
              to={all_routes.flightDetails}
              className="font-semibold hover:underline u-color-color-primary-600"
            >
              {flight.no}
            </Link>
          </td>
        );
      case "route":
        return (
          <td key={key} style={cellStyle}>
            {flight.from}{" "}
            <i className="icon-plane text-[10px] mx-1 u-color-text-tertiary" />{" "}
            {flight.to}
          </td>
        );
      case "seats":
        return (
          <td key={key} style={cellStyle}>
            {flight.seats}
          </td>
        );
      case "status":
        return (
          <td key={key} style={cellStyle}>
            <span className={`badge-soft ${flight.badge}`}>
              <i className={`${flight.icon} text-[9px]`} />
              {flight.status}
            </span>
          </td>
        );
      default:
        return (
          <td key={key} className="u-color-text-tertiary" style={cellStyle}>
            {cellText(flight, key)}
          </td>
        );
    }
  };

  return (
    <>
      <Breadcrumb title="پروازها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">پروازها</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              1,248 scheduled flights across 24 airlines
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={all_routes.flightsImport}
              className="btn btn-outline !text-[12.5px]"
            >
              <i className="icon-file-up text-[13px]" />
              ورود اطلاعات
            </Link>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link
              to={all_routes.flightAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Add Flight
            </Link>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="شرکت هواپیمایی"
              options={AIRLINE_OPTIONS}
              value={airline}
              onChange={(value) => setAirline(value ?? "All Airlines")}
            />
            <Select
              aria-label="Flight status"
              options={STATUS_OPTIONS}
              value={status}
              onChange={(value) => setStatus(value ?? "All Statuses")}
            />
            <Select
              aria-label="Cabin class"
              options={CLASS_OPTIONS}
              value={cabinClass}
              onChange={(value) => setCabinClass(value ?? "All Classes")}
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
            <div className="hs-dropdown [--auto-close:outside] relative ms-auto">
              <button
                type="button"
                className="hs-dropdown-toggle btn btn-outline !text-[12.5px] !rounded-[5px]"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                <i className="icon-columns-3 text-[13px]" />
                ستون‌ها
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration w-56 surface-card !p-2 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <p className="px-2 py-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  مدیریت ستون‌ها
                </p>
                <ManageColumnsList manager={columns} />
              </div>
            </div>
          </div>
        </div>

        {/* ============ Bulk Actions Bar (shown while rows are selected) ============ */}
        <div
          className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> flights selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => openAction("reschedule", selection.selectedIds, true)}
              >
                <i className="icon-calendar-clock text-[12px]" />
                Reschedule
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => openAction("delay", selection.selectedIds, true)}
              >
                <i className="icon-clock text-[12px]" />
                Mark Delayed
              </button>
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
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => openAction("cancel", selection.selectedIds, true)}
              >
                <i className="icon-x-circle text-[12px]" />
                انصراف
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-200"
                onClick={() => openAction("delete", selection.selectedIds, true)}
              >
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>

        {/* ============ Data Table ============ */}
        <div className="surface-card !p-3.5 overflow-hidden">
          <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
            <h2 className="text-[15px] font-display font-bold">Flight List</h2>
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
                  {columns.visible.map((key) => (
                    <DataTableTh
                      key={key}
                      column={COLUMN_INDEX[key]}
                      sort={table.sort}
                      onSort={table.toggleSort}
                    >
                      {COLUMNS[COLUMN_INDEX[key] - 1].label}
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
                {table.rows.map((flight) => {
                  const cellStyle =
                    flight.no === lastRowNo ? LAST_ROW_CELL_STYLE : undefined;
                  return (
                    <tr key={flight.no}>
                      <td style={cellStyle}>
                        <input
                          type="checkbox"
                          className="row-select size-4 rounded u-accent-color-color-primary-600"
                          checked={selection.isSelected(flight.no)}
                          onChange={() => selection.toggle(flight.no)}
                          aria-label={`Select ${flight.no}`}
                        />
                      </td>
                      {columns.visible.map((key) => renderCell(flight, key, cellStyle))}
                      <td style={cellStyle}>{rowMenu(flight)}</td>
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
            {table.rows.map((flight) => (
              <div
                key={flight.no}
                className="surface-card !p-0 overflow-hidden hover:shadow-md transition-shadow"
              >
                <ImageWithBasePath
                  src={flight.image}
                  alt={flight.airline}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`grid place-items-center size-9 rounded-lg text-[12px] font-bold shrink-0 ${flight.chipClass}`}
                      >
                        {flight.initials}
                      </span>
                      <span className="min-w-0">
                        <Link
                          to={all_routes.flightDetails}
                          className="block text-[13.5px] font-bold hover:underline leading-tight truncate"
                        >
                          {flight.no}
                        </Link>
                        <span className="block text-[11px] u-color-text-tertiary truncate">
                          {flight.subtitle}
                        </span>
                      </span>
                    </div>
                    <span
                      className={`badge-soft ${flight.badge} !text-[10px] shrink-0`}
                    >
                      <i className={`${flight.icon} text-[9px]`} />
                      {flight.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="text-center shrink-0">
                      <p
                        className={`text-[15px] font-bold leading-tight${flight.cancelled ? " u-color-text-tertiary line-through" : ""}`}
                      >
                        {flight.depTime}
                      </p>
                      <p className="text-[10.5px] font-semibold u-color-text-tertiary">
                        {flight.from}
                      </p>
                    </div>
                    <div className="flex-1 relative h-4 flex items-center">
                      <div className="w-full border-t border-dashed u-border-color-border-subtle" />
                      <i
                        className={
                          flight.cancelled
                            ? "icon-x text-[11px] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 u-color-color-danger-600 u-background-surface-base"
                            : "icon-plane text-[11px] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 u-color-color-primary-600 u-background-surface-base"
                        }
                      />
                    </div>
                    <div className="text-center shrink-0">
                      <p
                        className={`text-[15px] font-bold leading-tight${flight.cancelled ? " u-color-text-tertiary line-through" : ""}`}
                      >
                        {flight.arrTime}
                      </p>
                      <p className="text-[10.5px] font-semibold u-color-text-tertiary">
                        {flight.to}
                      </p>
                    </div>
                  </div>
                  <p className="text-center text-[10.5px] mb-3 u-color-text-tertiary">
                    {flight.duration}
                  </p>
                  <div className="flex items-center justify-between text-[11px] mb-1.5">
                    <span className="u-color-text-tertiary">Load factor</span>
                    <span className="font-semibold">{flight.load}</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken mb-3">
                    <div className={`h-full rounded-full ${flight.barClass}`} />
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t u-border-color-border-subtle">
                    <span className="text-[13px] font-bold u-color-color-primary-600">
                      {flight.price}
                    </span>
                    <div className="flex items-center gap-1">
                      <Link
                        to={all_routes.flightDetails}
                        className="header-icon-btn !size-7"
                        title="مشاهده"
                        aria-label="مشاهده"
                      >
                        <i className="icon-eye text-[13px]" />
                      </Link>
                      {rowMenu(flight)}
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

      <FlightsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <ActionModal request={action} onClose={() => setAction(null)} />
      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        title="Share Flight"
        link="https://dreamsadmin-travel.com/flights/DL-1842"
      />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Flights"
        selectedCount={selection.count}
      />
    </>
  );
};

export default FlightsList;
