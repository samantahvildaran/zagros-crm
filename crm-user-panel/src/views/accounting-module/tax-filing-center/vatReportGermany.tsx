import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import { useChartPalette } from "../../../hooks/useChartPalette";
import { all_routes } from "../../../routes/all_routes";
import { vatGermanyTrendOptions, vatGermanyTrendSeries } from "./vatReportGermanyCharts";
import { ELSTER_LINES, VAT_GERMANY_FILING_HISTORY } from "./vatReportGermanyData";

const VatReportGermany = () => {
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
              <p className="text-[12.5px] mt-1 u-color-text-tertiary">Germany · Q2 2026</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-soft badge-success">
              <i className="icon-check text-[10px]" />
              Filed
            </span>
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

        {/* ============ VAT Metric Card Grid ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="surface-card p-4">
            <div className="flex items-start justify-between">
              <div className="size-9 rounded-lg flex items-center justify-center shrink-0 u-background-color-primary-50_color-color-primary-600">
                <i className="icon-file-text text-[16px] leading-none" />
              </div>
              <span className="badge-soft badge-success text-[10.5px]">
                <i className="icon-trending-up text-[10px]" />
                +2.3%
              </span>
            </div>
            <p className="text-[11px] u-color-text-tertiary mt-3">Umsatz (netto)</p>
            <p className="text-[19px] font-display font-bold mt-0.5">€54,700</p>
            <p className="text-[10.5px] u-color-text-tertiary mt-1">vs €53,470 in Q1 2026</p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-start justify-between">
              <div className="size-9 rounded-lg flex items-center justify-center shrink-0 u-background-color-info-50_color-color-info-600">
                <i className="icon-percent text-[16px] leading-none" />
              </div>
              <span className="badge-soft badge-success text-[10.5px]">
                <i className="icon-trending-up text-[10px]" />
                +2.2%
              </span>
            </div>
            <p className="text-[11px] u-color-text-tertiary mt-3">Umsatzsteuer (19%)</p>
            <p className="text-[19px] font-display font-bold mt-0.5">€10,393</p>
            <p className="text-[10.5px] u-color-text-tertiary mt-1">Output VAT on sales · KZ 81</p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-start justify-between">
              <div className="size-9 rounded-lg flex items-center justify-center shrink-0 u-background-color-warning-50_color-color-warning-600">
                <i className="icon-receipt text-[16px] leading-none" />
              </div>
              <span className="badge-soft badge-success text-[10.5px]">
                <i className="icon-trending-up text-[10px]" />
                +2.9%
              </span>
            </div>
            <p className="text-[11px] u-color-text-tertiary mt-3">Vorsteuer Reclaimed</p>
            <p className="text-[19px] font-display font-bold mt-0.5">€1,153</p>
            <p className="text-[10.5px] u-color-text-tertiary mt-1">Input VAT on purchases · KZ 66</p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-start justify-between">
              <div className="size-9 rounded-lg flex items-center justify-center shrink-0 u-background-color-success-50_color-color-success-600">
                <i className="icon-wallet text-[16px] leading-none" />
              </div>
              <span className="badge-soft badge-danger text-[10.5px]">
                <i className="icon-trending-down text-[10px]" />
                -1.7%
              </span>
            </div>
            <p className="text-[11px] u-color-text-tertiary mt-3">Zahllast (Net VAT Due)</p>
            <p className="text-[19px] font-display font-bold mt-0.5 u-color-color-success-600">€9,240</p>
            <p className="text-[10.5px] u-color-text-tertiary mt-1">Due date: Aug 10, 2026</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-1">Zahllast · Last 4 Quarters</h2>
            <Chart type="bar" height={240} options={vatGermanyTrendOptions(palette)} series={vatGermanyTrendSeries} />
          </div>
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-4">ELSTER Umsatzsteuervoranmeldung</h2>
            <div className="space-y-2.5">
              {ELSTER_LINES.map((line) => (
                <div
                  key={line.id}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    line.highlighted ? "u-background-color-primary-50" : "u-background-surface-sunken"
                  }`}
                >
                  <span className={`text-[12.5px] ${line.highlighted ? "font-semibold" : ""}`}>{line.label}</span>
                  <span className="font-semibold text-[12.5px]">{line.value}</span>
                </div>
              ))}
            </div>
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
                  <th scope="col">Vorsteuer Reclaimed</th>
                  <th scope="col">Zahllast</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {VAT_GERMANY_FILING_HISTORY.map((row) => (
                  <tr key={row.id}>
                    <td className="font-medium">{row.period}</td>
                    <td>{row.vatDueOnSales}</td>
                    <td>{row.vorsteuerReclaimed}</td>
                    <td>{row.zahllast}</td>
                    <td>
                      <span className={row.statusClass}>{row.statusText}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-lg text-[12.5px] u-background-color-success-50_color-color-success-700">
          <i className="icon-check-circle text-[14px]" />
          Filed via ELSTER (Elektronische Steuererklärung) on Jul 10, 2026 · Confirmation ID DE-USt-2026Q2-88214.
        </div>
      </main>

      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="VAT Report" />
    </>
  );
};

export default VatReportGermany;
