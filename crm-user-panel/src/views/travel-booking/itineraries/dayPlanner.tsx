import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const DayPlanner = () => {
  const [activeDay, setActiveDay] = useState("day1");

  return (
    <>
      <Breadcrumb title="Day Planner" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.itinerariesList}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Day Planner
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                European Business Tour · Day 1 of 15
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
              <button
                type="button"
                className="grid place-items-center size-8 u-color-text-tertiary"
                aria-label="قبلی"
              >
                <i className="icon-chevron-left text-[13px]" />
              </button>
              <span className="px-3 text-[12px] font-semibold border-x u-border-color-border-subtle">
                Jul 16, 2026
              </span>
              <button
                type="button"
                className="grid place-items-center size-8 u-color-text-tertiary"
                aria-label="بعدی"
              >
                <i className="icon-chevron-right text-[13px]" />
              </button>
            </div>
            <Link
              to={all_routes.dayPlannerActivityAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Add Activity
            </Link>
          </div>
        </div>
        <div role="tablist">
          <div className="flex items-center gap-1.5 overflow-x-auto scroll-thin pb-1">
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day1"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day1"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day1")}
            >
              Day 1 · Jul 15
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day2"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day2"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day2")}
            >
              Day 2 · Jul 16
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day3"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day3"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day3")}
            >
              Day 3 · Jul 17
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day4"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day4"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day4")}
            >
              Day 4 · Jul 18
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day5"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day5"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day5")}
            >
              Day 5 · Jul 19
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day6"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day6"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day6")}
            >
              Day 6 · Jul 20
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day7"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day7"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day7")}
            >
              Day 7 · Jul 21
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day8"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day8"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day8")}
            >
              Day 8 · Jul 22
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day9"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day9"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day9")}
            >
              Day 9 · Jul 23
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day10"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day10"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day10")}
            >
              Day 10 · Jul 24
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day11"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day11"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day11")}
            >
              Day 11 · Jul 25
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day12"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day12"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day12")}
            >
              Day 12 · Jul 26
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day13"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day13"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day13")}
            >
              Day 13 · Jul 27
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day14"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day14"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day14")}
            >
              Day 14 · Jul 28
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDay === "day15"}
              className={`day-tab-btn shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                activeDay === "day15"
                  ? "u-background-color-primary-600_color-fff"
                  : "u-background-surface-sunken_color-text-tertiary"
              }`}
              onClick={() => setActiveDay("day15")}
            >
              Day 15 · Jul 29
            </button>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            <div className="xl:col-span-8">
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day1" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    08:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Breakfast at The Wolseley
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        08:00 – 09:00 · Piccadilly, London
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    10:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Client Meeting — Whitfield Partners
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        10:00 – 12:30 · 22 Bishopsgate, London
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    13:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Lunch with Marketing Team
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        13:00 – 14:00 · Sushisamba, London
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    15:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-accent-500_box-shadow-0-0-0-3px-surface-bas" />
                    <div className="rounded-lg p-3 u-background-color-accent-50_border-1px-solid-color-accent-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-camera text-[13px] u-color-color-accent-600" />
                        <p className="text-[12.5px] font-semibold">
                          Free Time — Tower of London
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        15:00 – 17:00 · Optional
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    19:30
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-warning-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-warning-50_border-1px-solid-color-warning-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-bed text-[13px] u-color-color-warning-600" />
                        <p className="text-[12.5px] font-semibold">
                          Check-in — The Savoy
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        19:30 · Strand, London
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day2" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    07:30
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Breakfast at Hotel Savoy
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        07:30 – 08:15 · Strand, London
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    09:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Strategy Review — Whitfield Partners
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        09:00 – 11:30 · 22 Bishopsgate, London
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    12:30
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Lunch with Legal Counsel
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        12:30 – 13:30 · Duck &amp; Waffle, London
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    18:00
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-success-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-success-50_border-1px-solid-color-success-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-plane text-[13px] u-color-color-success-600" />
                        <p className="text-[12.5px] font-semibold">
                          Flight LHR → CDG
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        18:00 – 20:15 · Heathrow T5
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day3" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    08:30
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-warning-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-warning-50_border-1px-solid-color-warning-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-bed text-[13px] u-color-color-warning-600" />
                        <p className="text-[12.5px] font-semibold">
                          Check-in — Le Meurice
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        08:30 · Rue de Rivoli, Paris
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    10:30
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Vendor Negotiation — Lumière SA
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        10:30 – 12:30 · La Défense, Paris
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    13:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Lunch at Le Comptoir
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        13:00 – 14:15 · Saint-Germain, Paris
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    16:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-accent-500_box-shadow-0-0-0-3px-surface-bas" />
                    <div className="rounded-lg p-3 u-background-color-accent-50_border-1px-solid-color-accent-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-camera text-[13px] u-color-color-accent-600" />
                        <p className="text-[12.5px] font-semibold">
                          Free Time — Louvre Museum
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        16:00 – 18:00 · Optional
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    20:00
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Dinner with Partners
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        20:00 – 22:00 · Le Jules Verne, Paris
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day4" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    08:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Breakfast at Le Meurice
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        08:00 – 08:45 · Rue de Rivoli, Paris
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    09:30
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Contract Signing — Lumière SA
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        09:30 – 10:30 · La Défense, Paris
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    14:00
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-success-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-success-50_border-1px-solid-color-success-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-plane text-[13px] u-color-color-success-600" />
                        <p className="text-[12.5px] font-semibold">
                          Flight CDG → AMS
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        14:00 – 15:20 · Charles de Gaulle T2
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day5" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    09:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-warning-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-warning-50_border-1px-solid-color-warning-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-bed text-[13px] u-color-color-warning-600" />
                        <p className="text-[12.5px] font-semibold">
                          Check-in — Waldorf Astoria
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        09:00 · Herengracht, Amsterdam
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    11:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Kickoff Meeting — DeltaLogix
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        11:00 – 13:00 · Zuidas, Amsterdam
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    13:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Working Lunch
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        13:00 – 14:00 · Zuidas, Amsterdam
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    15:30
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-accent-500_box-shadow-0-0-0-3px-surface-bas" />
                    <div className="rounded-lg p-3 u-background-color-accent-50_border-1px-solid-color-accent-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-camera text-[13px] u-color-color-accent-600" />
                        <p className="text-[12.5px] font-semibold">
                          Free Time — Canal Cruise
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        15:30 – 17:30 · Optional
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day6" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    08:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Breakfast at Waldorf Astoria
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        08:00 – 08:45 · Herengracht, Amsterdam
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    09:30
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Product Demo — DeltaLogix
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        09:30 – 12:00 · Zuidas, Amsterdam
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    18:30
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Dinner with Investors
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        18:30 – 20:30 · Jordaan, Amsterdam
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day7" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    09:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-accent-500_box-shadow-0-0-0-3px-surface-bas" />
                    <div className="rounded-lg p-3 u-background-color-accent-50_border-1px-solid-color-accent-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-camera text-[13px] u-color-color-accent-600" />
                        <p className="text-[12.5px] font-semibold">
                          Free Time — Van Gogh Museum
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        09:00 – 11:30 · Optional
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    15:00
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-success-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-success-50_border-1px-solid-color-success-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-plane text-[13px] u-color-color-success-600" />
                        <p className="text-[12.5px] font-semibold">
                          Flight AMS → TXL
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        15:00 – 16:20 · Schiphol Airport
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day8" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    08:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-warning-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-warning-50_border-1px-solid-color-warning-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-bed text-[13px] u-color-color-warning-600" />
                        <p className="text-[12.5px] font-semibold">
                          Check-in — Hotel Adlon Kempinski
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        08:00 · Unter den Linden, Berlin
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    10:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Board Meeting — Nordwind GmbH
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        10:00 – 13:00 · Mitte, Berlin
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    13:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Lunch at Borchardt
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        13:00 – 14:00 · Mitte, Berlin
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    16:00
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-accent-500_box-shadow-0-0-0-3px-surface-bas" />
                    <div className="rounded-lg p-3 u-background-color-accent-50_border-1px-solid-color-accent-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-camera text-[13px] u-color-color-accent-600" />
                        <p className="text-[12.5px] font-semibold">
                          Free Time — Brandenburg Gate
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        16:00 – 18:00 · Optional
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day9" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    08:30
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Breakfast at Hotel Adlon
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        08:30 – 09:15 · Unter den Linden, Berlin
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    10:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Budget Review — Nordwind GmbH
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        10:00 – 12:00 · Mitte, Berlin
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    17:00
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full bg-[var(--color-danger-500)] shadow-[0_0_0_3px_var(--surface-base)]" />
                    <div className="rounded-lg p-3 u-background-color-danger-50_border-1px-solid-color-danger-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-alert-triangle text-[13px] u-color-color-danger-600" />
                        <p className="text-[12.5px] font-semibold">
                          Contingency — Reschedule buffer
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        17:00 – 18:00 · Hold, unconfirmed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day10" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    09:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-accent-500_box-shadow-0-0-0-3px-surface-bas" />
                    <div className="rounded-lg p-3 u-background-color-accent-50_border-1px-solid-color-accent-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-camera text-[13px] u-color-color-accent-600" />
                        <p className="text-[12.5px] font-semibold">
                          Free Time — Museum Island
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        09:00 – 12:00 · Optional
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    14:30
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-success-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-success-50_border-1px-solid-color-success-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-plane text-[13px] u-color-color-success-600" />
                        <p className="text-[12.5px] font-semibold">
                          Flight TXL → ZRH
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        14:30 – 15:50 · Berlin Brandenburg Airport
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day11" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    08:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-warning-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-warning-50_border-1px-solid-color-warning-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-bed text-[13px] u-color-color-warning-600" />
                        <p className="text-[12.5px] font-semibold">
                          Check-in — Baur au Lac
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        08:00 · Talstrasse, Zurich
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    10:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Investor Pitch — Alpine Capital
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        10:00 – 12:00 · Paradeplatz, Zurich
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    13:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Lunch by the Lake
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        13:00 – 14:00 · Zurichsee, Zurich
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    15:30
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Due Diligence Follow-up
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        15:30 – 17:00 · Paradeplatz, Zurich
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day12" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    08:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Breakfast at Baur au Lac
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        08:00 – 08:45 · Talstrasse, Zurich
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    09:30
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Term Sheet Signing — Alpine Capital
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        09:30 – 10:30 · Paradeplatz, Zurich
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    12:00
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-accent-500_box-shadow-0-0-0-3px-surface-bas" />
                    <div className="rounded-lg p-3 u-background-color-accent-50_border-1px-solid-color-accent-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-camera text-[13px] u-color-color-accent-600" />
                        <p className="text-[12.5px] font-semibold">
                          Free Time — Old Town Zurich
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        12:00 – 15:00 · Optional
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day13" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    09:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-accent-500_box-shadow-0-0-0-3px-surface-bas" />
                    <div className="rounded-lg p-3 u-background-color-accent-50_border-1px-solid-color-accent-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-camera text-[13px] u-color-color-accent-600" />
                        <p className="text-[12.5px] font-semibold">
                          Free Time — Lake Zurich Cruise
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        09:00 – 11:30 · Optional
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    13:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Farewell Lunch — Alpine Capital
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        13:00 – 14:30 · Paradeplatz, Zurich
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    18:00
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Team Dinner
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        18:00 – 20:00 · Niederdorf, Zurich
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day14" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    09:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-primary-600_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-primary-50_border-1px-solid-color-primary-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-briefcase text-[13px] u-color-color-primary-600" />
                        <p className="text-[12.5px] font-semibold">
                          Wrap-up Call with HQ
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        09:00 – 10:00 · Hotel Business Center
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    11:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-accent-500_box-shadow-0-0-0-3px-surface-bas" />
                    <div className="rounded-lg p-3 u-background-color-accent-50_border-1px-solid-color-accent-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-camera text-[13px] u-color-color-accent-600" />
                        <p className="text-[12.5px] font-semibold">
                          Free Time — Souvenir Shopping
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        11:00 – 13:00 · Bahnhofstrasse, Zurich
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    15:00
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-warning-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-warning-50_border-1px-solid-color-warning-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-bed text-[13px] u-color-color-warning-600" />
                        <p className="text-[12.5px] font-semibold">
                          Check-out — Baur au Lac
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        15:00 · Talstrasse, Zurich
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                role="tabpanel"
                className={`surface-card !p-0 overflow-hidden${
                  activeDay === "day15" ? "" : " hidden"
                }`}
              >
                <div className="p-4 grid grid-cols-[52px_1fr] gap-x-3">
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    07:00
                  </div>
                  <div className="relative pb-5 ps-4 u-border-inline-start-2px-solid-border-subtle">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-info-500_box-shadow-0-0-0-3px-surface-base" />
                    <div className="rounded-lg p-3 u-background-color-info-50_border-1px-solid-color-info-200">
                      <div className="flex items-center gap-2">
                        <i className="icon-utensils text-[13px] u-color-color-info-600" />
                        <p className="text-[12.5px] font-semibold">
                          Breakfast at Airport Lounge
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        07:00 – 07:45 · Zurich Airport
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold pt-1 u-color-text-tertiary">
                    09:30
                  </div>
                  <div className="relative ps-4 u-border-inline-start-2px-solid-transparent">
                    <span className="absolute -start-[7px] top-1 size-3 rounded-full u-background-color-success-500_box-shadow-0-0-0-3px-surface-ba" />
                    <div className="rounded-lg p-3 u-background-color-success-50_border-1px-solid-color-success-2">
                      <div className="flex items-center gap-2">
                        <i className="icon-plane text-[13px] u-color-color-success-600" />
                        <p className="text-[12.5px] font-semibold">
                          Flight ZRH → Home
                        </p>
                      </div>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">
                        09:30 – 13:45 · Zurich Airport
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="xl:col-span-4 space-y-4">
              <div className="surface-card p-5">
                <h2 className="font-display font-bold text-[14px] mb-3.5">
                  Day Summary
                </h2>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">فعالیت‌ها</span>
                    <span className="font-semibold">5</span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">Free time</span>
                    <span className="font-semibold">2h 00m</span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">
                      Travel distance
                    </span>
                    <span className="font-semibold">6.4 km</span>
                  </div>
                </div>
              </div>
              <div className="surface-card p-5">
                <h2 className="font-display font-bold text-[14px] mb-3.5">
                  Weather
                </h2>
                <div className="flex items-center gap-3">
                  <i className="icon-cloud-sun text-[28px] u-color-color-warning-500" />
                  <div>
                    <p className="text-[18px] font-bold">19°C</p>
                    <p className="text-[11.5px] u-color-text-tertiary">
                      Partly cloudy, London
                    </p>
                  </div>
                </div>
              </div>
              <div className="surface-card p-5">
                <h2 className="font-display font-bold text-[14px] mb-3.5">
                  Unscheduled Ideas
                </h2>
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                    <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                    <span className="text-[12px] flex-1">
                      Borough Market visit
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                    <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                    <span className="text-[12px] flex-1">
                      West End show tickets
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default DayPlanner;
