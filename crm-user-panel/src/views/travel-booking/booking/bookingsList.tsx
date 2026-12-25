import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import {
  matchesGroup,
  matchesRange,
  matchesSelect,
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
  amountOf,
  BOOKING_FILTERS,
  BOOKING_STATUSES,
  BOOKINGS,
  serviceTypeOf,
  type Booking,
} from "./bookingsListData";
import { BookingsFilterDrawer } from "./bookingsListModal";

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const MENU_LINK =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const STATUS_OPTIONS = ["All Statuses", ...BOOKING_STATUSES].map((value) => ({
  value,
  label: value,
}));

const matchesDrawer = (booking: Booking, filters: FilterValues | null) => {
  if (!filters) return true;
  const { min, max } = BOOKING_FILTERS.ranges.amount;
  return (
    matchesGroup(filters.checks.Status, booking.status) &&
    matchesGroup(filters.checks.Payment, booking.payment) &&
    matchesSelect(filters.selects.service, "All Services", serviceTypeOf(booking)) &&
    matchesRange(filters.ranges.amount, amountOf(booking), { min, max })
  );
};

const BookingsList = () => {
  const [bookings, setBookings] = useState(BOOKINGS);
  const [status, setStatus] = useState("All Statuses");
  const [view, setView] = useState<"list" | "grid">("list");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(BOOKING_FILTERS);

  const matchesToolbar = (booking: Booking) =>
    status === "All Statuses" || booking.status === status;
  const visibleBookings = bookings.filter(
    (booking) => matchesToolbar(booking) && matchesDrawer(booking, filters.applied),
  );
  const draftCount = bookings.filter(
    (booking) => matchesToolbar(booking) && matchesDrawer(booking, filters.values),
  ).length;

  usePrelineDropdowns(
    `${view}:${visibleBookings.map((booking) => booking.no).join()}`,
  );
  const selection = useRowSelection(
    visibleBookings.map((booking) => booking.no),
    bookings.map((booking) => booking.no),
  );

  const askDelete = (nos: string[], bulk = false) =>
    setDeleteRequest({
      title: bulk ? "Delete selected bookings?" : "Delete booking?",
      message: bulk
        ? "This action cannot be undone. The selected bookings will be permanently removed."
        : "This action cannot be undone. The booking will be permanently removed.",
      onConfirm: () => {
        const targets = new Set(nos);
        setBookings((current) =>
          current.filter((booking) => !targets.has(booking.no)),
        );
        if (bulk) selection.clear();
      },
    });

  const rowMenu = (booking: Booking, size: "sm" | "md" = "md") => (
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
        className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
        role="menu"
        aria-orientation="vertical"
      >
        <Link to={all_routes.bookingDetails} className={MENU_LINK}>
          <i className="icon-eye text-[13px]" />
          مشاهده
        </Link>
        <Link to={all_routes.bookingEdit} className={MENU_LINK}>
          <i className="icon-edit text-[13px]" />
          ویرایش
        </Link>
        <Link to={all_routes.bookingPayment} className={MENU_LINK}>
          <i className="icon-credit-card text-[13px]" />
          پرداخت
        </Link>
        <div className="h-px my-1 u-background-border-subtle" />
        <button
          type="button"
          className={`${MENU_ITEM} u-color-color-danger-600`}
          onClick={() => askDelete([booking.no])}
        >
          <i className="icon-trash-2 text-[13px]" />
          حذف
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="رزروها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">رزروها</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              2,184 bookings this year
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
              to={all_routes.bookingAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              New Booking
            </Link>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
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
              <span>{selection.count}</span> bookings selected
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

        {/* ============ Bookings Table ============ */}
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
                  <th scope="col">Booking</th>
                  <th scope="col">Guest</th>
                  <th scope="col">Service</th>
                  <th scope="col">مبلغ</th>
                  <th scope="col">پرداخت</th>
                  <th scope="col">تاریخ</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visibleBookings.map((booking) => (
                  <tr key={booking.no}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        checked={selection.isSelected(booking.no)}
                        onChange={() => selection.toggle(booking.no)}
                        aria-label={`Select ${booking.no}`}
                      />
                    </td>
                    <td>
                      <Link
                        to={all_routes.bookingDetails}
                        className="font-semibold hover:underline u-color-color-primary-600"
                      >
                        {booking.no}
                      </Link>
                    </td>
                    <td>
                      <span className="flex items-center gap-2">
                        <ImageWithBasePath
                          src={booking.avatar}
                          className="size-6 rounded-full"
                          alt={`${booking.guest} profile photo`}
                        />
                        {booking.guest}
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{booking.service}</td>
                    <td className="font-semibold">{booking.amount}</td>
                    <td>
                      <span className={`badge-soft ${booking.paymentBadge}`}>
                        {booking.payment}
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{booking.date}</td>
                    <td>
                      <span className={`badge-soft ${booking.badge}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td>{rowMenu(booking)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ============ Grid/Card View ============ */}
        <div
          className={`${view === "grid" ? "" : "hidden "}grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 items-stretch`}
        >
          {visibleBookings.map((booking) => (
            <div
              key={booking.no}
              className="surface-card !p-0 overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col"
            >
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ImageWithBasePath
                      src={booking.avatar}
                      className="size-10 rounded-full object-cover shrink-0 ring-2 ring-[var(--surface-raised)]"
                      alt={`${booking.guest} profile photo`}
                    />
                    <span className="min-w-0">
                      <Link
                        to={all_routes.bookingDetails}
                        className="block text-[13.5px] font-bold hover:underline leading-tight truncate"
                      >
                        {booking.guest}
                      </Link>
                      <span className="block text-[11px] text-tertiary truncate">
                        {booking.no}
                      </span>
                    </span>
                  </div>
                  <span className={`badge-soft ${booking.badge} !text-[10px] shrink-0`}>
                    {booking.status}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[12px] mb-2.5 p-2.5 rounded-lg bg-sunken">
                  <span className={`icon-chip ${booking.chip} size-8 shrink-0`}>
                    <i className={`${booking.serviceIcon} text-[13px] leading-none`} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold truncate">
                      {booking.service}
                    </span>
                    <span className="block text-[10.5px] text-tertiary">
                      {booking.ref}
                    </span>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] mb-2.5">
                  {booking.metas.map((meta) => (
                    <span
                      key={meta.text}
                      className="flex items-center gap-1.5 text-tertiary"
                    >
                      <i className={`${meta.icon} text-[11px]`} />
                      {meta.text}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-[11.5px] mb-3">
                  <span className="inline-flex items-center gap-1 text-tertiary">
                    <i className="icon-calendar text-[11px]" />
                    {booking.date}
                  </span>
                  <span className={`badge-soft ${booking.paymentBadge} !text-[10px]`}>
                    {booking.payment}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 mt-auto border-t border-color-subtle">
                  <span className="text-[15px] font-bold">{booking.amount}</span>
                  <div className="flex items-center gap-1">
                    <Link
                      to={all_routes.bookingDetails}
                      className="header-icon-btn !size-7"
                      title="مشاهده"
                      aria-label="مشاهده"
                    >
                      <i className="icon-eye text-[13px]" />
                    </Link>
                    {rowMenu(booking, "sm")}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <BookingsFilterDrawer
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
        entity="Bookings"
        selectedCount={selection.count}
      />
    </>
  );
};

export default BookingsList;
