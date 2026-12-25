import { useState } from "react";
import { image_path } from "../../../environment";
import { AdjustCabinMixModal } from "./cruiseDetailsModal";
import { Link } from "react-router-dom";
import ActionModal, {
  type ActionRequest,
} from "../../../components/modal/ActionModal";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const CruiseDetails = () => {
  const [actionRequest, setActionRequest] = useState<ActionRequest | null>(
    null,
  );
  const [cabinOpen, setCabinOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Cruise Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="relative p-5 lg:p-6 bg-cover bg-center" style={{ backgroundImage: `url(${image_path}assets/img/cruise/cruise-1.jpg)` }}>
            <div className="absolute inset-0 u-background-linear-gradient-135deg-color-primary-700-color-pr opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/40" />
            <div className="relative flex flex-wrap items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3.5">
                <Link
                  to={all_routes.cruisesList}
                  className="header-icon-btn !text-white/70 hover:!text-white hover:!bg-white/10"
                  aria-label="بازگشت"
                >
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display font-bold text-[20px] u-color-fff">
                      RC 3041
                    </h1>
                    <span className="badge-soft badge-success !bg-white/15 !text-white">
                      <i className="icon-check-circle text-[9px]" />
                      On Schedule
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-72">
                    Royal Caribbean · Symphony of the Seas · Jul 25, 2026
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={all_routes.cruiseEdit}
                  className="btn btn-glass !text-[12.5px]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <div className="hs-dropdown [--placement:bottom-end] relative">
                  <button
                    type="button"
                    className="hs-dropdown-toggle btn !text-[12.5px] u-background-fff_color-color-primary-700"
                    aria-haspopup="menu"
                    aria-expanded="false"
                  >
                    عملیات
                    <i className="icon-chevron-down text-[9px] opacity-70" />
                  </button>
                  <div
                    className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                      onClick={() => setCabinOpen(true)}
                    >
                      <i className="icon-bed text-[14px] u-color-color-primary-600" />
                      Adjust Cabin Mix
                    </button>
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    >
                      <i className="icon-mail text-[14px] u-color-color-primary-600" />
                      Notify Passengers
                    </button>
                    <Link
                      to={all_routes.cruiseEdit}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    >
                      <i className="icon-edit text-[14px] u-color-color-primary-600" />
                      Edit Sailing
                    </Link>
                    <div className="my-1 h-px u-background-border-subtle" />
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                      onClick={() =>
                        setActionRequest({
                          title: "Cancel sailing?",
                          message: "This action cannot be undone. Passengers will be notified.",
                          icon: "icon-x-circle",
                          bg: "var(--color-danger-100)",
                          color: "var(--color-danger-700)",
                          confirmBg: "var(--color-danger-600)",
                          confirmLabel: "Cancel",
                          onConfirm: () => undefined,
                        })
                      }
                    >
                      <i className="icon-x-circle text-[14px]" />
                      Cancel Sailing
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* Route visualization */}
            <div className="relative flex items-center gap-3 lg:gap-6 max-w-2xl">
              <div className="text-center shrink-0">
                <p className="font-display font-bold text-[24px] u-color-fff leading-none">
                  MIA
                </p>
                <p className="text-[11px] mt-1 u-color-rgb-255-255-255-0-72">
                  Miami · Jul 25, 4:00 PM
                </p>
              </div>
              <div className="flex-1 flex flex-col items-center px-1">
                <p className="text-[10.5px] mb-1.5 u-color-rgb-255-255-255-0-72">
                  4 nights · 2 ports of call
                </p>
                <div className="w-full flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full u-background-rgb-255-255-255-0-12" />
                  <span className="flex-1 border-t border-dashed border-white/30" />
                  <i className="icon-map-pin text-[11px] u-color-fff" />
                  <span className="flex-1 border-t border-dashed border-white/30" />
                  <i className="icon-ship text-[16px] u-color-fff" />
                  <span className="flex-1 border-t border-dashed border-white/30" />
                  <i className="icon-map-pin text-[11px] u-color-fff" />
                  <span className="flex-1 border-t border-dashed border-white/30" />
                  <span className="size-1.5 rounded-full u-background-rgb-255-255-255-0-12" />
                </div>
              </div>
              <div className="text-center shrink-0">
                <p className="font-display font-bold text-[24px] u-color-fff leading-none">
                  NAS
                </p>
                <p className="text-[11px] mt-1 u-color-rgb-255-255-255-0-72">
                  Nassau · Jul 29, 8:00 AM
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 p-4 lg:p-5">
            <span className="badge-soft badge-neutral !text-[11.5px]">
              Cabins Booked{" "}
              <span className="font-bold ms-1">2,180 / 2,435</span>
            </span>
            <span className="badge-soft badge-neutral !text-[11.5px]">
              اشغال<span className="font-bold ms-1">90%</span>
            </span>
            <span className="badge-soft badge-neutral !text-[11.5px]">
              Default Class <span className="font-bold ms-1">Balcony</span>
            </span>
            <span className="badge-soft badge-primary !text-[11.5px]">
              Starting Fare <span className="font-bold ms-1">$899.00</span>
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Itinerary / Ports of Call */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Itinerary &amp; Ports of Call
                </h2>
                <span className="text-[11px] u-color-text-tertiary">
                  4 nights · 5 days
                </span>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[560px]">
                  <thead>
                    <tr>
                      <th scope="col">Day</th>
                      <th scope="col">Port</th>
                      <th scope="col">Arrive</th>
                      <th scope="col">Depart</th>
                      <th scope="col">وضعیت</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold">Day 1</td>
                      <td>Miami, USA</td>
                      <td>—</td>
                      <td>4:00 PM</td>
                      <td>
                        <span className="badge-soft badge-success">
                          Embarkation
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Day 2</td>
                      <td>Cruising · At Sea</td>
                      <td>—</td>
                      <td>—</td>
                      <td>
                        <span className="badge-soft badge-neutral">
                          Sea Day
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Day 3</td>
                      <td>Perfect Day at CocoCay</td>
                      <td>7:00 AM</td>
                      <td>5:00 PM</td>
                      <td>
                        <span className="badge-soft badge-neutral">
                          زمان‌بندی‌شده
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Day 4</td>
                      <td>Nassau, Bahamas</td>
                      <td>8:00 AM</td>
                      <td>6:00 PM</td>
                      <td>
                        <span className="badge-soft badge-neutral">
                          زمان‌بندی‌شده
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Day 5</td>
                      <td>Miami, USA</td>
                      <td>8:00 AM</td>
                      <td>—</td>
                      <td>
                        <span className="badge-soft badge-neutral">
                          Disembarkation
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Sailing Details */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Sailing Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-primary size-8 shrink-0">
                    <i className="icon-building text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Cruise Line
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      Royal Caribbean
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-ship text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">Ship</p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      Symphony of the Seas
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-warning size-8 shrink-0">
                    <i className="icon-bed text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">Cabins</p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      2,180 / 2,435 booked
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-banknote text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Starting Fare
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      $899.00
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-primary size-8 shrink-0">
                    <i className="icon-layout-grid text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Default Cabin Class
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      Balcony
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-percent text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      اشغال
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">90%</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-anchor text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Embarkation Port
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      PortMiami, Terminal A
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-flag text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Ship Registry
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      Bahamas · Built 2018
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t u-border-color-border-subtle">
                <p className="text-[11px] u-color-text-tertiary">یادداشت‌ها</p>
                <p className="text-[12.5px] mt-1">
                  Peak season sailing, expect high demand.
                </p>
              </div>
            </div>
            {/* Fare Breakdown */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Average Fare Breakdown
              </h2>
              <div className="space-y-2 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">کرایه پایه</span>
                  <span className="font-semibold">$899.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Port Charges</span>
                  <span className="font-semibold">$142.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    Government Taxes
                  </span>
                  <span className="font-semibold">$88.50</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Gratuities</span>
                  <span className="font-semibold">$74.00</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[14px] font-bold u-border-color-border-subtle">
                  <span>Avg. Guest Total</span>
                  <span>$1,203.50</span>
                </div>
              </div>
            </div>
            {/* Recent Bookings */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Recent Bookings
                </h2>
                <Link
                  to={all_routes.bookingsList}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  مشاهده همه
                </Link>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[560px]">
                  <thead>
                    <tr>
                      <th scope="col">Booking</th>
                      <th scope="col">Guest</th>
                      <th scope="col">Cabin</th>
                      <th scope="col">دسته‌بندی</th>
                      <th scope="col">مهمانان</th>
                      <th scope="col">وضعیت</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold">BK-9214</td>
                      <td>Renee Foster</td>
                      <td>8102</td>
                      <td>Balcony</td>
                      <td>2</td>
                      <td>
                        <span className="badge-soft badge-success">
                          تأییدشده
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">BK-9211</td>
                      <td>Tom Baxter</td>
                      <td>6044</td>
                      <td>Ocean View</td>
                      <td>2</td>
                      <td>
                        <span className="badge-soft badge-success">
                          تأییدشده
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">BK-9205</td>
                      <td>Maria Chen</td>
                      <td>9310</td>
                      <td>Suite</td>
                      <td>4</td>
                      <td>
                        <span className="badge-soft badge-warning">
                          در انتظار
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">BK-9198</td>
                      <td>James Wu</td>
                      <td>3021</td>
                      <td>Interior</td>
                      <td>1</td>
                      <td>
                        <span className="badge-soft badge-success">
                          تأییدشده
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Activity */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Sailing Activity
              </h2>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-bed text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Cabin mix updated ·{" "}
                      <span className="font-semibold">
                        890 Balcony cabins allocated
                      </span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 3:20 PM · Revenue Team
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-file-check text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Guest manifest submitted to{" "}
                      <span className="font-semibold">PortMiami</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 11:05 AM · Compliance
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-neutral size-8 shrink-0">
                      <i className="icon-ship text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      Sailing scheduled ·{" "}
                      <span className="font-semibold">
                        RC 3041 Miami–Nassau
                      </span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Feb 8, 2026 · Ops Planning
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
                  <img
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Revenue Team member profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Revenue Team</span>{" "}
                      <span className="u-color-text-tertiary">1 hour ago</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Peak season sailing — suite category is 96% sold. Consider
                      closing early booking discounts.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="افزودن یادداشت داخلی…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                اشغال
              </h2>
              <div className="flex items-center justify-between text-[11px] mb-1.5">
                <span className="u-color-text-tertiary">Booked cabins</span>
                <span className="font-semibold">2,180 / 2,435</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                <div className="h-full rounded-full u-width-90_background-color-success-500" />
              </div>
              <p className="text-[11px] mt-2 u-color-text-tertiary">
                255 cabins remaining · 90% sold
              </p>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                Cabin Mix
              </h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full u-background-color-info-500" />
                      Interior
                    </span>
                    <span className="font-semibold">520</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[21%] bg-[var(--color-info-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full u-background-color-primary-500" />
                      Ocean View
                    </span>
                    <span className="font-semibold">610</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[25%] bg-[var(--color-primary-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full u-background-color-success-500" />
                      Balcony
                    </span>
                    <span className="font-semibold">890</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[37%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full u-background-color-warning-500" />
                      Suite
                    </span>
                    <span className="font-semibold">160</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[7%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Ship &amp; Crew
              </h2>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-10">
                  <i className="icon-ship text-[16px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Symphony of the Seas
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    Built 2018 · 2,759 cabins · 18 decks
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-user text-[12px]" />
                  Capt. Henrik Nyborg (Master)
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-user text-[12px]" />
                  Staff Capt. Elena Souza
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-users text-[12px]" />
                  2,200 crew onboard
                </p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Weather &amp; Sailing Risk
              </h2>
              <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                <span className="icon-chip is-success size-9 shrink-0">
                  <i className="icon-cloud-sun text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">
                    Clear skies along route
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Delay risk: Low (3%)
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                اسناد
              </h2>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Guest Manifest.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Port Clearance.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <AdjustCabinMixModal
        open={cabinOpen}
        onClose={() => setCabinOpen(false)}
      />
      <ActionModal
        request={actionRequest}
        onClose={() => setActionRequest(null)}
      />
    </>
  );
};

export default CruiseDetails;
