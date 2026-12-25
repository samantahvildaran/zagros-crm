import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  PricingRulesModal,
  ServiceabilityModal,
} from "./dangerZoneModal";

const DeliveryZonesMap = () => {
  const [overlay, setOverlay] = useState<"pricing" | "serviceability" | null>(null);

  return (
    <>
      <Breadcrumb title="محدوده‌های ارسال" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">
              محدوده‌های ارسال
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              6 active zones across San Francisco
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setOverlay("pricing")}
            >
              <i className="icon-dollar-sign text-[13px]" />
              Pricing Rules
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setOverlay("serviceability")}
            >
              <i className="icon-map-pin-check text-[13px]" />
              Serviceability
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Map ============ */}
          <div className="surface-card p-0 overflow-hidden xl:col-span-8">
            <div className="h-[440px] relative overflow-hidden u-background-surface-sunken">
              <iframe
                className="absolute inset-0 w-full h-full border-0 [filter:grayscale(0.15)_contrast(1.02)]"
                title="Map of San Francisco delivery zones"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=San+Francisco&z=13&output=embed"
              ></iframe>
              <div className="absolute top-[8%] left-[10%] size-32 rounded-full pointer-events-none zone-radius-ring-primary" />
              <div className="absolute top-[26%] right-[8%] size-28 rounded-full pointer-events-none zone-radius-ring-success" />
              <div className="absolute bottom-[6%] left-[28%] size-36 rounded-full pointer-events-none zone-radius-ring-warning" />
              <span className="absolute top-[20%] left-[22%] flex flex-col items-center gap-1 pointer-events-none">
                <span className="grid place-items-center size-8 rounded-full shadow-sm u-background-color-primary-600_color-fff">
                  <i className="icon-map-pin text-[14px]" />
                </span>
                <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap surface-card">
                  Zone A · Downtown
                </span>
              </span>
              <span className="absolute top-[38%] right-[16%] flex flex-col items-center gap-1 pointer-events-none">
                <span className="grid place-items-center size-8 rounded-full shadow-sm u-background-color-success-600_color-fff">
                  <i className="icon-map-pin text-[14px]" />
                </span>
                <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap surface-card">
                  Zone B · Riverside
                </span>
              </span>
              <span className="absolute bottom-[18%] left-[38%] flex flex-col items-center gap-1 pointer-events-none">
                <span className="grid place-items-center size-8 rounded-full shadow-sm bg-[var(--color-warning-600)] text-white">
                  <i className="icon-map-pin text-[14px]" />
                </span>
                <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap surface-card">
                  Zone C · Uptown
                </span>
              </span>
              <span className="absolute top-[58%] left-[68%] flex flex-col items-center gap-1 pointer-events-none">
                <span className="grid place-items-center size-7 rounded-full shadow-sm u-background-color-info-600_color-fff">
                  <i className="icon-warehouse text-[13px]" />
                </span>
                <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap surface-card">
                  Central Hub
                </span>
              </span>
              <div className="absolute top-3 start-3 rounded-lg px-3 py-1.5 flex items-center gap-1.5 text-[10.5px] font-semibold surface-card">
                <i className="icon-radar text-[12px] u-color-color-primary-600" />
                San Francisco Metro
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 px-4 py-2.5 border-t u-border-color-border-subtle">
              <span className="text-[11px] font-semibold u-color-text-tertiary">
                Legend:
              </span>
              <span className="flex items-center gap-1.5 text-[11px]">
                <span className="size-2.5 rounded-full inline-block u-background-color-primary-600" />
                Zone A
              </span>
              <span className="flex items-center gap-1.5 text-[11px]">
                <span className="size-2.5 rounded-full inline-block u-background-color-success-600" />
                Zone B
              </span>
              <span className="flex items-center gap-1.5 text-[11px]">
                <span className="size-2.5 rounded-full inline-block u-background-color-warning-600" />
                Zone C
              </span>
              <span className="flex items-center gap-1.5 text-[11px]">
                <span className="size-2.5 rounded-full inline-block u-background-color-info-600" />
                Hub
              </span>
              <span className="text-[11px] ms-auto u-color-text-tertiary">
                Dashed circles approximate zone coverage radius
              </span>
            </div>
          </div>
          {/* ============ Zone Roster ============ */}
          <div className="surface-card !p-0 overflow-hidden xl:col-span-4">
            <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[14px]">
                Zones at a Glance
              </h2>
              <span className="badge-soft badge-neutral !text-[10.5px]">
                6 zones
              </span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)] max-h-[478px] overflow-y-auto scroll-thin">
              <div className="p-3.5 border-0">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-primary-600_color-fff">
                    <i className="icon-map-pin text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Zone A · Downtown
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      14 riders · 96 orders today
                    </p>
                  </div>
                  <span className="badge-soft badge-success !text-[10px] shrink-0">
                    92% cov.
                  </span>
                </div>
              </div>
              <div className="p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-success-600_color-fff">
                    <i className="icon-map-pin text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Zone B · Riverside
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      9 riders · 58 orders today
                    </p>
                  </div>
                  <span className="badge-soft badge-success !text-[10px] shrink-0">
                    88% cov.
                  </span>
                </div>
              </div>
              <div className="p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[var(--color-warning-600)] text-white">
                    <i className="icon-map-pin text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Zone C · Uptown
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      7 riders · 47 orders today
                    </p>
                  </div>
                  <span className="badge-soft badge-warning !text-[10px] shrink-0">
                    74% cov.
                  </span>
                </div>
              </div>
              <div className="p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-info-600_color-fff">
                    <i className="icon-map-pin text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Zone D · Harborview
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      8 riders · 51 orders today
                    </p>
                  </div>
                  <span className="badge-soft badge-success !text-[10px] shrink-0">
                    91% cov.
                  </span>
                </div>
              </div>
              <div className="p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-map-pin text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Zone E · Sunset District
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      6 riders · 34 orders today
                    </p>
                  </div>
                  <span className="badge-soft badge-warning !text-[10px] shrink-0">
                    68% cov.
                  </span>
                </div>
              </div>
              <div className="p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[var(--color-danger-600)] text-white">
                    <i className="icon-map-pin text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Zone F · Outer Mission
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      4 riders · 26 orders today
                    </p>
                  </div>
                  <span className="badge-soft badge-danger !text-[10px] shrink-0">
                    54% cov.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Zone Performance ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
            <h2 className="font-display font-bold text-[14px]">
              Zone Performance
            </h2>
            <Link
              to={all_routes.deliveryCoverage}
              className="text-[11.5px] font-semibold u-color-color-primary-600"
            >
              View coverage report →
            </Link>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[720px]">
              <thead>
                <tr>
                  <th scope="col">محدوده</th>
                  <th scope="col">پیک‌ها</th>
                  <th scope="col">Orders Today</th>
                  <th scope="col">Avg. Delivery</th>
                  <th scope="col">Coverage</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold flex items-center gap-2">
                    <span className="size-2.5 rounded-full inline-block u-background-color-primary-600" />
                    Zone A · Downtown
                  </td>
                  <td>14</td>
                  <td>96</td>
                  <td>22 min</td>
                  <td>92%</td>
                  <td>
                    <span className="badge-soft badge-success">سالم</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold flex items-center gap-2">
                    <span className="size-2.5 rounded-full inline-block u-background-color-success-600" />
                    Zone B · Riverside
                  </td>
                  <td>9</td>
                  <td>58</td>
                  <td>26 min</td>
                  <td>88%</td>
                  <td>
                    <span className="badge-soft badge-success">سالم</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold flex items-center gap-2">
                    <span className="size-2.5 rounded-full inline-block u-background-color-warning-600" />
                    Zone C · Uptown
                  </td>
                  <td>7</td>
                  <td>47</td>
                  <td>31 min</td>
                  <td>74%</td>
                  <td>
                    <span className="badge-soft badge-warning">
                      Needs riders
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold flex items-center gap-2">
                    <span className="size-2.5 rounded-full inline-block u-background-color-info-600" />
                    Zone D · Harborview
                  </td>
                  <td>8</td>
                  <td>51</td>
                  <td>24 min</td>
                  <td>91%</td>
                  <td>
                    <span className="badge-soft badge-success">سالم</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold flex items-center gap-2">
                    <span className="size-2.5 rounded-full inline-block u-background-text-tertiary" />
                    Zone E · Sunset District
                  </td>
                  <td>6</td>
                  <td>34</td>
                  <td>33 min</td>
                  <td>68%</td>
                  <td>
                    <span className="badge-soft badge-warning">
                      Needs riders
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold flex items-center gap-2">
                    <span className="size-2.5 rounded-full inline-block u-background-color-danger-600" />
                    Zone F · Outer Mission
                  </td>
                  <td>4</td>
                  <td>26</td>
                  <td>38 min</td>
                  <td>54%</td>
                  <td>
                    <span className="badge-soft badge-danger">
                      Under-served
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <PricingRulesModal
        open={overlay === "pricing"}
        onClose={() => setOverlay(null)}
      />
      <ServiceabilityModal
        open={overlay === "serviceability"}
        onClose={() => setOverlay(null)}
      />
    </>
  );
};

export default DeliveryZonesMap;
