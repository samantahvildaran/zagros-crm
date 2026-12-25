import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  shipmentCarrierChartOptions,
  shipmentCarrierChartSeries,
  shipmentStatusChartOptions,
  shipmentStatusChartSeries,
} from "./charts/shipmentDeliveryReportCharts";

const ShipmentDeliveryReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Shipment / Delivery Report
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Delivery status breakdown
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
          
      onClick={() => setExportOpen(true)}
    >
            <i className="icon-download text-[13px]" />
            خروجی
          </button>
        </div>
        {/* ============ KPI Gauge Strip ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-6 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-subtle)]">
            <div className="p-4 flex items-center gap-3">
              <span className="icon-chip is-primary size-10 shrink-0">
                <i className="icon-truck text-[17px] leading-none" />
              </span>
              <div className="min-w-0">
                <p className="text-[19px] font-display font-bold leading-none">
                  1,842
                </p>
                <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
                  Total Shipments
                </p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <span className="icon-chip is-success size-10 shrink-0">
                <i className="icon-check-circle-2 text-[17px] leading-none" />
              </span>
              <div className="min-w-0">
                <p className="text-[19px] font-display font-bold leading-none">
                  78%
                </p>
                <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
                  به‌موقع
                </p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <span className="icon-chip is-warning size-10 shrink-0">
                <i className="icon-clock-alert text-[17px] leading-none" />
              </span>
              <div className="min-w-0">
                <p className="text-[19px] font-display font-bold leading-none">
                  15%
                </p>
                <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
                  با تأخیر
                </p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <span className="grid place-items-center size-10 rounded-lg shrink-0 bg-[var(--color-danger-100)] text-[var(--color-danger-700)]">
                <i className="icon-x-circle text-[17px] leading-none" />
              </span>
              <div className="min-w-0">
                <p className="text-[19px] font-display font-bold leading-none">
                  7%
                </p>
                <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
                  Failed
                </p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <span className="grid place-items-center size-10 rounded-lg shrink-0 bg-[var(--color-info-100)] text-[var(--color-info-700)]">
                <i className="icon-timer text-[17px] leading-none" />
              </span>
              <div className="min-w-0">
                <p className="text-[19px] font-display font-bold leading-none">
                  2.4 <span className="text-[12px] font-semibold">روز</span>
                </p>
                <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
                  Avg Transit Time
                </p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <span className="grid place-items-center size-10 rounded-lg shrink-0 bg-[var(--color-accent-100)] text-[var(--color-accent-700)]">
                <i className="icon-rotate-ccw text-[17px] leading-none" />
              </span>
              <div className="min-w-0">
                <p className="text-[19px] font-display font-bold leading-none">
                  2.1%
                </p>
                <p className="text-[11px] mt-1 u-color-text-tertiary truncate">
                  Return Rate
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Delivery Status
            </h2>
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Chart
                  options={shipmentStatusChartOptions(palette)}
                  series={shipmentStatusChartSeries}
                  type="donut"
                  height={130}
                  width={130}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-success-500" />
                  On-Time · 78%
                </div>
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-warning-400" />
                  Delayed · 15%
                </div>
                <div className="flex items-center gap-2 text-[12.5px]">
                  <span className="size-2.5 rounded-full u-background-color-danger-400" />
                  Failed · 7%
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Shipments by Carrier
            </h2>
            <Chart
              options={shipmentCarrierChartOptions(palette)}
              series={shipmentCarrierChartSeries}
              type="bar"
              height={200}
            />
          </div>
        </div>
        {/* ============ Regional / Carrier SLA Breakdown ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[14px]">
                Regional Performance
              </h2>
              <span className="badge-soft badge-success text-[11px]">
                <i className="icon-trending-up text-[11px] leading-none mr-1" />
                +3.2% vs last month
              </span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              <div className="py-2.5 flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[var(--color-primary-100)] text-[var(--color-primary-700)]">
                  <i className="icon-map-pin text-[13px] leading-none" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-semibold">Northeast</span>
                    <span className="u-color-text-tertiary">
                      86% on-time · 512 shipments
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full mt-1.5 bg-[var(--color-neutral-100)]">
                    <div className="h-1.5 rounded-full w-[86%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
              </div>
              <div className="py-2.5 flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[var(--color-primary-100)] text-[var(--color-primary-700)]">
                  <i className="icon-map-pin text-[13px] leading-none" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-semibold">Midwest</span>
                    <span className="u-color-text-tertiary">
                      81% on-time · 438 shipments
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full mt-1.5 bg-[var(--color-neutral-100)]">
                    <div className="h-1.5 rounded-full w-[81%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
              </div>
              <div className="py-2.5 flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[var(--color-primary-100)] text-[var(--color-primary-700)]">
                  <i className="icon-map-pin text-[13px] leading-none" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-semibold">South</span>
                    <span className="u-color-text-tertiary">
                      74% on-time · 601 shipments
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full mt-1.5 bg-[var(--color-neutral-100)]">
                    <div className="h-1.5 rounded-full w-[74%] bg-[var(--color-warning-400)]" />
                  </div>
                </div>
              </div>
              <div className="py-2.5 flex items-center gap-3">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[var(--color-primary-100)] text-[var(--color-primary-700)]">
                  <i className="icon-map-pin text-[13px] leading-none" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-semibold">West</span>
                    <span className="u-color-text-tertiary">
                      69% on-time · 291 shipments
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full mt-1.5 bg-[var(--color-neutral-100)]">
                    <div className="h-1.5 rounded-full w-[69%] bg-[var(--color-danger-400)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-3">
              Carrier SLA Compliance
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-package text-[13px] leading-none u-color-text-tertiary" />
                  FedEx
                </span>
                <span className="font-semibold flex items-center gap-1">
                  92%{" "}
                  <i className="icon-trending-up text-[11px] leading-none text-[var(--color-success-600)]" />
                </span>
              </div>
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-package text-[13px] leading-none u-color-text-tertiary" />
                  UPS
                </span>
                <span className="font-semibold flex items-center gap-1">
                  88%{" "}
                  <i className="icon-trending-up text-[11px] leading-none text-[var(--color-success-600)]" />
                </span>
              </div>
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-package text-[13px] leading-none u-color-text-tertiary" />
                  DHL
                </span>
                <span className="font-semibold flex items-center gap-1">
                  80%{" "}
                  <i className="icon-trending-down text-[11px] leading-none text-[var(--color-danger-600)]" />
                </span>
              </div>
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-package text-[13px] leading-none u-color-text-tertiary" />
                  USPS
                </span>
                <span className="font-semibold flex items-center gap-1">
                  71%{" "}
                  <i className="icon-trending-down text-[11px] leading-none text-[var(--color-danger-600)]" />
                </span>
              </div>
            </div>
            <div className="mt-4 pt-3 flex items-center justify-between text-[11.5px] border-t border-[var(--border-subtle)]">
              <span className="u-color-text-tertiary flex items-center gap-1.5">
                <i className="icon-alert-triangle text-[12px] leading-none text-[var(--color-warning-500)]" />
                SLA target: 85%
              </span>
              <span className="badge-soft badge-info text-[11px]">
                <i className="icon-percent text-[11px] leading-none mr-1" />2 of
                4 below target
              </span>
            </div>
          </div>
        </div>
        {/* ============ Detail Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">
              Recent Shipments
            </h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[680px]">
              <thead>
                <tr>
                  <th scope="col">Tracking #</th>
                  <th scope="col">حمل‌کننده</th>
                  <th scope="col">Origin</th>
                  <th scope="col">مقصد</th>
                  <th scope="col">زمان تقریبی</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">TRK-88231</td>
                  <td className="u-color-text-tertiary">FedEx</td>
                  <td className="u-color-text-tertiary">Chicago, IL</td>
                  <td className="u-color-text-tertiary">Austin, TX</td>
                  <td className="u-color-text-tertiary">Jul 23</td>
                  <td>
                    <span className="badge-soft badge-success">به‌موقع</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">TRK-88245</td>
                  <td className="u-color-text-tertiary">UPS</td>
                  <td className="u-color-text-tertiary">Newark, NJ</td>
                  <td className="u-color-text-tertiary">Boston, MA</td>
                  <td className="u-color-text-tertiary">Jul 22</td>
                  <td>
                    <span className="badge-soft badge-warning">با تأخیر</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">TRK-88260</td>
                  <td className="u-color-text-tertiary">DHL</td>
                  <td className="u-color-text-tertiary">Los Angeles, CA</td>
                  <td className="u-color-text-tertiary">Seattle, WA</td>
                  <td className="u-color-text-tertiary">Jul 24</td>
                  <td>
                    <span className="badge-soft badge-success">به‌موقع</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">TRK-88277</td>
                  <td className="u-color-text-tertiary">USPS</td>
                  <td className="u-color-text-tertiary">Denver, CO</td>
                  <td className="u-color-text-tertiary">Phoenix, AZ</td>
                  <td className="u-color-text-tertiary">Jul 21</td>
                  <td>
                    <span className="badge-soft badge-danger">ناموفق</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">TRK-88291</td>
                  <td className="u-color-text-tertiary">FedEx</td>
                  <td className="u-color-text-tertiary">Miami, FL</td>
                  <td className="u-color-text-tertiary">Atlanta, GA</td>
                  <td className="u-color-text-tertiary">Jul 23</td>
                  <td>
                    <span className="badge-soft badge-success">به‌موقع</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">TRK-88304</td>
                  <td className="u-color-text-tertiary">UPS</td>
                  <td className="u-color-text-tertiary">Dallas, TX</td>
                  <td className="u-color-text-tertiary">Kansas City, MO</td>
                  <td className="u-color-text-tertiary">Jul 24</td>
                  <td>
                    <span className="badge-soft badge-success">به‌موقع</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">TRK-88318</td>
                  <td className="u-color-text-tertiary">DHL</td>
                  <td className="u-color-text-tertiary">Portland, OR</td>
                  <td className="u-color-text-tertiary">Sacramento, CA</td>
                  <td className="u-color-text-tertiary">Jul 25</td>
                  <td>
                    <span className="badge-soft badge-warning">با تأخیر</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">TRK-88329</td>
                  <td className="u-color-text-tertiary">FedEx</td>
                  <td className="u-color-text-tertiary">Houston, TX</td>
                  <td className="u-color-text-tertiary">New Orleans, LA</td>
                  <td className="u-color-text-tertiary">Jul 22</td>
                  <td>
                    <span className="badge-soft badge-success">به‌موقع</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">TRK-88341</td>
                  <td className="u-color-text-tertiary">USPS</td>
                  <td className="u-color-text-tertiary">Columbus, OH</td>
                  <td className="u-color-text-tertiary">Pittsburgh, PA</td>
                  <td className="u-color-text-tertiary">Jul 25</td>
                  <td>
                    <span className="badge-soft badge-success">به‌موقع</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">TRK-88356</td>
                  <td className="u-color-text-tertiary">UPS</td>
                  <td className="u-color-text-tertiary">Salt Lake City, UT</td>
                  <td className="u-color-text-tertiary">Boise, ID</td>
                  <td className="u-color-text-tertiary">Jul 21</td>
                  <td>
                    <span className="badge-soft badge-danger">ناموفق</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">TRK-88370</td>
                  <td className="u-color-text-tertiary">DHL</td>
                  <td className="u-color-text-tertiary">San Diego, CA</td>
                  <td className="u-color-text-tertiary">Las Vegas, NV</td>
                  <td className="u-color-text-tertiary">Jul 26</td>
                  <td>
                    <span className="badge-soft badge-success">به‌موقع</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Shipment Data"
      />
    </>
  );
};

export default ShipmentDeliveryReport;
