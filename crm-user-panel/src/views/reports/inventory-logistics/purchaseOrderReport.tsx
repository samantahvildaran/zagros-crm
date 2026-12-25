import { useState } from "react";
import Chart from "react-apexcharts";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  poStatusChartOptions,
  poStatusChartSeries,
  poVolumeChartOptions,
  poVolumeChartSeries,
} from "./charts/purchaseOrderReportCharts";

const PurchaseOrderReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  const palette = useChartPalette();

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Purchase Order Report
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Order status overview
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
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-1">
              PO Volume · Last 6 Weeks
            </h2>
            <Chart
              options={poVolumeChartOptions(palette)}
              series={poVolumeChartSeries}
              type="bar"
              height={240}
            />
          </div>
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Status Mix
            </h2>
            <Chart
              options={poStatusChartOptions(palette)}
              series={poStatusChartSeries}
              type="donut"
              height={220}
            />
          </div>
        </div>
        {/* ============ Supplier Leaderboard ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[14px]">
                Top Suppliers by PO Value
              </h2>
              <span className="text-[11px] u-color-text-tertiary">
                Last 30 days
              </span>
            </div>
            <p className="text-[11.5px] mb-3.5 u-color-text-tertiary">
              Ranked by total purchase order value fulfilled this period
            </p>
            <ol className="divide-y divide-[var(--border-subtle)]">
              <li className="flex items-center gap-3 py-2.5">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-display font-bold leading-none shrink-0 bg-[var(--color-warning-500)] text-[#fff]">
                  1
                </span>
                <img
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-9 rounded-full shrink-0"
                  alt="Nova Components supplier logo"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">
                    Nova Components
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    14 orders · 99.1% on-time
                  </p>
                </div>
                <div className="text-end shrink-0">
                  <p className="text-[13.5px] font-display font-bold leading-none">
                    $84,320
                  </p>
                  <p className="text-[10.5px] mt-1 font-semibold inline-flex items-center gap-0.5 justify-end u-color-color-success-600_font-weight-600">
                    <i className="icon-trending-up text-[9px] leading-none" />
                    +12.4%
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3 py-2.5">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-display font-bold leading-none shrink-0 bg-[var(--color-neutral-400)] text-[#fff]">
                  2
                </span>
                <img
                  src="assets/img/avatar/avatar-12.jpg"
                  className="size-9 rounded-full shrink-0"
                  alt="Brightpack Ltd supplier logo"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">
                    Brightpack Ltd
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    9 orders · 96.4% on-time
                  </p>
                </div>
                <div className="text-end shrink-0">
                  <p className="text-[13.5px] font-display font-bold leading-none">
                    $61,540
                  </p>
                  <p className="text-[10.5px] mt-1 font-semibold inline-flex items-center gap-0.5 justify-end u-color-color-success-600_font-weight-600">
                    <i className="icon-trending-up text-[9px] leading-none" />
                    +6.8%
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3 py-2.5">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-display font-bold leading-none shrink-0 bg-[var(--color-accent-600)] text-[#fff]">
                  3
                </span>
                <img
                  src="assets/img/avatar/avatar-18.jpg"
                  className="size-9 rounded-full shrink-0"
                  alt="Northwind Corp supplier logo"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">
                    Northwind Corp
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    11 orders · 91.8% on-time
                  </p>
                </div>
                <div className="text-end shrink-0">
                  <p className="text-[13.5px] font-display font-bold leading-none">
                    $54,210
                  </p>
                  <p className="text-[10.5px] mt-1 font-semibold inline-flex items-center gap-0.5 justify-end text-[var(--color-danger-600)]">
                    <i className="icon-trending-down text-[9px] leading-none" />
                    -2.1%
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3 py-2.5">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-display font-bold leading-none shrink-0 badge-solid-neutral">
                  4
                </span>
                <img
                  src="assets/img/avatar/avatar-24.jpg"
                  className="size-9 rounded-full shrink-0"
                  alt="Skyline Textiles supplier logo"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">
                    Skyline Textiles
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    8 orders · 94.0% on-time
                  </p>
                </div>
                <div className="text-end shrink-0">
                  <p className="text-[13.5px] font-display font-bold leading-none">
                    $41,860
                  </p>
                  <p className="text-[10.5px] mt-1 font-semibold inline-flex items-center gap-0.5 justify-end u-color-color-success-600_font-weight-600">
                    <i className="icon-trending-up text-[9px] leading-none" />
                    +3.5%
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3 py-2.5">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-display font-bold leading-none shrink-0 badge-solid-neutral">
                  5
                </span>
                <img
                  src="assets/img/avatar/avatar-09.jpg"
                  className="size-9 rounded-full shrink-0"
                  alt="Everline Supplies supplier logo"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold truncate">
                    Everline Supplies
                  </p>
                  <p className="text-[11px] u-color-text-tertiary">
                    7 orders · 88.6% on-time
                  </p>
                </div>
                <div className="text-end shrink-0">
                  <p className="text-[13.5px] font-display font-bold leading-none">
                    $29,470
                  </p>
                  <p className="text-[10.5px] mt-1 font-semibold inline-flex items-center gap-0.5 justify-end text-[var(--color-danger-600)]">
                    <i className="icon-trending-down text-[9px] leading-none" />
                    -5.9%
                  </p>
                </div>
              </li>
            </ol>
          </div>
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-1">
              Fulfillment Breakdown
            </h2>
            <p className="text-[11.5px] mb-3.5 u-color-text-tertiary">
              Cycle-time and value insights for this period
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[12px] u-color-text-tertiary">
                  Avg. approval time
                </span>
                <span className="text-[12.5px] font-semibold">1.8 days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] u-color-text-tertiary">
                  Avg. delivery lead time
                </span>
                <span className="text-[12.5px] font-semibold">6.2 days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] u-color-text-tertiary">
                  Total PO value (period)
                </span>
                <span className="text-[12.5px] font-semibold">$271,400</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] u-color-text-tertiary">
                  Avg. order value
                </span>
                <span className="text-[12.5px] font-semibold">$1,313</span>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-[var(--border-subtle)] text-[11.5px]">
              <span className="u-color-text-tertiary">
                Best on-time supplier
              </span>
              <span className="font-semibold inline-flex items-center gap-1 u-color-color-success-600_font-weight-600">
                <i className="icon-trending-up text-[11px] leading-none" />
                Nova Components 99.1%
              </span>
            </div>
          </div>
        </div>
        {/* ============ Detail Table ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">
              Recent Purchase Orders
            </h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[640px]">
              <thead>
                <tr>
                  <th scope="col">PO #</th>
                  <th scope="col">تأمین‌کننده</th>
                  <th scope="col">Order Date</th>
                  <th scope="col">مبلغ</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">PO-4821</td>
                  <td className="u-color-text-tertiary">Nova Components</td>
                  <td className="u-color-text-tertiary">Jul 18</td>
                  <td>$12,480.00</td>
                  <td>
                    <span className="badge-soft badge-success">دریافت‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">PO-4822</td>
                  <td className="u-color-text-tertiary">Skyline Textiles</td>
                  <td className="u-color-text-tertiary">Jul 19</td>
                  <td>$5,260.00</td>
                  <td>
                    <span className="badge-soft badge-primary">ارسال‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">PO-4823</td>
                  <td className="u-color-text-tertiary">Everline Supplies</td>
                  <td className="u-color-text-tertiary">Jul 20</td>
                  <td>$3,140.00</td>
                  <td>
                    <span className="badge-soft badge-neutral">پیش‌نویس</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">PO-4824</td>
                  <td className="u-color-text-tertiary">Nova Components</td>
                  <td className="u-color-text-tertiary">Jul 21</td>
                  <td>$8,900.00</td>
                  <td>
                    <span className="badge-soft badge-danger">لغوشده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">PO-4825</td>
                  <td className="u-color-text-tertiary">Brightpack Ltd</td>
                  <td className="u-color-text-tertiary">Jul 21</td>
                  <td>$21,050.00</td>
                  <td>
                    <span className="badge-soft badge-success">دریافت‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">PO-4826</td>
                  <td className="u-color-text-tertiary">Northwind Corp</td>
                  <td className="u-color-text-tertiary">Jul 22</td>
                  <td>$9,760.00</td>
                  <td>
                    <span className="badge-soft badge-primary">ارسال‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">PO-4827</td>
                  <td className="u-color-text-tertiary">Everline Supplies</td>
                  <td className="u-color-text-tertiary">Jul 22</td>
                  <td>$4,320.00</td>
                  <td>
                    <span className="badge-soft badge-success">دریافت‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">PO-4828</td>
                  <td className="u-color-text-tertiary">Skyline Textiles</td>
                  <td className="u-color-text-tertiary">Jul 23</td>
                  <td>$15,880.00</td>
                  <td>
                    <span className="badge-soft badge-neutral">پیش‌نویس</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">PO-4829</td>
                  <td className="u-color-text-tertiary">Brightpack Ltd</td>
                  <td className="u-color-text-tertiary">Jul 23</td>
                  <td>$6,540.00</td>
                  <td>
                    <span className="badge-soft badge-success">دریافت‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">PO-4830</td>
                  <td className="u-color-text-tertiary">Nova Components</td>
                  <td className="u-color-text-tertiary">Jul 24</td>
                  <td>$11,200.00</td>
                  <td>
                    <span className="badge-soft badge-primary">ارسال‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">PO-4831</td>
                  <td className="u-color-text-tertiary">Northwind Corp</td>
                  <td className="u-color-text-tertiary">Jul 24</td>
                  <td>$18,430.00</td>
                  <td>
                    <span className="badge-soft badge-danger">لغوشده</span>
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
        entity="Purchase Orders"
      />
    </>
  );
};

export default PurchaseOrderReport;
