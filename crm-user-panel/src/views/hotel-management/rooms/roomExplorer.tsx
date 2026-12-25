import { useState } from "react";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import {
  AddRoomModal,
  AddRoomSuccessModal,
  RoomAvailabilityModal,
  RoomPricingModal,
} from "./roomsModal";

const toOptions = (values: string[]) =>
  values.map((value) => ({ value, label: value }));
const STATUS_OPTIONS = toOptions([
  "All Statuses",
  "Available",
  "Occupied",
  "Maintenance",
]);

const FLOOR_TABS = [
  { floor: "all", label: "All Floors" },
  { floor: "1", label: "1st" },
  { floor: "2", label: "2nd" },
  { floor: "3", label: "3rd" },
  { floor: "4", label: "4th" },
  { floor: "5", label: "5th" },
];

type Overlay = "availability" | "pricing" | "add" | "added" | null;

const RoomExplorer = () => {
  const [status, setStatus] = useState("All Statuses");
  const [floor, setFloor] = useState("all");
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [addedMessage, setAddedMessage] = useState("");


  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Room Explorer
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              86 rooms across 5 floors
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setOverlay("availability")}
            >
              <i className="icon-calendar-days text-[13px]" />
              Availability
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setOverlay("pricing")}
            >
              <i className="icon-dollar-sign text-[13px]" />
              Pricing
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => setOverlay("add")}
            >
              <i className="icon-plus text-[13px]" />
              Add Room
            </button>
          </div>
        </div>
        {/* ============ Filters ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search room number or type…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
            <div
              id="floorFilterTabs"
              className="flex items-center gap-1.5 flex-wrap"
            >
              {FLOOR_TABS.map((tab) => (
                <button
                  key={tab.floor}
                  type="button"
                  className={`btn ${floor === tab.floor ? "btn-primary" : "btn-outline"} !text-[12px] !py-1.5`}
                  onClick={() => setFloor(tab.floor)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <Select
              aria-label="وضعیت"
              options={STATUS_OPTIONS}
              value={status}
              onChange={(value) => setStatus(value ?? "All Statuses")}
            />
          </div>
        </div>
        {/* ============ Room List ============ */}
        <div id="roomList" className="space-y-2.5">
          <Link
            to={all_routes.roomGallery}
            className={`surface-card is-interactive p-3.5 flex items-center gap-3.5 block${floor !== "all" && floor !== "2" ? " hidden" : ""}`}
          >
            <span className="icon-chip is-primary size-12 shrink-0">
              <i className="icon-bed-double text-[19px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[13.5px] font-semibold truncate">
                  Deluxe King — 204
                </p>
                <span className="badge-soft badge-success shrink-0">
                  در دسترس
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                2nd Floor · 2 Guests · 32 m²
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <i className="icon-wifi text-[13px] u-color-text-tertiary" />
              <i className="icon-tv text-[13px] u-color-text-tertiary" />
              <i className="icon-bath text-[13px] u-color-text-tertiary" />
              <i className="icon-snowflake text-[13px] u-color-text-tertiary" />
            </div>
            <span className="text-[14px] font-display font-bold shrink-0 u-color-color-primary-600">
              $240
              <span className="text-[10.5px] font-normal u-color-text-tertiary">
                /night
              </span>
            </span>
          </Link>
          <Link
            to={all_routes.roomGallery}
            className={`surface-card is-interactive p-3.5 flex items-center gap-3.5 block${floor !== "all" && floor !== "5" ? " hidden" : ""}`}
          >
            <span className="icon-chip is-danger size-12 shrink-0">
              <i className="icon-bed-double text-[19px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[13.5px] font-semibold truncate">
                  Executive Suite — 512
                </p>
                <span className="badge-soft badge-danger shrink-0">
                  اشغال
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                5th Floor · 3 Guests · 54 m²
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <i className="icon-wifi text-[13px] u-color-text-tertiary" />
              <i className="icon-tv text-[13px] u-color-text-tertiary" />
              <i className="icon-coffee text-[13px] u-color-text-tertiary" />
              <i className="icon-mountain text-[13px] u-color-text-tertiary" />
            </div>
            <span className="text-[14px] font-display font-bold shrink-0 u-color-color-primary-600">
              $420
              <span className="text-[10.5px] font-normal u-color-text-tertiary">
                /night
              </span>
            </span>
          </Link>
          <Link
            to={all_routes.roomGallery}
            className={`surface-card is-interactive p-3.5 flex items-center gap-3.5 block${floor !== "all" && floor !== "1" ? " hidden" : ""}`}
          >
            <span className="icon-chip is-warning size-12 shrink-0">
              <i className="icon-wrench text-[19px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[13.5px] font-semibold truncate">
                  Standard Twin — 118
                </p>
                <span className="badge-soft badge-warning shrink-0">
                  Maintenance
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                1st Floor · 2 Guests · 24 m²
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <i className="icon-wifi text-[13px] u-color-text-tertiary" />
              <i className="icon-tv text-[13px] u-color-text-tertiary" />
              <i className="icon-wind text-[13px] u-color-text-tertiary" />
            </div>
            <span className="text-[14px] font-display font-bold shrink-0 u-color-color-primary-600">
              $160
              <span className="text-[10.5px] font-normal u-color-text-tertiary">
                /night
              </span>
            </span>
          </Link>
          <Link
            to={all_routes.roomGallery}
            className={`surface-card is-interactive p-3.5 flex items-center gap-3.5 block${floor !== "all" && floor !== "3" ? " hidden" : ""}`}
          >
            <span className="icon-chip is-info size-12 shrink-0">
              <i className="icon-bed-double text-[19px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[13.5px] font-semibold truncate">
                  Ocean View Queen — 305
                </p>
                <span className="badge-soft badge-success shrink-0">
                  در دسترس
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                3rd Floor · 2 Guests · 30 m²
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <i className="icon-wifi text-[13px] u-color-text-tertiary" />
              <i className="icon-bath text-[13px] u-color-text-tertiary" />
              <i className="icon-umbrella text-[13px] u-color-text-tertiary" />
            </div>
            <span className="text-[14px] font-display font-bold shrink-0 u-color-color-primary-600">
              $290
              <span className="text-[10.5px] font-normal u-color-text-tertiary">
                /night
              </span>
            </span>
          </Link>
          <Link
            to={all_routes.roomGallery}
            className={`surface-card is-interactive p-3.5 flex items-center gap-3.5 block${floor !== "all" && floor !== "4" ? " hidden" : ""}`}
          >
            <span className="icon-chip is-danger size-12 shrink-0">
              <i className="icon-bed-double text-[19px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[13.5px] font-semibold truncate">
                  Family Suite — 410
                </p>
                <span className="badge-soft badge-danger shrink-0">
                  اشغال
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                4th Floor · 4 Guests · 48 m²
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <i className="icon-wifi text-[13px] u-color-text-tertiary" />
              <i className="icon-tv text-[13px] u-color-text-tertiary" />
              <i className="icon-bath text-[13px] u-color-text-tertiary" />
              <i className="icon-coffee text-[13px] u-color-text-tertiary" />
            </div>
            <span className="text-[14px] font-display font-bold shrink-0 u-color-color-primary-600">
              $360
              <span className="text-[10.5px] font-normal u-color-text-tertiary">
                /night
              </span>
            </span>
          </Link>
          <Link
            to={all_routes.roomGallery}
            className={`surface-card is-interactive p-3.5 flex items-center gap-3.5 block${floor !== "all" && floor !== "6" ? " hidden" : ""}`}
          >
            <span className="icon-chip is-accent size-12 shrink-0">
              <i className="icon-bed-double text-[19px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[13.5px] font-semibold truncate">
                  Penthouse Loft — 601
                </p>
                <span className="badge-soft badge-success shrink-0">
                  در دسترس
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                6th Floor · 4 Guests · 72 m²
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <i className="icon-wifi text-[13px] u-color-text-tertiary" />
              <i className="icon-tv text-[13px] u-color-text-tertiary" />
              <i className="icon-mountain text-[13px] u-color-text-tertiary" />
              <i className="icon-umbrella text-[13px] u-color-text-tertiary" />
            </div>
            <span className="text-[14px] font-display font-bold shrink-0 u-color-color-primary-600">
              $680
              <span className="text-[10.5px] font-normal u-color-text-tertiary">
                /night
              </span>
            </span>
          </Link>
          <Link
            to={all_routes.roomGallery}
            className={`surface-card is-interactive p-3.5 flex items-center gap-3.5 block${floor !== "all" && floor !== "1" ? " hidden" : ""}`}
          >
            <span className="grid place-items-center size-12 rounded-lg shrink-0 u-background-surface-sunken_color-text-tertiary">
              <i className="icon-bed-double text-[19px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[13.5px] font-semibold truncate">
                  Standard Single — 102
                </p>
                <span className="badge-soft badge-success shrink-0">
                  در دسترس
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                1st Floor · 1 Guest · 18 m²
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <i className="icon-wifi text-[13px] u-color-text-tertiary" />
              <i className="icon-tv text-[13px] u-color-text-tertiary" />
            </div>
            <span className="text-[14px] font-display font-bold shrink-0 u-color-color-primary-600">
              $120
              <span className="text-[10.5px] font-normal u-color-text-tertiary">
                /night
              </span>
            </span>
          </Link>
          <Link
            to={all_routes.roomGallery}
            className={`surface-card is-interactive p-3.5 flex items-center gap-3.5 block${floor !== "all" && floor !== "3" ? " hidden" : ""}`}
          >
            <span className="icon-chip is-danger size-12 shrink-0">
              <i className="icon-bed-double text-[19px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[13.5px] font-semibold truncate">
                  Business Twin — 328
                </p>
                <span className="badge-soft badge-danger shrink-0">
                  اشغال
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                3rd Floor · 2 Guests · 28 m²
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <i className="icon-wifi text-[13px] u-color-text-tertiary" />
              <i className="icon-tv text-[13px] u-color-text-tertiary" />
              <i className="icon-wind text-[13px] u-color-text-tertiary" />
            </div>
            <span className="text-[14px] font-display font-bold shrink-0 u-color-color-primary-600">
              $210
              <span className="text-[10.5px] font-normal u-color-text-tertiary">
                /night
              </span>
            </span>
          </Link>
          <Link
            to={all_routes.roomGallery}
            className={`surface-card is-interactive p-3.5 flex items-center gap-3.5 block${floor !== "all" && floor !== "2" ? " hidden" : ""}`}
          >
            <span className="icon-chip is-warning size-12 shrink-0">
              <i className="icon-wrench text-[19px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[13.5px] font-semibold truncate">
                  Deluxe King — 221
                </p>
                <span className="badge-soft badge-warning shrink-0">
                  Maintenance
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                2nd Floor · 2 Guests · 32 m²
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <i className="icon-wifi text-[13px] u-color-text-tertiary" />
              <i className="icon-bath text-[13px] u-color-text-tertiary" />
            </div>
            <span className="text-[14px] font-display font-bold shrink-0 u-color-color-primary-600">
              $240
              <span className="text-[10.5px] font-normal u-color-text-tertiary">
                /night
              </span>
            </span>
          </Link>
        </div>
        <div className="flex items-center justify-center gap-1">
          <button
            type="button"
            className="header-icon-btn !size-8"
            disabled
            aria-label="قبلی"
          >
            <i className="icon-chevron-left text-[14px]" />
          </button>
          <button
            type="button"
            className="grid place-items-center size-8 rounded-lg text-[12px] font-semibold u-background-color-primary-600_color-fff"
          >
            1
          </button>
          <button
            type="button"
            className="header-icon-btn !size-8 text-[12px] font-semibold"
          >
            2
          </button>
          <button
            type="button"
            className="header-icon-btn !size-8 text-[12px] font-semibold"
          >
            3
          </button>
          <button
            type="button"
            className="header-icon-btn !size-8"
            aria-label="بعدی"
          >
            <i className="icon-chevron-right text-[14px]" />
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* ============ Recent Activity ============ */}
          <div className="surface-card !p-0 overflow-hidden lg:col-span-2">
            <div className="p-4 pb-0">
              <h2 className="font-display font-bold text-[15px]">
                فعالیت‌های اخیر
              </h2>
            </div>
            <div className="p-4 space-y-1">
              <div className="flex items-center gap-3 py-2">
                <span className="icon-chip is-success size-8 shrink-0">
                  <i className="icon-log-in text-[13px]" />
                </span>
                <p className="flex-1 text-[12.5px]">
                  <span className="font-semibold">Renee Foster</span> checked in
                  — Room 204
                </p>
                <span className="text-[11px] shrink-0 u-color-text-tertiary">
                  Today, 2:15 PM
                </span>
              </div>
              <div className="flex items-center gap-3 py-2">
                <span className="icon-chip is-primary size-8 shrink-0">
                  <i className="icon-calendar-plus text-[13px]" />
                </span>
                <p className="flex-1 text-[12.5px]">
                  <span className="font-semibold">Marcus Lee</span> — new
                  reservation, Room 512
                </p>
                <span className="text-[11px] shrink-0 u-color-text-tertiary">
                  Today, 9:40 AM
                </span>
              </div>
              <div className="flex items-center gap-3 py-2">
                <span className="icon-chip is-accent size-8 shrink-0">
                  <i className="icon-log-out text-[13px]" />
                </span>
                <p className="flex-1 text-[12.5px]">
                  <span className="font-semibold">Ahmed Hassan</span> checked
                  out — Room 118
                </p>
                <span className="text-[11px] shrink-0 u-color-text-tertiary">
                  Yesterday, 11:00 AM
                </span>
              </div>
              <div className="flex items-center gap-3 py-2">
                <span className="grid place-items-center size-8 rounded-full shrink-0 u-background-color-warning-500_color-fff">
                  <i className="icon-wrench text-[13px]" />
                </span>
                <p className="flex-1 text-[12.5px]">
                  <span className="font-semibold">خانه‌داری</span> flagged
                  Room 221 for maintenance
                </p>
                <span className="text-[11px] shrink-0 u-color-text-tertiary">
                  Yesterday, 8:20 AM
                </span>
              </div>
              <div className="flex items-center gap-3 py-2">
                <span className="icon-chip is-info size-8 shrink-0">
                  <i className="icon-sparkles text-[13px]" />
                </span>
                <p className="flex-1 text-[12.5px]">
                  <span className="font-semibold">Room 305</span> cleaned &amp;
                  ready for check-in
                </p>
                <span className="text-[11px] shrink-0 u-color-text-tertiary">
                  Jul 20, 6:05 PM
                </span>
              </div>
            </div>
          </div>
          {/* ============ Floor Occupancy ============ */}
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-3.5">
              Occupancy by Floor
            </h2>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px]">1st Floor</span>
                  <span className="text-[12px] font-semibold">62%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-62_background-color-primary-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px]">2nd Floor</span>
                  <span className="text-[12px] font-semibold">74%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-74_background-color-primary-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px]">3rd Floor</span>
                  <span className="text-[12px] font-semibold">88%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-width-88_background-color-warning-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px]">4th Floor</span>
                  <span className="text-[12px] font-semibold">91%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[91%] bg-[var(--color-warning-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px]">5th Floor</span>
                  <span className="text-[12px] font-semibold">95%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[95%] bg-[var(--color-danger-500)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <RoomAvailabilityModal
        open={overlay === "availability"}
        onClose={() => setOverlay(null)}
      />
      <RoomPricingModal
        open={overlay === "pricing"}
        onClose={() => setOverlay(null)}
      />
      <AddRoomModal
        open={overlay === "add"}
        onClose={() => setOverlay(null)}
        onAdded={(message) => {
          setAddedMessage(message);
          setOverlay("added");
        }}
      />
      <AddRoomSuccessModal
        open={overlay === "added"}
        onClose={() => setOverlay(null)}
        message={addedMessage}
      />
    </>
  );
};

export default RoomExplorer;
