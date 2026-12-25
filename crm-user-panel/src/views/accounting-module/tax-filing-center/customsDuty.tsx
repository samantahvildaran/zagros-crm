import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { useChartPalette } from "../../../hooks/useChartPalette";
import { all_routes } from "../../../routes/all_routes";
import { customsTrendOptions, customsTrendSeries } from "./customsDutyCharts";
import { CUSTOMS_FILING_HISTORY, DUTY_LINE_ITEMS } from "./customsDutyData";

const CustomsDuty = () => {
  const palette = useChartPalette();

  return (
    <>
      <Breadcrumb title="Customs Duty" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.taxFilingCenter} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[21px]">Customs Duty</h1>
              <p className="text-[12.5px] mt-1 u-color-text-tertiary">United Kingdom · Q2 2026</p>
            </div>
          </div>
          <span className="badge-soft badge-info">
            <i className="icon-loader text-[10px]" />
            در حال انجام
          </span>
        </div>

        {/* ============ Customs Metric Card Grid ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="surface-card p-4">
            <div className="flex items-start justify-between">
              <div className="size-9 rounded-lg flex items-center justify-center shrink-0 u-background-color-primary-50_color-color-primary-600">
                <i className="icon-package text-[16px] leading-none" />
              </div>
              <span className="badge-soft badge-success text-[10.5px]">
                <i className="icon-trending-up text-[10px]" />
                +6.1%
              </span>
            </div>
            <p className="text-[11px] u-color-text-tertiary mt-3">Declared Import Value</p>
            <p className="text-[19px] font-display font-bold mt-0.5">£61,400</p>
            <p className="text-[10.5px] u-color-text-tertiary mt-1">vs £57,880 in Q1 2026</p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-start justify-between">
              <div className="size-9 rounded-lg flex items-center justify-center shrink-0 u-background-color-info-50_color-color-info-600">
                <i className="icon-percent text-[16px] leading-none" />
              </div>
              <span className="badge-soft badge-neutral text-[10.5px]">Avg 14.9%</span>
            </div>
            <p className="text-[11px] u-color-text-tertiary mt-3">Duty Assessed</p>
            <p className="text-[19px] font-display font-bold mt-0.5">£9,120</p>
            <p className="text-[10.5px] u-color-text-tertiary mt-1">Blended rate across HS codes</p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-start justify-between">
              <div className="size-9 rounded-lg flex items-center justify-center shrink-0 u-background-color-warning-50_color-color-warning-600">
                <i className="icon-ship text-[16px] leading-none" />
              </div>
              <span className="badge-soft badge-warning text-[10.5px]">6 pending</span>
            </div>
            <p className="text-[11px] u-color-text-tertiary mt-3">Shipments Cleared</p>
            <p className="text-[19px] font-display font-bold mt-0.5">24 / 30</p>
            <p className="text-[10.5px] u-color-text-tertiary mt-1">HMRC CDS entries this quarter</p>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-start justify-between">
              <div className="size-9 rounded-lg flex items-center justify-center shrink-0 u-background-color-success-50_color-color-success-600">
                <i className="icon-wallet text-[16px] leading-none" />
              </div>
              <span className="badge-soft badge-info text-[10.5px]">Due Aug 15</span>
            </div>
            <p className="text-[11px] u-color-text-tertiary mt-3">Balance Outstanding</p>
            <p className="text-[19px] font-display font-bold mt-0.5 u-color-color-warning-600">£3,192</p>
            <p className="text-[10.5px] u-color-text-tertiary mt-1">65% paid to date</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-1">Duty Assessed · Last 4 Quarters</h2>
            <Chart type="bar" height={240} options={customsTrendOptions(palette)} series={customsTrendSeries} />
          </div>
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-4">HMRC Declaration (CDS)</h2>
            <div className="space-y-2.5">
              {DUTY_LINE_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    item.highlighted ? "u-background-color-primary-50" : "u-background-surface-sunken"
                  }`}
                >
                  <span className={`text-[12.5px] ${item.highlighted ? "font-semibold" : ""}`}>{item.label}</span>
                  <span className="font-semibold text-[12.5px]">{item.value}</span>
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
                  <th scope="col">Import Value</th>
                  <th scope="col">Duty Assessed</th>
                  <th scope="col">ارسال‌ها</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {CUSTOMS_FILING_HISTORY.map((row) => (
                  <tr key={row.id}>
                    <td className="font-medium">{row.period}</td>
                    <td>{row.importValue}</td>
                    <td>{row.dutyAssessed}</td>
                    <td>{row.shipments}</td>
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
          6 shipments awaiting HMRC clearance confirmation before the CDS declaration can be finalized. Balance of
          £3,192 due by Aug 15, 2026.
        </div>
      </main>
    </>
  );
};

export default CustomsDuty;
