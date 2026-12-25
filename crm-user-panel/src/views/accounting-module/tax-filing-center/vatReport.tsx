import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import { all_routes } from "../../../routes/all_routes";
import { vatTrendOptions, vatTrendSeries } from "./vatReportCharts";
import { VAT_FILING_HISTORY, VAT_RATE_BANDS, VAT_RETURN_BOXES } from "./vatReportData";

const VatReport = () => {
  const palette = useChartPalette();
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="گزارش مالیات بر ارزش افزوده" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.taxFilingCenter} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[21px]">گزارش مالیات بر ارزش افزوده</h1>
              <p className="text-[12.5px] mt-1 u-color-text-tertiary">United Kingdom · Q2 2026</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-soft badge-info">در حال انجام</span>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
          </div>
        </div>

        {/* ============ VAT Summary Widget: gauge-style icon strip ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y sm:divide-y-0 divide-[var(--border-subtle)] border-b u-border-color-border-subtle">
            <div className="p-4 lg:p-5 flex items-center gap-3">
              <span className="size-9 rounded-full flex items-center justify-center shrink-0 bg-[var(--color-neutral-100)]">
                <i className="icon-receipt text-[16px] leading-none text-[var(--color-neutral-600)]" />
              </span>
              <div className="min-w-0">
                <p className="text-[17px] font-display font-bold leading-tight truncate">£62,400</p>
                <p className="text-[10.5px] u-color-text-tertiary mt-0.5">Total Sales (excl. VAT)</p>
              </div>
            </div>
            <div className="p-4 lg:p-5 flex items-center gap-3">
              <span className="size-9 rounded-full flex items-center justify-center shrink-0 bg-[var(--color-primary-100)]">
                <i className="icon-percent text-[16px] leading-none text-[var(--color-primary-600)]" />
              </span>
              <div className="min-w-0">
                <p className="text-[17px] font-display font-bold leading-tight truncate text-[var(--color-primary-600)]">
                  £12,480
                </p>
                <p className="text-[10.5px] u-color-text-tertiary mt-0.5">VAT Due on Sales</p>
              </div>
            </div>
            <div className="p-4 lg:p-5 flex items-center gap-3">
              <span className="size-9 rounded-full flex items-center justify-center shrink-0 bg-[var(--color-info-100)]">
                <i className="icon-file-text text-[16px] leading-none text-[var(--color-info-600)]" />
              </span>
              <div className="min-w-0">
                <p className="text-[17px] font-display font-bold leading-tight truncate text-[var(--color-info-600)]">
                  £2,140
                </p>
                <p className="text-[10.5px] u-color-text-tertiary mt-0.5">VAT Reclaimed</p>
              </div>
            </div>
            <div className="p-4 lg:p-5 flex items-center gap-3">
              <span className="size-9 rounded-full flex items-center justify-center shrink-0 bg-[var(--color-success-100)]">
                <i className="icon-check-circle text-[16px] leading-none text-[var(--color-success-600)]" />
              </span>
              <div className="min-w-0">
                <p className="text-[17px] font-display font-bold leading-tight truncate text-[var(--color-success-600)]">
                  £10,340
                </p>
                <p className="text-[10.5px] u-color-text-tertiary mt-0.5">Net VAT Due</p>
              </div>
            </div>
            <div className="p-4 lg:p-5 flex items-center gap-3">
              <span className="size-9 rounded-full flex items-center justify-center shrink-0 bg-[var(--color-accent-100)]">
                <i className="icon-trending-up text-[16px] leading-none text-[var(--color-accent-600)]" />
              </span>
              <div className="min-w-0">
                <p className="text-[17px] font-display font-bold leading-tight truncate">+3.8%</p>
                <p className="text-[10.5px] u-color-text-tertiary mt-0.5">QoQ Net VAT Growth</p>
              </div>
            </div>
            <div className="p-4 lg:p-5 flex items-center gap-3">
              <span className="size-9 rounded-full flex items-center justify-center shrink-0 bg-[var(--color-warning-100)]">
                <i className="icon-clock text-[16px] leading-none text-[var(--color-warning-600)]" />
              </span>
              <div className="min-w-0">
                <p className="text-[17px] font-display font-bold leading-tight truncate">26 days</p>
                <p className="text-[10.5px] u-color-text-tertiary mt-0.5">Until Filing Deadline</p>
              </div>
            </div>
          </div>
          <div className="p-4 lg:p-5">
            <div className="flex items-center justify-between text-[11px] u-color-text-tertiary mb-1.5">
              <span>Reclaim offset</span>
              <span className="font-semibold text-[var(--text-primary)]">17.2% of VAT due reclaimed as input tax</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden flex u-background-surface-sunken">
              <div className="h-full w-[82.8%] bg-[var(--color-primary-500)]" />
              <div className="h-full w-[17.2%] bg-[var(--color-info-500)]" />
            </div>
            <div className="flex items-center gap-4 mt-2 text-[10.5px] u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full u-background-color-primary-500" />
                Net payable
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full u-background-color-info-500" />
                Reclaimed input VAT
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-1">Net VAT Due · Last 4 Quarters</h2>
            <Chart type="bar" height={240} options={vatTrendOptions(palette)} series={vatTrendSeries} />
            <div className="grid grid-cols-3 gap-3 mt-2 pt-4 border-t u-border-color-border-subtle">
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">4-Qtr Average</p>
                <p className="text-[14px] font-display font-bold mt-0.5">£9,935</p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Highest Quarter</p>
                <p className="text-[14px] font-display font-bold mt-0.5">£10,340</p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Effective Rate</p>
                <p className="text-[14px] font-display font-bold mt-0.5">20.0%</p>
              </div>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-4">HMRC VAT Return Boxes</h2>
            <div className="space-y-2.5">
              {VAT_RETURN_BOXES.map((box) => (
                <div
                  key={box.id}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    box.highlighted ? "u-background-color-primary-50" : "u-background-surface-sunken"
                  }`}
                >
                  <span className={`text-[12.5px] ${box.highlighted ? "font-semibold" : ""}`}>{box.label}</span>
                  <span className="font-semibold text-[12.5px]">{box.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============ VAT Rate Breakdown ============ */}
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-[14px]">Sales by VAT Rate · Q2 2026</h2>
            <span className="badge-soft badge-neutral text-[10.5px]">3 rate bands</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {VAT_RATE_BANDS.map((band) => (
              <div key={band.id} className="p-3.5 rounded-lg u-background-surface-sunken">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12.5px] font-semibold">{band.label}</span>
                  <span className={band.badgeClass}>{band.badgeText}</span>
                </div>
                <p className="text-[16px] font-display font-bold">{band.amount}</p>
                <p className="text-[10.5px] u-color-text-tertiary mt-1">{band.vatCharged}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ============ Quarterly History ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">Filing History</h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[600px]">
              <thead>
                <tr>
                  <th scope="col">دوره</th>
                  <th scope="col">VAT Due on Sales</th>
                  <th scope="col">VAT Reclaimed</th>
                  <th scope="col">Net VAT Due</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {VAT_FILING_HISTORY.map((row) => (
                  <tr key={row.id}>
                    <td className="font-medium">{row.period}</td>
                    <td>{row.vatDueOnSales}</td>
                    <td>{row.vatReclaimed}</td>
                    <td>{row.netVatDue}</td>
                    <td>
                      <span className={row.statusClass}>{row.statusText}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-lg text-[12.5px] u-background-color-info-50_color-color-info-700">
          <i className="icon-info text-[14px]" />
          Submission via Making Tax Digital (MTD) API scheduled for Jul 27, 2026.
        </div>
      </main>

      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="VAT Report" />
    </>
  );
};

export default VatReport;
