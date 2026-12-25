import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import {
  matchesGroup,
  matchesRange,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  budgetOf,
  TRIP_FILTERS,
  TRIP_TYPES,
  TRIPS,
  type Trip,
} from "./tripsListData";
import { TripsFilterDrawer } from "./tripsListModal";

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const MENU_LINK =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const TYPE_OPTIONS = toOptions(["All Types", ...TRIP_TYPES]);
const STATUS_OPTIONS = toOptions(["All Statuses", "Upcoming", "In Progress", "Completed"]);

const matchesDrawer = (trip: Trip, filters: FilterValues | null) => {
  if (!filters) return true;
  const { min, max } = TRIP_FILTERS.ranges.budget;
  return (
    matchesGroup(filters.checks.Status, trip.status) &&
    matchesGroup(filters.checks.Type, trip.type) &&
    matchesRange(filters.ranges.budget, budgetOf(trip), { min, max })
  );
};

const TripsList = () => {
  const [trips, setTrips] = useState(TRIPS);
  const [type, setType] = useState("All Types");
  const [status, setStatus] = useState("All Statuses");
  const [view, setView] = useState<"list" | "grid">("list");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(TRIP_FILTERS);

  const matchesToolbar = (trip: Trip) =>
    (type === "All Types" || trip.type === type) &&
    (status === "All Statuses" || trip.status === status);
  const visibleTrips = trips.filter(
    (trip) => matchesToolbar(trip) && matchesDrawer(trip, filters.applied),
  );
  const draftCount = trips.filter(
    (trip) => matchesToolbar(trip) && matchesDrawer(trip, filters.values),
  ).length;

  usePrelineDropdowns(`${view}:${visibleTrips.map((trip) => trip.id).join()}`);
  const selection = useRowSelection(
    visibleTrips.map((trip) => trip.id),
    trips.map((trip) => trip.id),
  );

  const askDelete = (ids: string[], bulk = false) =>
    setDeleteRequest({
      title: bulk ? "Delete selected trips?" : "Delete trip?",
      message: bulk
        ? "This action cannot be undone. The selected trips will be permanently removed."
        : "This action cannot be undone. The trip will be permanently removed.",
      onConfirm: () => {
        const targets = new Set(ids);
        setTrips((current) => current.filter((trip) => !targets.has(trip.id)));
        if (bulk) selection.clear();
      },
    });

  const rowMenu = (trip: Trip) => (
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
        <Link to={all_routes.tripDetails} className={MENU_LINK}>
          <i className="icon-eye text-[13px]" />
          مشاهده
        </Link>
        <Link to={all_routes.tripEdit} className={MENU_LINK}>
          <i className="icon-edit text-[13px]" />
          ویرایش
        </Link>
        <div className="h-px my-1 u-background-border-subtle" />
        <button
          type="button"
          className={`${MENU_ITEM} u-color-color-danger-600`}
          onClick={() => askDelete([trip.id])}
        >
          <i className="icon-trash-2 text-[13px]" />
          حذف
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="سفرها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">سفرها</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              48 trips planned this quarter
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
            <Link to={all_routes.tripAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Trip
            </Link>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="Trip type"
              options={TYPE_OPTIONS}
              value={type}
              onChange={(value) => setType(value ?? "All Types")}
            />
            <Select
              aria-label="وضعیت"
              options={STATUS_OPTIONS}
              value={status}
              onChange={(value) => setStatus(value ?? "All Statuses")}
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
            <div className="flex items-center rounded-lg overflow-hidden ms-auto u-border-1px-solid-border-subtle">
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

        {/* ============ Bulk Actions Bar (shown while rows are selected) ============ */}
        <div
          className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> trips selected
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
                onClick={() => askDelete(selection.selectedIds, true)}
              >
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>

        {/* ============ Trips Table ============ */}
        <div
          className={`${view === "list" ? "" : "hidden "}surface-card !p-0 overflow-hidden`}
        >
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[980px]">
              <thead>
                <tr>
                  <th className="w-10" scope="col">
                    <SelectAllCheckbox
                      indeterminate={selection.someSelected}
                      checked={selection.allSelected}
                      onChange={selection.toggleAll}
                      className="size-4 rounded u-accent-color-color-primary-600"
                    />
                  </th>
                  <th scope="col">Trip</th>
                  <th scope="col">مسافر</th>
                  <th scope="col">مقصد</th>
                  <th scope="col">تاریخ‌ها</th>
                  <th scope="col">نوع</th>
                  <th scope="col">بودجه</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visibleTrips.map((trip) => (
                  <tr key={trip.id}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        checked={selection.isSelected(trip.id)}
                        onChange={() => selection.toggle(trip.id)}
                        aria-label={`Select ${trip.name}`}
                      />
                    </td>
                    <td>
                      <Link
                        to={all_routes.tripDetails}
                        className="font-semibold hover:underline u-color-color-primary-600"
                      >
                        {trip.name}
                      </Link>
                    </td>
                    <td>
                      <span className="flex items-center gap-2">
                        <ImageWithBasePath
                          src={trip.avatar}
                          className="size-6 rounded-full"
                          alt={`${trip.traveler} profile photo`}
                        />
                        {trip.traveler}
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{trip.destination}</td>
                    <td className="u-color-text-tertiary">{trip.dates}</td>
                    <td>
                      <span className={`badge-soft ${trip.typeBadge}`}>{trip.type}</span>
                    </td>
                    <td className="font-semibold">{trip.budget}</td>
                    <td>
                      <span className={`badge-soft ${trip.badge}`}>{trip.status}</span>
                    </td>
                    <td>{rowMenu(trip)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ============ Grid/Card View ============ */}
        <div
          className={`${view === "grid" ? "" : "hidden "}grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5`}
        >
          {visibleTrips.map((trip) => (
            <div key={trip.id} className="surface-card p-4">
              <div className="flex items-start justify-between gap-2 mb-3">
                <Link
                  to={all_routes.tripDetails}
                  className="text-[13px] font-semibold hover:underline"
                >
                  {trip.name}
                </Link>
                <span className={`badge-soft ${trip.badge} !text-[10px]`}>
                  {trip.status}
                </span>
              </div>
              <span className="flex items-center gap-2 text-[12px]">
                <ImageWithBasePath
                  src={trip.avatar}
                  className="size-6 rounded-full"
                  alt={`${trip.traveler} profile photo`}
                />
                {trip.traveler}
              </span>
              <div className="flex items-center justify-between text-[12px] mt-2.5">
                <span className="u-color-text-tertiary">مقصد</span>
                <span className="font-medium">{trip.destination}</span>
              </div>
              <div className="flex items-center justify-between text-[12px] mt-1.5">
                <span className="u-color-text-tertiary">تاریخ‌ها</span>
                <span className="font-medium">{trip.dates}</span>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
                <span className={`badge-soft ${trip.typeBadge}`}>{trip.type}</span>
                <span className="text-[13px] font-semibold">{trip.budget}</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      <TripsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <ConfirmDeleteModal
        request={deleteRequest}
        onClose={() => setDeleteRequest(null)}
      />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Trips"
        selectedCount={selection.count}
      />
    </>
  );
};

export default TripsList;
