import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import Toast from "../../../components/toast/Toast";
import { useToast } from "../../../hooks/useToast";
import FloorOccupancyChart from "./charts/floorOccupancyChart";
import {
  MergeTablesModal,
  QrMenuModal,
  TransferTableModal,
} from "./tablesModal";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const STATUS_OPTIONS = toOptions(["All Statuses", "Occupied", "Free", "Reserved"]);
const SERVER_OPTIONS = toOptions([
  "All Servers",
  "Marco Diaz",
  "Priya Sharma",
  "Rosa Jimenez",
]);

const TableFloorMap = () => {
  const [overlay, setOverlay] = useState<"qr" | "merge" | "transfer" | null>(null);
  const toast = useToast();

  return (
    <>
      <Breadcrumb title="میزها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="p-5 lg:p-6 u-background-linear-gradient-135deg-color-primary-700-color-pr relative overflow-hidden">
            <div className="absolute -top-20 -end-16 size-64 rounded-full u-background-rgb-255-255-255-0-08" />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="grid place-items-center size-12 rounded-xl shrink-0 u-background-rgb-255-255-255-0-12">
                  <i className="icon-layout-grid text-[22px] u-color-fff" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display font-bold text-[20px] u-color-fff">
                      Floor Map
                    </h1>
                    <span className="badge-soft badge-danger !bg-white/15 !text-white">
                      <i className="icon-flame text-[10px]" />
                      46% Full
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-7">
                    28 tables · Main dining, Patio &amp; Bar · 5 staff on floor
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={all_routes.tableReservations}
                  className="btn btn-glass !text-[12.5px]"
                >
                  <i className="icon-calendar-days text-[13px]" />
                  رزروها
                </Link>
                <button
                  type="button"
                  className="btn !text-[12.5px] u-background-fff_color-color-primary-700"
                  onClick={() => setOverlay("qr")}
                >
                  <i className="icon-qr-code text-[13px]" />
                  QR Menu
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-6 divide-x divide-y lg:divide-y-0 divide-[var(--border-subtle)]">
            <div className="p-4">
              <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
                <i className="icon-layout-grid text-[11px]" />
                Total Tables
              </p>
              <p className="text-[19px] font-display font-bold mt-1">28</p>
            </div>
            <div className="p-4">
              <p className="text-[11px] flex items-center gap-1.5 u-color-color-danger-600">
                <span className="size-2 rounded-full u-background-color-danger-500" />
                اشغال
              </p>
              <p className="text-[19px] font-display font-bold mt-1">13</p>
            </div>
            <div className="p-4">
              <p className="text-[11px] flex items-center gap-1.5 u-color-color-success-600">
                <span className="size-2 rounded-full u-background-color-success-500" />
                رایگان
              </p>
              <p className="text-[19px] font-display font-bold mt-1">11</p>
            </div>
            <div className="p-4">
              <p className="text-[11px] flex items-center gap-1.5 u-color-color-warning-600">
                <span className="size-2 rounded-full u-background-color-warning-500" />
                Reserved
              </p>
              <p className="text-[19px] font-display font-bold mt-1">4</p>
            </div>
            <div className="p-4">
              <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
                <i className="icon-users text-[11px]" />
                Covers Today
              </p>
              <p className="text-[19px] font-display font-bold mt-1">142</p>
            </div>
            <div className="p-4">
              <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
                <i className="icon-timer text-[11px]" />
                Avg. Turn Time
              </p>
              <p className="text-[19px] font-display font-bold mt-1">54m</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* ============ Floor Map ============ */}
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5 animate-rise-in">
              <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                <div>
                  <h2 className="font-display font-bold text-[14px]">
                    Main Dining Room
                  </h2>
                  <span className="text-[11px] flex items-center gap-1.5 mt-0.5 u-color-text-tertiary">
                    <i className="icon-door-open text-[12px]" />
                    Host stand · North entrance · 3 servers on floor
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-outline !text-[12.5px]"
                    onClick={() => setOverlay("merge")}
                  >
                    <i className="icon-merge text-[13px]" />
                    Merge Tables
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline !text-[12.5px]"
                    onClick={() => setOverlay("transfer")}
                  >
                    <i className="icon-arrow-right-left text-[13px]" />
                    Transfer Table
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <div className="relative flex-1 min-w-[160px]">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[13px] u-color-text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search table…"
                    className="w-full ps-8 pe-3 py-1.5 rounded-lg text-[11.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
                <Select aria-label="Table status" options={STATUS_OPTIONS} defaultValue="All Statuses" className="!text-[11.5px]" />
                <Select aria-label="Server" options={SERVER_OPTIONS} defaultValue="All Servers" className="!text-[11.5px]" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T1</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />4 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    38m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      MD
                    </span>
                    <span className="text-[11px] font-semibold">$86.40</span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T2</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 2 · Ready
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-warning-50_border-1px-solid-color-warning-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T3</span>
                    <span className="badge-soft badge-warning !text-[9px]">
                      Reserved
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-calendar-clock text-[10px]" />
                    7:30 PM · Party of 6
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T4</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />2 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    12m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      PS
                    </span>
                    <span className="text-[11px] font-semibold">$34.00</span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T5</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 4 · Ready
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T6</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />3 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    54m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      MD
                    </span>
                    <span className="text-[11px] font-semibold">$112.75</span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-warning-50_border-1px-solid-color-warning-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T7</span>
                    <span className="badge-soft badge-warning !text-[9px]">
                      Reserved
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-calendar-clock text-[10px]" />
                    8:00 PM · Party of 2
                  </p>
                </div>
                <Link
                  to={all_routes.orderDinein}
                  className="rounded-xl p-3.5 block u-background-color-danger-50_border-1px-solid-color-danger-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T8</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />5 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    22m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      RJ
                    </span>
                    <span className="text-[11px] font-semibold">$164.20</span>
                  </div>
                </Link>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T9</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 2 · Ready
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T10</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 4 · Ready
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold flex items-center gap-1">
                      T11
                      <i
                        className="icon-star text-[10px] u-color-color-warning-500"
                        title="VIP guest"
                      />
                    </span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />6 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    41m
                  </p>
                  <p className="flex items-center gap-1 text-[10px] mt-1 u-color-color-info-600">
                    <i className="icon-chef-hat text-[10px]" />
                    Entrees firing
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      PS
                    </span>
                    <span className="text-[11px] font-semibold">$208.90</span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T12</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />2 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    8m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      RJ
                    </span>
                    <span className="text-[11px] font-semibold">$19.50</span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-warning-50_border-1px-solid-color-warning-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T13</span>
                    <span className="badge-soft badge-warning !text-[9px]">
                      Reserved
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-calendar-clock text-[10px]" />
                    7:45 PM · Party of 4
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T14</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 4 · Ready
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T15</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />4 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    65m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      MD
                    </span>
                    <span className="text-[11px] font-semibold">$97.10</span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T16</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />3 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    19m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      PS
                    </span>
                    <span className="text-[11px] font-semibold">$58.30</span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">T17</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 2 · Ready
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold flex items-center gap-1">
                      T18
                      <i
                        className="icon-star text-[10px] u-color-color-warning-500"
                        title="VIP guest"
                      />
                    </span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />8 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    29m
                  </p>
                  <p className="flex items-center gap-1 text-[10px] mt-1 u-color-color-success-600">
                    <i className="icon-check-circle text-[10px]" />
                    Entrees served
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      RJ
                    </span>
                    <span className="text-[11px] font-semibold">$246.60</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-[11.5px] mt-5 pt-4 u-color-text-tertiary_border-top-1px-solid-border-subtle">
                <span className="flex items-center gap-1.5">
                  <i className="icon-star text-[11px] u-color-color-warning-500" />
                  VIP guest
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full u-background-color-danger-500" />
                  اشغال
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full u-background-color-success-500" />
                  رایگان
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full u-background-color-warning-500" />
                  Reserved
                </span>
              </div>
            </div>
            {/* ============ Patio ============ */}
            <div className="surface-card p-5 animate-rise-in">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div>
                  <h2 className="font-display font-bold text-[14px]">Patio</h2>
                  <span className="text-[11px] flex items-center gap-1.5 mt-0.5 u-color-text-tertiary">
                    <i className="icon-sun text-[12px]" />
                    Outdoor seating · Weather permitting · 1 server on floor
                  </span>
                </div>
                <span className="badge-soft badge-success !text-[10px]">
                  4 / 6 free
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">P1</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 2 · Ready
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">P2</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />2 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    26m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      LT
                    </span>
                    <span className="text-[11px] font-semibold">$41.80</span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">P3</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 4 · Ready
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-warning-50_border-1px-solid-color-warning-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">P4</span>
                    <span className="badge-soft badge-warning !text-[9px]">
                      Reserved
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-calendar-clock text-[10px]" />
                    7:15 PM · Party of 2
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">P5</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 2 · Ready
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">P6</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 4 · Ready
                  </p>
                </div>
              </div>
            </div>
            {/* ============ Bar Area ============ */}
            <div className="surface-card p-5 animate-rise-in">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div>
                  <h2 className="font-display font-bold text-[14px]">
                    Bar Area
                  </h2>
                  <span className="text-[11px] flex items-center gap-1.5 mt-0.5 u-color-text-tertiary">
                    <i className="icon-martini text-[12px]" />
                    High-tops · Walk-ins only · 1 bartender on floor
                  </span>
                </div>
                <span className="badge-soft badge-danger !text-[10px]">
                  3 / 4 occupied
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">B1</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />2 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    15m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      LT
                    </span>
                    <span className="text-[11px] font-semibold">$28.50</span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">B2</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />1 guest ·{" "}
                    <i className="icon-clock text-[10px]" />
                    33m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      LT
                    </span>
                    <span className="text-[11px] font-semibold">$16.00</span>
                  </div>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-success-50_border-1px-solid-color-success-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">B3</span>
                    <span className="badge-soft badge-success !text-[9px]">
                      رایگان
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-armchair text-[10px]" />
                    Seats 4 · Ready
                  </p>
                </div>
                <div className="rounded-xl p-3.5 is-interactive animate-rise-in u-background-color-danger-50_border-1px-solid-color-danger-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-bold">B4</span>
                    <span className="badge-soft badge-danger !text-[9px]">
                      اشغال
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                    <i className="icon-users text-[10px]" />3 guests ·{" "}
                    <i className="icon-clock text-[10px]" />
                    7m
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t u-border-color-color-danger-100">
                    <span className="grid place-items-center size-5 rounded-full font-semibold text-[9px] u-background-color-danger-100_color-color-danger-700">
                      LT
                    </span>
                    <span className="text-[11px] font-semibold">$52.90</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="xl:col-span-4 space-y-4">
            {/* ============ Floor Occupancy ============ */}
            <div className="surface-card p-4 animate-rise-in">
              <h2 className="font-display font-bold text-[13.5px] mb-3">
                Main Dining Occupancy
              </h2>
              <div className="flex items-center gap-4">
                <div id="floorOccupancyChart" className="shrink-0">
                  <FloorOccupancyChart />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full u-background-color-danger-500" />
                      اشغال
                    </span>
                    <span className="font-semibold">9</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full u-background-color-success-500" />
                      رایگان
                    </span>
                    <span className="font-semibold">6</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full u-background-color-warning-500" />
                      Reserved
                    </span>
                    <span className="font-semibold">3</span>
                  </div>
                </div>
              </div>
            </div>
            {/* ============ Server Sections ============ */}
            <div className="surface-card p-4 animate-rise-in">
              <h2 className="font-display font-bold text-[13.5px] mb-3">
                Server Sections
              </h2>
              <div className="space-y-3.5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="grid place-items-center size-8 rounded-full font-semibold text-[10.5px] shrink-0 u-background-color-danger-100_color-color-danger-700">
                      MD
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold">Marco Diaz</p>
                      <p className="text-[10.5px] u-color-text-tertiary">
                        Tables 1, 6, 15 · 3 tables
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold u-color-color-danger-600">
                      $296.25
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden mt-2 u-background-border-subtle">
                    <div className="h-full rounded-full u-background-color-danger-500 w-[42%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="grid place-items-center size-8 rounded-full font-semibold text-[10.5px] shrink-0 u-background-color-danger-100_color-color-danger-700">
                      PS
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold">
                        Priya Sharma
                      </p>
                      <p className="text-[10.5px] u-color-text-tertiary">
                        Tables 4, 11, 16 · 3 tables
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold u-color-color-danger-600">
                      $301.20
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden mt-2 u-background-border-subtle">
                    <div className="h-full rounded-full u-background-color-danger-500 w-[43%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="grid place-items-center size-8 rounded-full font-semibold text-[10.5px] shrink-0 u-background-color-danger-100_color-color-danger-700">
                      RJ
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold">
                        Rosa Jimenez
                      </p>
                      <p className="text-[10.5px] u-color-text-tertiary">
                        Tables 8, 12, 18 · 3 tables
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold u-color-color-danger-600">
                      $430.30
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden mt-2 u-background-border-subtle">
                    <div className="h-full rounded-full u-background-color-danger-500 w-[61%]" />
                  </div>
                </div>
              </div>
            </div>
            {/* ============ Longest Seated ============ */}
            <div className="surface-card p-4 animate-rise-in">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13.5px]">
                  Longest Seated
                </h2>
                <span className="badge-soft badge-warning !text-[10px]">
                  Check in
                </span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium flex items-center gap-1.5">
                    <i className="icon-flag text-[11px] u-color-color-danger-600" />
                    T15 · 4 guests
                  </span>
                  <span className="font-semibold u-color-color-danger-600">
                    65m
                  </span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium">T6 · 3 guests</span>
                  <span className="font-semibold u-color-color-warning-600">
                    54m
                  </span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium">T11 · 6 guests</span>
                  <span className="font-semibold u-color-text-tertiary">
                    41m
                  </span>
                </div>
              </div>
            </div>
            {/* ============ Kitchen Ticket Times ============ */}
            <div className="surface-card p-4 animate-rise-in">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13.5px]">
                  Kitchen Ticket Times
                </h2>
                <span className="badge-soft badge-success !text-[10px]">
                  On pace
                </span>
              </div>
              <p className="text-[19px] font-display font-bold">
                11m 40s{" "}
                <span className="text-[11px] font-normal u-color-text-tertiary">
                  avg fire-to-serve
                </span>
              </p>
              <div className="h-1.5 rounded-full overflow-hidden mt-2 u-background-surface-sunken">
                <div className="h-full rounded-full w-[58%] bg-[var(--color-success-500)]" />
              </div>
              <p className="text-[11px] mt-2 u-color-text-tertiary">
                Target 15m · 4 tickets currently firing
              </p>
              <div className="space-y-2 mt-3.5 pt-3 border-t u-border-color-border-subtle">
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-chef-hat text-[11px] u-color-color-info-500" />
                    T11 · Entrees
                  </span>
                  <span className="font-semibold u-color-color-info-600">
                    6m 20s
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-chef-hat text-[11px] u-color-color-warning-500" />
                    T4 · Appetizers
                  </span>
                  <span className="font-semibold u-color-color-warning-600">
                    14m 05s
                  </span>
                </div>
              </div>
            </div>
            {/* ============ VIP Guests on Floor ============ */}
            <div className="surface-card p-4 animate-rise-in">
              <h2 className="font-display font-bold text-[13.5px] mb-3">
                VIP Guests on Floor
              </h2>
              <ul className="space-y-3">
                <li className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-09.jpg"
                    className="size-8 rounded-full shrink-0 object-cover"
                    alt="Harold Whitmore profile photo"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold flex items-center gap-1">
                      Harold Whitmore
                      <i className="icon-star text-[10px] u-color-color-warning-500" />
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      T11 · Gold tier · 12th visit
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold">$208.90</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-11.jpg"
                    className="size-8 rounded-full shrink-0 object-cover"
                    alt="Celeste Marsh profile photo"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold flex items-center gap-1">
                      Celeste Marsh
                      <i className="icon-star text-[10px] u-color-color-warning-500" />
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      T18 · Platinum tier · 27th visit
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold">$246.60</span>
                </li>
              </ul>
            </div>
            {/* ============ Next Reservations ============ */}
            <div className="surface-card p-4 animate-rise-in">
              <h2 className="font-display font-bold text-[13.5px] mb-3">
                Next Reservations
              </h2>
              <div className="step-rail">
                <div className="flex items-start gap-2.5 pb-3.5">
                  <span className="icon-chip is-warning size-6 shrink-0">
                    <i className="icon-calendar-clock text-[10px]" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium">T3 · Party of 6</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      7:30 PM · N. Osei
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 pb-3.5">
                  <span className="icon-chip is-warning size-6 shrink-0">
                    <i className="icon-calendar-clock text-[10px]" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium">T13 · Party of 4</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      7:45 PM · A. Kensington
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-warning size-6 shrink-0">
                    <i className="icon-calendar-clock text-[10px]" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium">T7 · Party of 2</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      8:00 PM · D. Kim
                    </p>
                  </div>
                </div>
              </div>
              <Link
                to={all_routes.tableReservations}
                className="w-full text-center text-[11.5px] font-semibold mt-3.5 pt-3.5 border-t u-border-color-border-subtle u-color-color-primary-600 block"
              >
                View all reservations
              </Link>
            </div>
          </div>
        </div>
      </main>
      <QrMenuModal open={overlay === "qr"} onClose={() => setOverlay(null)} />
      <MergeTablesModal
        open={overlay === "merge"}
        onClose={() => setOverlay(null)}
        onConfirm={() => {
          setOverlay(null);
          toast.show("T9 and T10 merged");
        }}
      />
      <TransferTableModal
        open={overlay === "transfer"}
        onClose={() => setOverlay(null)}
        onConfirm={(target) => {
          setOverlay(null);
          toast.show(`Order transferred to ${target.split(" ")[0]}`);
        }}
      />
      <Toast message={toast.message} />
    </>
  );
};

export default TableFloorMap;
