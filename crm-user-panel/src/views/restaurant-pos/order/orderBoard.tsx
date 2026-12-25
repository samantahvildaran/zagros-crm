import { useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { KitchenStatusModal, OrderDetailModal } from "./orderModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import OrderBoardChannelChart from "./orderBoardChannelChart";
type OrderChannel = "all" | "dinein" | "takeaway" | "online";

const SORT_OPTIONS = ["Sort by Time", "Sort by Priority", "Sort by Total"].map(
  (value) => ({ value, label: value }),
);

const OrderBoard = () => {
  const [activeFilter, setActiveFilter] = useState<OrderChannel>("all");

  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [kitchenOpen, setKitchenOpen] = useState(false);

  const handleOrderFilter = (channel: OrderChannel) => {
    setActiveFilter(channel);
  };

  const handleViewOrder = (orderId: string) => {
    setSelectedOrder(orderId);
  };

  const handleCloseOrderDetail = () => {
    setSelectedOrder(null);
  };
  return (
    <>
      <Breadcrumb title="سفارش‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* =========================================================
          Page Title
      ========================================================= */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">Order Board</h1>

            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              24 active orders · $1,486.40 in flight · Avg fire time 11 min
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="header-icon-btn"
              title="تازه‌سازی"
              aria-label="تازه‌سازی"
            >
              <i className="icon-refresh-cw text-[14px]" />
            </button>

            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setKitchenOpen(true)}
            >
              <i className="icon-soup text-[13px]" />
              Kitchen Status
            </button>

            <Link
              to={all_routes.orderDinein}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              New Order
            </Link>
          </div>
        </div>

        {/* =========================================================
          Summary Cards
      ========================================================= */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-info-500">
            <p className="text-[11.5px] u-color-text-tertiary">New</p>

            <p className="text-[20px] font-display font-bold leading-none mt-1.5">
              4
            </p>

            <p className="text-[10.5px] mt-1.5 u-color-color-info-600">
              <i className="icon-bell text-[9px]" /> Needs confirmation
            </p>
          </div>

          <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-warning-500">
            <p className="text-[11.5px] u-color-text-tertiary">در حال آماده‌سازی</p>

            <p className="text-[20px] font-display font-bold leading-none mt-1.5">
              8
            </p>

            <p className="text-[10.5px] mt-1.5 u-color-color-warning-600">
              <i className="icon-flame text-[9px]" /> In the kitchen
            </p>
          </div>

          <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-success-500">
            <p className="text-[11.5px] u-color-text-tertiary">آماده</p>

            <p className="text-[20px] font-display font-bold leading-none mt-1.5">
              5
            </p>

            <p className="text-[10.5px] mt-1.5 u-color-color-success-600">
              <i className="icon-check text-[9px]" /> Awaiting pickup
            </p>
          </div>

          <div className="surface-card p-4 pl-3 border-l-[3px] border-l-[var(--color-neutral-400)]">
            <p className="text-[11.5px] u-color-text-tertiary">سرو‌شده</p>

            <p className="text-[20px] font-display font-bold leading-none mt-1.5">
              6
            </p>

            <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">
              Closing out
            </p>
          </div>

          <div className="surface-card p-4 pl-3 border-l-[3px] col-span-2 lg:col-span-1 u-border-left-color-color-danger-500">
            <p className="text-[11.5px] u-color-text-tertiary">با تأخیر</p>

            <p className="text-[20px] font-display font-bold leading-none mt-1.5 u-color-color-danger-600">
              1
            </p>

            <p className="text-[10.5px] mt-1.5 u-color-color-danger-600">
              <i className="icon-alert-triangle text-[9px]" /> Over 20 min
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-9 space-y-4">
            {/* =====================================================
              Filters
          ===================================================== */}
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />

                  <input
                    type="text"
                    placeholder="Search by table, order # or item…"
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>

                <Select aria-label="Sort orders" options={SORT_OPTIONS} defaultValue="Sort by Time" />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto scroll-thin pt-2.5 mt-2.5 border-t u-border-color-border-subtle">
                <button
                  type="button"
                  className={`order-filter-tab shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                    activeFilter === "all"
                      ? "u-background-color-primary-600_color-fff"
                      : "u-background-surface-sunken_color-text-tertiary"
                  }`}
                  onClick={() => handleOrderFilter("all")}
                >
                  All (24)
                </button>

                <button
                  type="button"
                  className={`order-filter-tab shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                    activeFilter === "dinein"
                      ? "u-background-color-primary-600_color-fff"
                      : "u-background-surface-sunken_color-text-tertiary"
                  }`}
                  onClick={() => handleOrderFilter("dinein")}
                >
                  <i className="icon-utensils-crossed text-[12px]" />
                  Dine-in (14)
                </button>

                <button
                  type="button"
                  className={`order-filter-tab shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                    activeFilter === "takeaway"
                      ? "u-background-color-primary-600_color-fff"
                      : "u-background-surface-sunken_color-text-tertiary"
                  }`}
                  onClick={() => handleOrderFilter("takeaway")}
                >
                  <i className="icon-shopping-bag text-[12px]" />
                  Takeaway (6)
                </button>

                <button
                  type="button"
                  className={`order-filter-tab shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                    activeFilter === "online"
                      ? "u-background-color-primary-600_color-fff"
                      : "u-background-surface-sunken_color-text-tertiary"
                  }`}
                  onClick={() => handleOrderFilter("online")}
                >
                  <i className="icon-globe text-[12px]" />
                  Online (4)
                </button>
              </div>
            </div>

            {/* =====================================================
              Order Cards
          ===================================================== */}
            <div
              id="orderBoardGrid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {/* ===================== ORDER 1 ===================== */}
              {(activeFilter === "all" || activeFilter === "dinein") && (
                <div
                  className="order-card surface-card is-interactive !p-0 overflow-hidden"
                  data-order-channel="dinein"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 u-background-color-danger-600_color-fff">
                    <span className="flex items-center gap-2 text-[12.5px] font-bold">
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 u-background-rgb-255-255-255-0-14">
                        <i className="icon-utensils-crossed text-[12px]" />
                      </span>
                      Table 1
                    </span>

                    <span className="flex items-center gap-1 text-[10.5px] font-semibold rounded-full px-2 py-0.5 u-background-rgb-255-255-255-0-14">
                      <i className="icon-alert-triangle text-[10px]" />
                      24 min · Delayed
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[12px] font-medium">
                        <img
                          src="assets/img/avatar/avatar-09.jpg"
                          className="size-6 rounded-full"
                          alt="Marco Diaz avatar"
                        />
                        Marco Diaz
                      </span>

                      <span className="text-[11px] u-color-text-tertiary">
                        #ORD-4802
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          2
                        </span>

                        <span className="flex-1">Grilled Salmon</span>

                        <span className="u-color-text-tertiary">$46.00</span>
                      </div>

                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          3
                        </span>

                        <span className="flex-1">Caesar Salad</span>

                        <span className="u-color-text-tertiary">$27.00</span>
                      </div>

                      <p className="text-[10.5px] ps-7 u-color-text-tertiary">
                        +5 more items
                      </p>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[10.5px] mb-1 u-color-color-danger-600">
                        <span>
                          <i className="icon-alert-triangle text-[9px]" /> Fire
                          progress
                        </span>

                        <span>سررسید گذشته</span>
                      </div>

                      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className="h-full rounded-full u-background-color-danger-500 w-[100%]" />
                      </div>
                    </div>

                    <p className="flex items-center gap-1.5 text-[10.5px] mt-2.5 u-color-text-tertiary">
                      <i className="icon-message-square text-[10px]" />
                      No cilantro on the salad · guest allergy noted
                    </p>

                    <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                      <span className="badge-soft badge-neutral !text-[10px]">
                        <i className="icon-credit-card text-[9px]" />
                        پرداخت‌نشده
                      </span>

                      <span className="text-[14px] font-display font-bold">
                        $138.90
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 text-[12px] font-semibold border-t transition-colors hover:bg-[var(--surface-sunken)] u-border-color-border-subtle_color-color-primary-600"
                    onClick={() => handleViewOrder("ORD-4802")}
                  >
                    مشاهده سفارش
                    <i className="icon-arrow-right text-[11px]" />
                  </button>
                </div>
              )}

              {/* ===================== ORDER 2 ===================== */}
              {(activeFilter === "all" || activeFilter === "dinein") && (
                <div
                  className="order-card surface-card is-interactive !p-0 overflow-hidden"
                  data-order-channel="dinein"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 u-background-color-warning-500_color-fff">
                    <span className="flex items-center gap-2 text-[12.5px] font-bold">
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 u-background-rgb-255-255-255-0-14">
                        <i className="icon-utensils-crossed text-[12px]" />
                      </span>
                      Table 8
                    </span>

                    <span className="flex items-center gap-1 text-[10.5px] font-semibold rounded-full px-2 py-0.5 u-background-rgb-255-255-255-0-14">
                      <i className="icon-flame text-[10px]" />6 min · Preparing
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[12px] font-medium">
                        <img
                          src="assets/img/avatar/avatar-05.jpg"
                          className="size-6 rounded-full"
                          alt="Renee Foster avatar"
                        />
                        Renee Foster
                      </span>

                      <span className="text-[11px] u-color-text-tertiary">
                        #ORD-4820
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          1
                        </span>
                        <span className="flex-1">Margherita Pizza</span>
                        <span className="u-color-text-tertiary">$18.50</span>
                      </div>

                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          2
                        </span>
                        <span className="flex-1">Iced Tea</span>
                        <span className="u-color-text-tertiary">$9.00</span>
                      </div>

                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          1
                        </span>
                        <span className="flex-1">Tiramisu</span>
                        <span className="u-color-text-tertiary">$8.00</span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[10.5px] mb-1 u-color-text-tertiary">
                        <span>Fire progress</span>
                        <span>65%</span>
                      </div>

                      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className="h-full rounded-full w-[65%] bg-[var(--color-warning-500)]" />
                      </div>
                    </div>

                    <p className="flex items-center gap-1.5 text-[10.5px] mt-2.5 u-color-text-tertiary">
                      <i className="icon-chef-hat text-[10px]" />
                      Extra basil on the pizza · no special requests
                    </p>

                    <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                      <span className="badge-soft badge-success !text-[10px]">
                        <i className="icon-check text-[9px]" />
                        پرداخت‌شده
                      </span>

                      <span className="text-[14px] font-display font-bold">
                        $64.50
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 text-[12px] font-semibold border-t transition-colors hover:bg-[var(--surface-sunken)] u-border-color-border-subtle_color-color-primary-600"
                    onClick={() => handleViewOrder("ORD-4820")}
                  >
                    مشاهده سفارش
                    <i className="icon-arrow-right text-[11px]" />
                  </button>
                </div>
              )}

              {/* ===================== ORDER 3 ===================== */}
              {(activeFilter === "all" || activeFilter === "takeaway") && (
                <div
                  className="order-card surface-card is-interactive !p-0 overflow-hidden"
                  data-order-channel="takeaway"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 u-background-color-success-600_color-fff">
                    <span className="flex items-center gap-2 text-[12.5px] font-bold">
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 u-background-rgb-255-255-255-0-14">
                        <i className="icon-shopping-bag text-[12px]" />
                      </span>
                      Takeaway #4821
                    </span>

                    <span className="flex items-center gap-1 text-[10.5px] font-semibold rounded-full px-2 py-0.5 u-background-rgb-255-255-255-0-14">
                      <i className="icon-bell text-[10px]" />
                      آماده
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium">
                        Priya Sharma
                      </span>

                      <span className="text-[11px] u-color-text-tertiary">
                        2 min ago
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          1
                        </span>
                        <span className="flex-1">Chicken Burrito</span>
                        <span className="u-color-text-tertiary">$14.00</span>
                      </div>

                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          1
                        </span>
                        <span className="flex-1">Lemonade</span>
                        <span className="u-color-text-tertiary">$4.00</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-3 text-[10.5px] u-color-text-tertiary">
                      <span className="flex items-center gap-1">
                        <i className="icon-package text-[10px]" />
                        Pickup order
                      </span>

                      <span className="flex items-center gap-1">
                        <i className="icon-user text-[10px]" />
                        Packed by Marco D.
                      </span>
                    </div>

                    <p className="flex items-center gap-1.5 text-[10.5px] mt-2.5 u-color-color-success-600">
                      <i className="icon-bell-ring text-[10px]" />
                      Guest notified · awaiting pickup at counter
                    </p>

                    <p className="flex items-center gap-1.5 text-[10.5px] mt-1.5 u-color-text-tertiary">
                      <i className="icon-timer text-[10px]" />
                      Bagged 2 min ago · napkins &amp; cutlery included
                    </p>

                    <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                      <span className="badge-soft badge-success !text-[10px]">
                        <i className="icon-check text-[9px]" />
                        پرداخت‌شده
                      </span>

                      <span className="text-[14px] font-display font-bold">
                        $28.00
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 text-[12px] font-semibold border-t transition-colors hover:bg-[var(--surface-sunken)] u-border-color-border-subtle_color-color-primary-600"
                    onClick={() => handleViewOrder("4821")}
                  >
                    مشاهده سفارش
                    <i className="icon-arrow-right text-[11px]" />
                  </button>
                </div>
              )}

              {/* ===================== ORDER 4 ===================== */}
              {(activeFilter === "all" || activeFilter === "online") && (
                <div
                  className="order-card surface-card is-interactive !p-0 overflow-hidden"
                  data-order-channel="online"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 u-background-color-info-600_color-fff">
                    <span className="flex items-center gap-2 text-[12.5px] font-bold">
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 u-background-rgb-255-255-255-0-14">
                        <i className="icon-globe text-[12px]" />
                      </span>
                      #4819
                    </span>

                    <span className="flex items-center gap-1 text-[10.5px] font-semibold rounded-full px-2 py-0.5 u-background-rgb-255-255-255-0-14">
                      <i className="icon-sparkles text-[10px]" />
                      Just now
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium">David Kim</span>

                      <span className="badge-soft badge-neutral !text-[9.5px]">
                        DoorDash
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          2
                        </span>
                        <span className="flex-1">Beef Tacos</span>
                        <span className="u-color-text-tertiary">$22.00</span>
                      </div>

                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          1
                        </span>
                        <span className="flex-1">Nachos Supreme</span>
                        <span className="u-color-text-tertiary">$16.50</span>
                      </div>

                      <p className="text-[10.5px] ps-7 u-color-text-tertiary">
                        +3 more items
                      </p>
                    </div>

                    <div className="flex items-center gap-3 mt-3 text-[10.5px] u-color-text-tertiary">
                      <span className="flex items-center gap-1">
                        <i className="icon-map-pin text-[10px]" />
                        1.8 mi · ETA 22 min
                      </span>
                    </div>

                    <p className="flex items-center gap-1.5 text-[10.5px] mt-2.5 u-color-color-info-600">
                      <i className="icon-bell text-[10px]" />
                      Awaiting confirmation · auto-cancels in 3 min
                    </p>

                    <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                      <button
                        type="button"
                        className="btn btn-primary !text-[10.5px] !py-1 !px-2.5"
                      >
                        Accept
                      </button>

                      <span className="text-[14px] font-display font-bold">
                        $92.40
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 text-[12px] font-semibold border-t transition-colors hover:bg-[var(--surface-sunken)] u-border-color-border-subtle_color-color-primary-600"
                    onClick={() => handleViewOrder("4819")}
                  >
                    مشاهده سفارش
                    <i className="icon-arrow-right text-[11px]" />
                  </button>
                </div>
              )}

              {/* ===================== ORDER 5 ===================== */}
              {(activeFilter === "all" || activeFilter === "dinein") && (
                <div
                  className="order-card surface-card is-interactive !p-0 overflow-hidden"
                  data-order-channel="dinein"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 u-background-color-warning-500_color-fff">
                    <span className="flex items-center gap-2 text-[12.5px] font-bold">
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 u-background-rgb-255-255-255-0-14">
                        <i className="icon-utensils-crossed text-[12px]" />
                      </span>
                      Table 3
                    </span>

                    <span className="flex items-center gap-1 text-[10.5px] font-semibold rounded-full px-2 py-0.5 u-background-rgb-255-255-255-0-14">
                      <i className="icon-flame text-[10px]" />9 min · Preparing
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium">Wei Chen</span>

                      <span className="text-[11px] u-color-text-tertiary">
                        #ORD-4818
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          2
                        </span>
                        <span className="flex-1">Ribeye Steak</span>
                        <span className="u-color-text-tertiary">$44.00</span>
                      </div>

                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          2
                        </span>
                        <span className="flex-1">Mashed Potatoes</span>
                        <span className="u-color-text-tertiary">$10.00</span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[10.5px] mb-1 u-color-text-tertiary">
                        <span>Fire progress</span>
                        <span>30%</span>
                      </div>

                      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className="h-full rounded-full u-width-30_background-color-warning-500" />
                      </div>
                    </div>

                    <p className="flex items-center gap-1.5 text-[10.5px] mt-2.5 u-color-text-tertiary">
                      <i className="icon-chef-hat text-[10px]" />
                      Ribeye cooked medium · no other modifications
                    </p>

                    <div className="flex items-center gap-3 mt-2.5 text-[10.5px] u-color-text-tertiary">
                      <span className="flex items-center gap-1">
                        <i className="icon-users text-[10px]" />
                        Party of 2
                      </span>

                      <span className="flex items-center gap-1">
                        <i className="icon-user text-[10px]" />
                        Served by Marcus D.
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                      <span className="badge-soft badge-neutral !text-[10px]">
                        <i className="icon-credit-card text-[9px]" />
                        پرداخت‌نشده
                      </span>

                      <span className="text-[14px] font-display font-bold">
                        $58.20
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 text-[12px] font-semibold border-t transition-colors hover:bg-[var(--surface-sunken)] u-border-color-border-subtle_color-color-primary-600"
                    onClick={() => handleViewOrder("ORD-4818")}
                  >
                    مشاهده سفارش
                    <i className="icon-arrow-right text-[11px]" />
                  </button>
                </div>
              )}

              {/* ===================== ORDER 6 ===================== */}
              {(activeFilter === "all" || activeFilter === "dinein") && (
                <div
                  className="order-card surface-card is-interactive !p-0 overflow-hidden u-opacity-85"
                  data-order-channel="dinein"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 u-background-color-neutral-400_color-fff">
                    <span className="flex items-center gap-2 text-[12.5px] font-bold">
                      <span className="grid place-items-center size-6 rounded-lg shrink-0 u-background-rgb-255-255-255-0-14">
                        <i className="icon-utensils-crossed text-[12px]" />
                      </span>
                      Table 12
                    </span>

                    <span className="flex items-center gap-1 text-[10.5px] font-semibold rounded-full px-2 py-0.5 u-background-rgb-255-255-255-0-14">
                      <i className="icon-check text-[10px]" />
                      18 min · Served
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium">
                        Ava Kensington
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <div className="flex items-center gap-2 text-[11.5px]">
                        <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                          3
                        </span>

                        <span className="flex-1">Sushi Platter</span>

                        <span className="u-color-text-tertiary">$84.00</span>
                      </div>

                      <p className="text-[10.5px] ps-7 u-color-text-tertiary">
                        +3 more items
                      </p>
                    </div>

                    <div className="flex items-center gap-3 mt-3 text-[10.5px] u-color-text-tertiary">
                      <span className="flex items-center gap-1">
                        <i className="icon-user text-[10px]" />
                        Served by Renee F.
                      </span>

                      <span className="flex items-center gap-1">
                        <i className="icon-hand-coins text-[10px]" />
                        Tip $18.00
                      </span>
                    </div>

                    <p className="flex items-center gap-1.5 text-[10.5px] mt-2.5 u-color-text-tertiary">
                      <i className="icon-clock text-[10px]" />
                      Table turned at 8:42 PM · ready for reseating
                    </p>

                    <p className="flex items-center gap-1.5 text-[10.5px] mt-1.5 u-color-color-warning-500">
                      <i className="icon-star text-[10px]" />
                      Guest rated 5.0 · "Best sushi in town"
                    </p>

                    <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                      <span className="badge-soft badge-success !text-[10px]">
                        <i className="icon-check text-[9px]" />
                        پرداخت‌شده
                      </span>

                      <span className="text-[14px] font-display font-bold">
                        $114.80
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 text-[12px] font-semibold border-t transition-colors hover:bg-[var(--surface-sunken)] u-border-color-border-subtle_color-color-primary-600"
                    onClick={() => handleViewOrder("TABLE-12")}
                  >
                    مشاهده سفارش
                    <i className="icon-arrow-right text-[11px]" />
                  </button>
                </div>
              )}
            </div>

            {/* =====================================================
              Empty State
          ===================================================== */}
            <p
              className={`text-center text-[12.5px] u-color-text-tertiary py-6 ${
                activeFilter === "all" ||
                activeFilter === "dinein" ||
                activeFilter === "takeaway" ||
                activeFilter === "online"
                  ? "hidden"
                  : ""
              }`}
            >
              No orders in this channel right now.
            </p>

            {/* =====================================================
              Load More
          ===================================================== */}
            <div
              className={`items-center justify-center pt-2 ${
                activeFilter === "all" ? "flex" : "hidden"
              }`}
            >
              <button type="button" className="btn btn-outline !text-[12.5px]">
                <i className="icon-chevron-down text-[13px]" />
                Load 18 more orders
              </button>
            </div>
          </div>

          {/* =======================================================
            Right Rail
        ======================================================= */}
          <div className="xl:col-span-3 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                Orders by Channel
              </h2>

              <div id="order-board-channel-chart">
                <OrderBoardChannelChart/>
              </div>
            </div>

            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">
                Top Selling Items Today
              </h2>

              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg text-[11px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                  1
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">
                    Margherita Pizza
                  </p>

                  <p className="text-[10.5px] u-color-text-tertiary">
                    42 orders
                  </p>
                </div>

                <span className="text-[11.5px] font-semibold">$777</span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg text-[11px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                  2
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">
                    Grilled Salmon
                  </p>

                  <p className="text-[10.5px] u-color-text-tertiary">
                    31 orders
                  </p>
                </div>

                <span className="text-[11.5px] font-semibold">$713</span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg text-[11px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                  3
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">
                    Beef Tacos
                  </p>

                  <p className="text-[10.5px] u-color-text-tertiary">
                    27 orders
                  </p>
                </div>

                <span className="text-[11.5px] font-semibold">$297</span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-7 rounded-lg text-[11px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                  4
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">
                    Sushi Platter
                  </p>

                  <p className="text-[10.5px] u-color-text-tertiary">
                    19 orders
                  </p>
                </div>

                <span className="text-[11.5px] font-semibold">$532</span>
              </div>
            </div>

            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">
                Front of House
              </h2>

              <div className="flex items-center gap-2.5">
                <img
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-8 rounded-full"
                  alt="Renee Foster avatar"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">
                    Renee Foster
                  </p>

                  <p className="text-[10.5px] u-color-text-tertiary">
                    6 tables · on shift
                  </p>
                </div>

                <span className="size-2 rounded-full shrink-0 u-background-color-success-500" />
              </div>

              <div className="flex items-center gap-2.5">
                <img
                  src="assets/img/avatar/avatar-11.jpg"
                  className="size-8 rounded-full"
                  alt="Marco Diaz avatar"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">
                    Marco Diaz
                  </p>

                  <p className="text-[10.5px] u-color-text-tertiary">
                    4 tables · on shift
                  </p>
                </div>

                <span className="size-2 rounded-full shrink-0 u-background-color-success-500" />
              </div>

              <div className="flex items-center gap-2.5">
                <img
                  src="assets/img/avatar/avatar-09.jpg"
                  className="size-8 rounded-full"
                  alt="Priya Sharma avatar"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold truncate">
                    Priya Sharma
                  </p>

                  <p className="text-[10.5px] u-color-text-tertiary">
                    On break
                  </p>
                </div>

                <span className="size-2 rounded-full shrink-0 u-background-color-warning-500" />
              </div>
            </div>
          </div>
        </div>

      </main>
      <OrderDetailModal orderId={selectedOrder} onClose={handleCloseOrderDetail} />
      <KitchenStatusModal open={kitchenOpen} onClose={() => setKitchenOpen(false)} />
    </>
  );
};

export default OrderBoard;
