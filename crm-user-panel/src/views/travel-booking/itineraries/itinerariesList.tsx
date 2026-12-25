import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import {
  matchesGroup,
  matchesSelect,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  ITINERARIES,
  ITINERARY_FILTERS,
  lengthBandOf,
  sharingOf,
  type Itinerary,
} from "./itinerariesListData";
import { ItinerariesFilterDrawer } from "./itinerariesListModal";

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const MENU_LINK =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const TRIP_OPTIONS = ["All Trips", "London Business Trip", "Bali Team Retreat"].map(
  (value) => ({ value, label: value }),
);

const matchesDrawer = (itinerary: Itinerary, filters: FilterValues | null) => {
  if (!filters) return true;
  return (
    matchesGroup(filters.checks.Status, itinerary.status) &&
    matchesGroup(filters.checks.Length, lengthBandOf(itinerary)) &&
    matchesSelect(filters.selects.sharing, "All Itineraries", sharingOf(itinerary))
  );
};

const ItinerariesList = () => {
  const [itineraries, setItineraries] = useState(ITINERARIES);
  const [trip, setTrip] = useState("All Trips");
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const filters = useFilterDrawer(ITINERARY_FILTERS);

  const query = search.trim().toLowerCase();
  const matchesToolbar = (itinerary: Itinerary) =>
    (trip === "All Trips" || itinerary.trip === trip) &&
    (!query ||
      `${itinerary.name} ${itinerary.trip}`.toLowerCase().includes(query));
  const visibleItineraries = itineraries.filter(
    (itinerary) =>
      matchesToolbar(itinerary) && matchesDrawer(itinerary, filters.applied),
  );
  const draftCount = itineraries.filter(
    (itinerary) =>
      matchesToolbar(itinerary) && matchesDrawer(itinerary, filters.values),
  ).length;

  usePrelineDropdowns(visibleItineraries.map((entry) => entry.name).join());
  const selection = useRowSelection(
    visibleItineraries.map((entry) => entry.name),
    itineraries.map((entry) => entry.name),
  );

  const askDelete = (names: string[], bulk = false) =>
    setDeleteRequest({
      title: bulk ? "Delete selected itineraries?" : "Delete itinerary?",
      message: bulk
        ? "This action cannot be undone. The selected itineraries will be permanently removed."
        : "This action cannot be undone. The itinerary will be permanently removed.",
      onConfirm: () => {
        const targets = new Set(names);
        setItineraries((current) =>
          current.filter((entry) => !targets.has(entry.name)),
        );
        if (bulk) selection.clear();
      },
    });

  return (
    <>
      <Breadcrumb title="برنامه سفر" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">برنامه سفر</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              284 itineraries across 48 trips
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={all_routes.dayPlanner}
              className="btn btn-outline !text-[12.5px]"
            >
              <i className="icon-calendar-days text-[13px]" />
              Day Planner
            </Link>
            <Link
              to={all_routes.itineraryAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Create Itinerary
            </Link>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search itineraries…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="Trip"
              options={TRIP_OPTIONS}
              value={trip}
              onChange={(value) => setTrip(value ?? "All Trips")}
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
              <span>{selection.count}</span> itineraries selected
            </p>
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

        {/* ============ Itineraries Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[900px]">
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
                  <th scope="col">Itinerary</th>
                  <th scope="col">Trip</th>
                  <th scope="col">Days</th>
                  <th scope="col">فعالیت‌ها</th>
                  <th scope="col">Shared With</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visibleItineraries.map((itinerary) => (
                  <tr key={itinerary.name}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        checked={selection.isSelected(itinerary.name)}
                        onChange={() => selection.toggle(itinerary.name)}
                        aria-label={`Select ${itinerary.name}`}
                      />
                    </td>
                    <td>
                      <Link
                        to={all_routes.itineraryDetails}
                        className="font-semibold hover:underline u-color-color-primary-600"
                      >
                        {itinerary.name}
                      </Link>
                    </td>
                    <td className="u-color-text-tertiary">{itinerary.trip}</td>
                    <td className="u-color-text-tertiary">{itinerary.days}</td>
                    <td className="u-color-text-tertiary">{itinerary.activities}</td>
                    <td>
                      <div className="flex -space-x-2">
                        {itinerary.avatars.map((avatar) => (
                          <ImageWithBasePath
                            key={avatar}
                            src={avatar}
                            className="size-6 rounded-full border-2 u-border-color-surface-base"
                            alt={`Traveler on ${itinerary.name}`}
                          />
                        ))}
                      </div>
                    </td>
                    <td>
                      <span className={`badge-soft ${itinerary.badge}`}>
                        {itinerary.status}
                      </span>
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
                          <i className="icon-more-vertical text-[14px]" />
                        </button>
                        <div
                          className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-44 surface-card !p-1.5 z-50"
                          role="menu"
                          aria-orientation="vertical"
                        >
                          <Link to={all_routes.itineraryDetails} className={MENU_LINK}>
                            <i className="icon-eye text-[13px]" />
                            مشاهده
                          </Link>
                          <Link to={all_routes.itineraryEdit} className={MENU_LINK}>
                            <i className="icon-edit text-[13px]" />
                            ویرایش
                          </Link>
                          <Link
                            to={all_routes.itineraryDocuments}
                            className={MENU_LINK}
                          >
                            <i className="icon-folder text-[13px]" />
                            اسناد
                          </Link>
                          <div className="h-px my-1 u-background-border-subtle" />
                          <button
                            type="button"
                            className={`${MENU_ITEM} u-color-color-danger-600`}
                            onClick={() => askDelete([itinerary.name])}
                          >
                            <i className="icon-trash-2 text-[13px]" />
                            حذف
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <ItinerariesFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <ConfirmDeleteModal
        request={deleteRequest}
        onClose={() => setDeleteRequest(null)}
      />
    </>
  );
};

export default ItinerariesList;
