import { useState } from "react";
import { image_path } from "../../../environment";
import { Link } from "react-router-dom";
import ActionModal, {
  type ActionRequest,
} from "../../../components/modal/ActionModal";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const CabDetails = () => {
  const [actionRequest, setActionRequest] = useState<ActionRequest | null>(
    null,
  );

  return (
    <>
      <Breadcrumb title="Cab Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="relative p-5 lg:p-6 bg-cover bg-center" style={{ backgroundImage: `url(${image_path}assets/img/cab/cab-1.jpg)` }}>
            <div className="absolute inset-0 u-background-linear-gradient-135deg-color-primary-700-color-pr opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/40" />
            <div className="relative flex flex-wrap items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3.5">
                <Link
                  to={all_routes.cabsList}
                  className="header-icon-btn !text-white/70 hover:!text-white hover:!bg-white/10"
                  aria-label="بازگشت"
                >
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display font-bold text-[20px] u-color-fff">
                      CB 5021
                    </h1>
                    <span className="badge-soft badge-warning !bg-white/15 !text-white">
                      <i className="icon-clock text-[9px]" />
                      در مسیر
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-72">
                    Lyft · Sedan · Toyota Camry · Jul 22, 2026
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={all_routes.cabEdit}
                  className="btn btn-glass !text-[12.5px]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <button
                  type="button"
                  className="btn !text-[12.5px] u-background-fff_color-color-primary-700"
                  onClick={() =>
                    setActionRequest({
                      title: "Cancel booking?",
                      message: "This action cannot be undone. The rider will be notified.",
                      icon: "icon-x-circle",
                      bg: "var(--color-danger-100)",
                      color: "var(--color-danger-700)",
                      confirmBg: "var(--color-danger-600)",
                      confirmLabel: "Cancel",
                      onConfirm: () => undefined,
                    })
                  }
                >
                  <i className="icon-x-circle text-[13px]" />
                  انصراف
                </button>
              </div>
            </div>
            {/* Route visualization */}
            <div className="relative flex items-center gap-3 lg:gap-6 max-w-2xl">
              <div className="text-center shrink-0">
                <p className="font-display font-bold text-[20px] u-color-fff leading-none">
                  6:20 PM
                </p>
                <p className="text-[11px] mt-1 u-color-rgb-255-255-255-0-72">
                  JFK Airport
                </p>
              </div>
              <div className="flex-1 flex flex-col items-center px-1">
                <p className="text-[10.5px] mb-1.5 u-color-rgb-255-255-255-0-72">
                  17 mi · Est. 35 min
                </p>
                <div className="w-full flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full u-background-rgb-255-255-255-0-12" />
                  <span className="flex-1 border-t border-dashed border-white/30" />
                  <i className="icon-car text-[15px] u-color-fff" />
                  <span className="flex-1 border-t border-dashed border-white/30" />
                  <span className="size-1.5 rounded-full u-background-rgb-255-255-255-0-12" />
                </div>
              </div>
              <div className="text-center shrink-0">
                <p className="font-display font-bold text-[20px] u-color-fff leading-none">
                  6:55 PM
                </p>
                <p className="text-[11px] mt-1 u-color-rgb-255-255-255-0-72">
                  Manhattan (est.)
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 p-4 lg:p-5">
            <span className="badge-soft badge-neutral !text-[11.5px]">
              Distance <span className="font-bold ms-1">17 mi</span>
            </span>
            <span className="badge-soft badge-neutral !text-[11.5px]">
              Vehicle No. <span className="font-bold ms-1">NY-4821</span>
            </span>
            <span className="badge-soft badge-primary !text-[11.5px]">
              Fare <span className="font-bold ms-1">$48.20</span>
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Booking Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-primary size-8 shrink-0">
                    <i className="icon-user text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">Rider</p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      Renee Foster
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-building text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Operator
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">Lyft</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-warning size-8 shrink-0">
                    <i className="icon-car text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">خودرو</p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      Sedan · Toyota Camry
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-banknote text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">Fare</p>
                    <p className="text-[12.5px] font-semibold mt-0.5">$48.20</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-primary size-8 shrink-0">
                    <i className="icon-route text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Distance
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">17 mi</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-hash text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Vehicle Number
                    </p>
                    <p className="text-[12.5px] font-semibold mt-0.5">
                      NY-4821
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Route Map */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="h-[280px] relative overflow-hidden live-map-dot-grid">
                <div className="absolute inset-0 live-map-grid-lines" />
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 20 78 Q 45 60, 55 45 T 82 20"
                    vectorEffect="non-scaling-stroke"
                    stroke="var(--color-primary-500)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fill="none"
                    opacity="0.6"
                  />
                </svg>
                <span className="absolute bottom-[18%] left-[16%] flex flex-col items-center gap-1">
                  <span className="grid place-items-center size-8 rounded-full shadow-md ring-4 u-background-color-success-600_color-fff_-tw-ring-color-color">
                    <i className="icon-flag text-[14px]" />
                  </span>
                  <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap surface-card">
                    JFK Airport
                  </span>
                </span>
                <span className="absolute top-[42%] left-[52%] flex flex-col items-center gap-1">
                  <span className="grid place-items-center size-8 rounded-full shadow-sm ring-4 u-background-color-warning-600_color-fff_-tw-ring-color-color">
                    <i className="icon-car text-[14px]" />
                  </span>
                  <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap surface-card">
                    Marcus D. · En Route
                  </span>
                </span>
                <span className="absolute top-[16%] right-[14%] flex flex-col items-center gap-1">
                  <span className="grid place-items-center size-9 rounded-full shadow-md ring-4 bg-[var(--color-info-600)] text-[#fff] [--tw-ring-color:color-mix(in_srgb,var(--color-info-600)_20%,transparent)]">
                    <i className="icon-map-pin text-[15px]" />
                  </span>
                  <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap surface-card">
                    Manhattan (est.)
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-t u-border-color-border-subtle">
                <span className="text-[11px] font-semibold u-color-text-tertiary">
                  17 mi · Est. 35 min
                </span>
                <span className="text-[11px] u-color-text-tertiary">
                  Illustrative map view · not a live GPS feed
                </span>
              </div>
            </div>
            {/* Trip Timeline */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Trip Timeline
              </h2>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-check text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Booking confirmed
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 22, 2026 · 6:02 PM
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className="icon-user-check text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Driver <span className="font-semibold">Marcus Diaz</span>{" "}
                      assigned
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 22, 2026 · 6:08 PM
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-warning size-8 shrink-0">
                      <i className="icon-map-pin text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Rider picked up at{" "}
                      <span className="font-semibold">JFK Airport</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 22, 2026 · 6:20 PM
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-car text-[13px]" />
                    </span>
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      En route to{" "}
                      <span className="font-semibold">Manhattan</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Est. arrival 6:55 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Driver
              </h2>
              <div className="flex items-center gap-2.5">
                <img
                  src="assets/img/avatar/avatar-11.jpg"
                  className="size-11 rounded-full object-cover"
                  alt="Marcus Diaz driver profile photo"
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Marcus Diaz
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    <i className="icon-star text-[10px] u-color-color-warning-500" />{" "}
                    4.8 · 2,140 trips
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (415) 555-0173
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-car text-[12px]" />
                  Toyota Camry · NY-4821
                </p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Fare Breakdown
              </h2>
              <div className="space-y-2 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">کرایه پایه</span>
                  <span className="font-semibold">$32.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    Distance (17 mi)
                  </span>
                  <span className="font-semibold">$10.20</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Service Fee</span>
                  <span className="font-semibold">$3.50</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Tax</span>
                  <span className="font-semibold">$2.50</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[14px] font-bold u-border-color-border-subtle">
                  <span>Total Fare</span>
                  <span>$48.20</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Rider Contact
              </h2>
              <div className="space-y-1.5 text-[12px]">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (415) 555-0198
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-mail text-[12px]" />
                  renee.foster@email.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <ActionModal
        request={actionRequest}
        onClose={() => setActionRequest(null)}
      />
    </>
  );
};

export default CabDetails;
