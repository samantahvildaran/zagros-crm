import { useState } from "react";
import SuccessModal from "../../../components/modal/SuccessModal";
import type { SuccessNotice } from "../../../components/modal/SuccessModal";
import { AddItemModal, PickPackModal, ShipModal } from "./orderWorkspaceModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";

type OrderStatus = { badge: string; icon: string; label: string };

const PROCESSING: OrderStatus = {
  badge: "badge-info",
  icon: "icon-loader",
  label: "Processing",
};

const OrderWorkspace = () => {
  const [status, setStatus] = useState<OrderStatus>(PROCESSING);
  const [shipOpen, setShipOpen] = useState(false);
  const [pickPackOpen, setPickPackOpen] = useState(false);
  const [addItemOpen, setAddItemOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero (minimal toolbar) ============ */}
        <div className="surface-card p-4 lg:p-5 animate-rise-in border-s-[3px] u-border-left-color-color-primary-500">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link
                to={all_routes.orders}
                className="header-icon-btn"
                aria-label="بازگشت"
              >
                <i className="icon-arrow-left text-[16px]" />
              </Link>{" "}
              <span className="icon-chip is-primary size-10 shrink-0">
                <i className="icon-layout-grid text-[17px]" />
              </span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-bold text-[16px]">
                    Order Workspace #48212
                  </h1>
                  <span className={`badge-soft ${status.badge}`}>
                    <i className={`${status.icon} text-[9px]`} />
                    {status.label}
                  </span>{" "}
                  <span className="badge-soft badge-warning">
                    <i className="icon-flag text-[9px]" />
                    اولویت
                  </span>
                </div>
                <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                  Diane Whitfield · Placed Jul 18, 2026 · 2 items · Assigned to
                  Marcus Lee
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link to="#" className="btn btn-outline !text-[12.5px]">
                <i className="icon-history text-[13px]" />
                Full Timeline
              </Link>{" "}
              <Link to="#" className="btn btn-primary !text-[12.5px]">
                <i className="icon-navigation text-[13px]" />
                پیگیری
              </Link>
            </div>
          </div>
          {/* Compact inline stat chips */}
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 u-border-top-1px-solid-border-subtle">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken">
              <i className="icon-package text-[11px] u-color-text-tertiary" />2
              items
            </span>{" "}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken">
              <i className="icon-wallet text-[11px] u-color-text-tertiary" />
              Subtotal $342.00
            </span>{" "}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken">
              <i className="icon-truck text-[11px] u-color-text-tertiary" />
              Shipping $9.20
            </span>{" "}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken">
              <i className="icon-receipt text-[11px] u-color-text-tertiary" />
              Tax $27.36
            </span>{" "}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-bold u-background-color-primary-50_color-color-primary-600">
              <i className="icon-banknote text-[11px]" />
              Total $378.56
            </span>{" "}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken u-color-color-success-600">
              <i className="icon-shield-check text-[11px]" />
              Risk: Low · 8/100
            </span>
          </div>
        </div>
        {/* ============ Workspace quick-links strip ============ */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link
            to="#"
            className="surface-card p-4 flex items-center gap-3 hover:shadow-md transition-shadow"
          >
            <span className="icon-chip is-primary size-9 shrink-0">
              <i className="icon-package-check text-[16px]" />
            </span>{" "}
            <span className="min-w-0">
              <span className="block text-[12.5px] font-semibold">
                Fulfillment
              </span>{" "}
              <span className="block text-[10.5px] u-color-text-tertiary">
                Open module
              </span>
            </span>
          </Link>{" "}
          <Link
            to="#"
            className="surface-card p-4 flex items-center gap-3 hover:shadow-md transition-shadow"
          >
            <span className="icon-chip is-info size-9 shrink-0">
              <i className="icon-truck text-[16px]" />
            </span>{" "}
            <span className="min-w-0">
              <span className="block text-[12.5px] font-semibold">
                Shipment
              </span>{" "}
              <span className="block text-[10.5px] u-color-text-tertiary">
                Open module
              </span>
            </span>
          </Link>{" "}
          <Link
            to="#"
            className="surface-card p-4 flex items-center gap-3 hover:shadow-md transition-shadow"
          >
            <span className="icon-chip is-warning size-9 shrink-0">
              <i className="icon-banknote-arrow-down text-[16px]" />
            </span>{" "}
            <span className="min-w-0">
              <span className="block text-[12.5px] font-semibold">بازپرداخت‌ها</span>{" "}
              <span className="block text-[10.5px] u-color-text-tertiary">
                0 open
              </span>
            </span>
          </Link>{" "}
          <Link
            to="#"
            className="surface-card p-4 flex items-center gap-3 hover:shadow-md transition-shadow"
          >
            <span className="icon-chip is-danger size-9 shrink-0">
              <i className="icon-rotate-cw text-[16px]" />
            </span>{" "}
            <span className="min-w-0">
              <span className="block text-[12.5px] font-semibold">Returns</span>{" "}
              <span className="block text-[10.5px] u-color-text-tertiary">
                0 open
              </span>
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Fulfillment checklist */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Fulfillment Checklist
                </h2>
                <span className="text-[11.5px] font-semibold u-color-color-primary-600">
                  2 / 5 complete
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full overflow-hidden mb-4 u-background-surface-sunken">
                <div className="h-full rounded-full u-background-color-primary-600 w-[40%]" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>{" "}
                  <span className="text-[12.5px] font-medium flex-1">
                    Payment verified
                  </span>{" "}
                  <span className="text-[10.5px] u-color-text-tertiary">
                    10:12 AM
                  </span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>{" "}
                  <span className="text-[12.5px] font-medium flex-1">
                    Inventory allocated
                  </span>{" "}
                  <span className="text-[10.5px] u-color-text-tertiary">
                    10:20 AM
                  </span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-primary size-6 shrink-0">
                    <i className="icon-loader text-[11px]" />
                  </span>{" "}
                  <span className="text-[12.5px] font-medium flex-1">
                    Pick & pack in progress
                  </span>{" "}
                  <button
                    type="button"
                    className="btn btn-outline !text-[11px] !py-1 !px-2.5"
                    onClick={() => setPickPackOpen(true)}
                  >
                    Update
                  </button>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="grid place-items-center size-6 rounded-full shrink-0 u-background-border-subtle">
                    <i className="icon-truck text-[11px] u-color-text-tertiary" />
                  </span>{" "}
                  <span className="text-[12.5px] font-medium flex-1 u-color-text-tertiary">
                    Handed to carrier
                  </span>{" "}
                  <button
                    type="button"
                    className="btn btn-primary !text-[11px] !py-1 !px-2.5"
                    onClick={() => setShipOpen(true)}
                  >
                    Ship Now
                  </button>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="grid place-items-center size-6 rounded-full shrink-0 u-background-border-subtle">
                    <i className="icon-package-check text-[11px] u-color-text-tertiary" />
                  </span>{" "}
                  <span className="text-[12.5px] font-medium flex-1 u-color-text-tertiary">
                    Delivered to customer
                  </span>{" "}
                  <span className="text-[10.5px] u-color-text-tertiary">
                    Est. Jul 24–26
                  </span>
                </div>
              </div>
            </div>
            {/* Items table */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">
                  Line Items (2)
                </h2>
                <button
                  type="button"
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                  onClick={() => setAddItemOpen(true)}
                >
                  <i className="icon-plus text-[10px]" />
                  {" Add item"}
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[12.5px]">
                  <thead>
                    <tr className="u-border-top-1px-solid-border-subtle u-border-bottom-1px-solid-border-subtle">
                      <th
                        className="text-start font-semibold px-5 py-2 u-color-text-tertiary"
                        scope="col"
                      >
                        Item
                      </th>
                      <th
                        className="text-start font-semibold px-3 py-2 u-color-text-tertiary"
                        scope="col"
                      >
                        SKU
                      </th>
                      <th
                        className="text-center font-semibold px-3 py-2 u-color-text-tertiary"
                        scope="col"
                      >
                        تعداد
                      </th>
                      <th
                        className="text-end font-semibold px-3 py-2 u-color-text-tertiary"
                        scope="col"
                      >
                        Unit
                      </th>
                      <th
                        className="text-end font-semibold px-5 py-2 u-color-text-tertiary"
                        scope="col"
                      >
                        مجموع
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    <tr>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <ImageWithBasePath
                            src="assets/img/card/card-01.jpg"
                            className="size-9 rounded-lg object-cover shrink-0"
                            alt="Wireless Noise-Cancelling Headphones product photo"
                          />{" "}
                          <span className="font-medium truncate">
                            Wireless Noise-Cancelling Headphones
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3 u-color-text-tertiary">
                        WH-2024-BLK
                      </td>
                      <td className="px-3 py-3 text-center">2</td>
                      <td className="px-3 py-3 text-end">$129.00</td>
                      <td className="px-5 py-3 text-end font-semibold">
                        $258.00
                      </td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <ImageWithBasePath
                            src="assets/img/card/card-02.jpg"
                            className="size-9 rounded-lg object-cover shrink-0"
                            alt="Leather Backpack product photo"
                          />{" "}
                          <span className="font-medium truncate">
                            Leather Backpack
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3 u-color-text-tertiary">
                        LB-2024-BRN
                      </td>
                      <td className="px-3 py-3 text-center">1</td>
                      <td className="px-3 py-3 text-end">$84.00</td>
                      <td className="px-5 py-3 text-end font-semibold">
                        $84.00
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-5 pt-3 space-y-2 text-[12.5px] u-border-top-1px-solid-border-subtle">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">جمع جزء</span>
                  <span className="font-semibold">$342.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    Shipping (Standard)
                  </span>
                  <span className="font-semibold">$9.20</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Tax (8%)</span>
                  <span className="font-semibold">$27.36</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[14px] font-bold u-border-color-border-subtle">
                  <span>مجموع</span>
                  <span>$378.56</span>
                </div>
              </div>
            </div>
            {/* Logistics panel */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                لجستیک
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-lg u-background-surface-sunken">
                  <p className="text-[10.5px] uppercase tracking-wide font-semibold u-color-text-tertiary">
                    انبار
                  </p>
                  <p className="text-[12.5px] font-semibold mt-1">
                    Portland DC-1
                  </p>
                </div>
                <div className="p-3 rounded-lg u-background-surface-sunken">
                  <p className="text-[10.5px] uppercase tracking-wide font-semibold u-color-text-tertiary">
                    حمل‌کننده
                  </p>
                  <p className="text-[12.5px] font-semibold mt-1">
                    Not assigned
                  </p>
                </div>
                <div className="p-3 rounded-lg u-background-surface-sunken">
                  <p className="text-[10.5px] uppercase tracking-wide font-semibold u-color-text-tertiary">
                    Est. Delivery
                  </p>
                  <p className="text-[12.5px] font-semibold mt-1">Jul 24–26</p>
                </div>
              </div>
            </div>
            {/* Activity */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                فعالیت
              </h2>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-package text-[13px]" />
                    </span>{" "}
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Pick & pack started
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 10:31 AM · Warehouse Team
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-credit-card text-[13px]" />
                    </span>{" "}
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      {"Payment of "}
                      <span className="font-semibold">$378.56</span>
                      {" captured successfully"}
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 10:12 AM · Stripe
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-neutral size-8 shrink-0">
                      <i className="icon-shopping-cart text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      {"Order placed by "}
                      <span className="font-semibold">Diane Whitfield</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 18, 2026, 9:58 AM · Web checkout
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Internal notes */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Internal Notes
              </h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Marcus Lee avatar"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Marcus Lee</span>{" "}
                      <span className="u-color-text-tertiary">
                        · 20 minutes ago
                      </span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Backpack is low stock — confirmed 1 unit reserved for this
                      order.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="افزودن یادداشت داخلی…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />{" "}
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">مشتری</h2>
                <Link
                  to={all_routes.customerProfile}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  View Profile
                </Link>
              </div>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Diane Whitfield avatar"
                />{" "}
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Diane Whitfield
                  </span>{" "}
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    diane.whitfield@gmail.com
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (415) 555-0192
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-shopping-bag text-[12px]" />
                  17 previous orders · $2,140 lifetime
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-calendar text-[12px]" />
                  Customer since Jan 2025
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link
                  to={all_routes.email}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-mail text-[12px]" />
                  ایمیل
                </Link>{" "}
                <Link
                  to={all_routes.voiceCall}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-phone text-[12px]" />
                  Call
                </Link>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Shipping Address
              </h2>
              <p className="text-[12.5px] leading-relaxed">
                1180 Alder Terrace
                <br />
                San Francisco, CA 94110
                <br />
                United States
              </p>
              <p className="text-[11.5px] mt-2 flex items-center gap-1.5 u-color-text-tertiary">
                <i className="icon-truck text-[11px]" />
                Standard Shipping (3–5 days)
              </p>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Billing & Payment
              </h2>
              <p className="text-[12.5px] mb-3 u-color-text-tertiary">
                Billing same as shipping address
              </p>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-9">
                  <i className="icon-credit-card text-[15px]" />
                </span>{" "}
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold">
                    Mastercard •••• 5591
                  </span>{" "}
                  <span className="block text-[11px] u-color-text-tertiary">
                    Charged $378.56 · Jul 18
                  </span>
                </span>{" "}
                <span className="badge-soft badge-success ms-auto">پرداخت‌شده</span>
              </div>
              <div className="mt-3 pt-3 flex items-center justify-between text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
                <span>شناسه تراکنش</span>{" "}
                <span className="font-mono u-color-text-secondary">
                  ch_4Qz91R
                </span>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Risk Signals
              </h2>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="flex items-center gap-1.5 u-color-text-tertiary">
                    <i className="icon-map-pin text-[11px]" />
                    Billing/shipping match
                  </span>{" "}
                  <span className="badge-soft badge-success">Pass</span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="flex items-center gap-1.5 u-color-text-tertiary">
                    <i className="icon-shield text-[11px]" />
                    AVS check
                  </span>{" "}
                  <span className="badge-soft badge-success">Pass</span>
                </div>
                <div className="flex items-center justify-between text-[12px]">
                  <span className="flex items-center gap-1.5 u-color-text-tertiary">
                    <i className="icon-history text-[11px]" />
                    Order velocity
                  </span>{" "}
                  <span className="badge-soft badge-info">عادی</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex flex-wrap gap-1.5">
                <span className="badge-soft badge-primary">ویژه</span>{" "}
                <span className="badge-soft badge-warning">Gift Wrap</span>{" "}
                <span className="badge-soft badge-neutral">Repeat Buyer</span>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Related Documents
              </h2>
              <div className="space-y-1.5">
                <Link
                  to={all_routes.invoiceWorkspace}
                  className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[var(--surface-sunken)]"
                >
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-file-text text-[13px]" />
                  </span>{" "}
                  <span className="text-[12px] font-medium flex-1">
                    Invoice INV-48212
                  </span>{" "}
                  <i className="icon-chevron-right text-[11px] u-color-text-tertiary" />
                </Link>{" "}
                <Link
                  to="#"
                  className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[var(--surface-sunken)]"
                >
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-package text-[13px]" />
                  </span>{" "}
                  <span className="text-[12px] font-medium flex-1">
                    Packing Slip
                  </span>{" "}
                  <i className="icon-chevron-right text-[11px] u-color-text-tertiary" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ShipModal
        open={shipOpen}
        onClose={() => setShipOpen(false)}
        onConfirm={() => {
          setShipOpen(false);
          setStatus({
            badge: "badge-primary !bg-white/15 !text-white",
            icon: "icon-truck",
            label: "Shipped",
          });
          setNotice({
            title: "Handed off to carrier",
            message: "Diane Whitfield has been notified with tracking details.",
          });
        }}
      />
      <PickPackModal
        open={pickPackOpen}
        onClose={() => setPickPackOpen(false)}
        onConfirm={() => {
          setPickPackOpen(false);
          setNotice({
            title: "Progress saved",
            message: "Pick & pack checklist has been updated.",
          });
        }}
      />
      <AddItemModal
        open={addItemOpen}
        onClose={() => setAddItemOpen(false)}
        onConfirm={() => {
          setAddItemOpen(false);
          setNotice({
            title: "Item added",
            message: "The line item has been added to this order.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default OrderWorkspace;
