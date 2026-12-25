import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { useChartPalette } from "../../../hooks/useChartPalette";
import { all_routes } from "../../../routes/all_routes";
import { whtCategoryOptions, whtCategorySeries, whtTrendOptions, whtTrendSeries } from "./withholdingTaxCharts";
import { FILING_TIMELINE, PAYEE_BREAKDOWN, WHT_RATE_REFERENCE } from "./withholdingTaxData";

const stepIcon = (status: "done" | "active" | "pending") => {
  if (status === "done") {
    return (
      <span className="icon-chip is-success size-6 shrink-0">
        <i className="icon-check text-[11px]" />
      </span>
    );
  }
  if (status === "active") {
    return (
      <span className="icon-chip is-warning size-6 shrink-0">
        <i className="icon-loader-2 text-[11px]" />
      </span>
    );
  }
  return (
    <span className="grid place-items-center size-6 rounded-full shrink-0 bg-sunken text-tertiary">
      <i className="icon-circle text-[11px]" />
    </span>
  );
};

const WithholdingTax = () => {
  const palette = useChartPalette();

  return (
    <>
      <Breadcrumb title="Withholding Tax" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Withholding Tax</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">Meridian APAC Pte. · Singapore · Q2 2026</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={all_routes.taxFilingCenter} className="btn btn-outline !text-[12.5px]">
              <i className="icon-arrow-left text-[13px]" />
              Filing Center
            </Link>
          </div>
        </div>

        {/* ============ KPI Strip ============ */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
          <article className="surface-card is-interactive p-4">
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Amount Due</p>
            <h2 className="font-display font-extrabold text-[19px] leading-none mt-1.5">S$6,120</h2>
            <p className="text-[10.5px] mt-1 text-warning-600 flex items-center gap-1">
              <i className="icon-clock text-[10px]" />
              Due Aug 15, 2026
            </p>
          </article>
          <article className="surface-card is-interactive p-4">
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Total Withheld (Q2)</p>
            <h3 className="font-display font-extrabold text-[19px] leading-none mt-1.5">S$41,860</h3>
            <p className="text-[10.5px] mt-1 text-tertiary">Across 3 payment categories</p>
          </article>
          <article className="surface-card is-interactive p-4">
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Filing Progress</p>
            <h3 className="font-display font-extrabold text-[19px] leading-none mt-1.5 text-info-600">55%</h3>
            <p className="text-[10.5px] mt-1 text-tertiary">S45 form in preparation</p>
          </article>
          <article className="surface-card is-interactive p-4">
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Payees Subject to WHT</p>
            <h3 className="font-display font-extrabold text-[19px] leading-none mt-1.5">12</h3>
            <p className="text-[10.5px] mt-1 text-tertiary">2 non-resident directors</p>
          </article>
          <article className="surface-card is-interactive p-4">
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Open Exceptions</p>
            <h3 className="font-display font-extrabold text-[19px] leading-none mt-1.5 text-danger-600">1</h3>
            <p className="text-[10.5px] mt-1 text-tertiary">Missing COR for 1 payee</p>
          </article>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Withholding Trend + Category Mix ============ */}
          <div className="surface-card p-4 xl:col-span-8">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[13.5px]">Withholding Tax by Quarter</h2>
              <div className="flex items-center gap-3 text-[11px] text-tertiary">
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-accent-500" />
                  Withheld
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-primary-600" />
                  Remitted
                </span>
              </div>
            </div>
            <div className="mt-2">
              <Chart type="bar" height={280} options={whtTrendOptions(palette)} series={whtTrendSeries} />
            </div>
          </div>

          <div className="surface-card p-4 xl:col-span-4">
            <h2 className="font-display font-bold text-[13.5px] mb-1">Withholding by Category</h2>
            <Chart type="donut" height={240} options={whtCategoryOptions(palette)} series={whtCategorySeries} />
          </div>

          {/* ============ Payee Breakdown ============ */}
          <div className="surface-card !p-0 overflow-hidden xl:col-span-12">
            <div className="flex items-center justify-between p-3.5 border-b border-color-subtle">
              <h2 className="font-display font-bold text-[13.5px]">Payee Breakdown · Q2 2026</h2>
              <span className="badge-soft badge-neutral">12 payees</span>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[900px]">
                <thead>
                  <tr>
                    <th scope="col">Payee</th>
                    <th scope="col">دسته‌بندی</th>
                    <th scope="col">کشور</th>
                    <th className="text-right" scope="col">
                      Gross Payment
                    </th>
                    <th className="text-center" scope="col">
                      WHT Rate
                    </th>
                    <th className="text-right" scope="col">
                      Tax Withheld
                    </th>
                    <th scope="col">وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  {PAYEE_BREAKDOWN.map((row) => (
                    <tr key={row.id}>
                      <td className="font-semibold">{row.payee}</td>
                      <td className="text-tertiary">{row.category}</td>
                      <td className="text-tertiary">{row.country}</td>
                      <td className={row.grossPaymentClass}>{row.grossPayment}</td>
                      <td className="text-center">{row.rate}</td>
                      <td className="text-right font-semibold">{row.taxWithheld}</td>
                      <td>
                        <span className={row.statusClass}>{row.statusText}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ============ Filing Timeline ============ */}
          <div className="surface-card !p-0 overflow-hidden xl:col-span-5">
            <div className="flex items-center justify-between p-3.5 border-b border-color-subtle">
              <h2 className="font-display font-bold text-[13.5px]">Filing Timeline</h2>
              <span className="badge-soft badge-info">55% complete</span>
            </div>
            <div className="p-3.5">
              <div className="step-rail">
                {FILING_TIMELINE.map((step, index) => (
                  <div
                    key={step.id}
                    className={`flex items-start gap-3 ${index < FILING_TIMELINE.length - 1 ? "pb-3" : ""}`}
                  >
                    {stepIcon(step.status)}
                    <div>
                      <p
                        className={`text-[12.5px] font-semibold ${step.status === "pending" ? "text-tertiary" : ""}`}
                      >
                        {step.title}
                      </p>
                      <p className="text-[11px] text-tertiary">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ============ Rate Reference ============ */}
          <div className="surface-card !p-0 overflow-hidden xl:col-span-7">
            <div className="flex items-center justify-between p-3.5 border-b border-color-subtle">
              <h2 className="font-display font-bold text-[13.5px]">Statutory WHT Rate Reference · Singapore</h2>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {WHT_RATE_REFERENCE.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3.5">
                  <div>
                    <p className="text-[12.5px] font-semibold">{item.title}</p>
                    <p className="text-[10.5px] text-tertiary mt-0.5">{item.detail}</p>
                  </div>
                  <span className="badge-soft badge-neutral">{item.rate}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ============ AI Tax Insight ============ */}
          <div className="ai-callout p-4 xl:col-span-12">
            <div className="flex items-start gap-3">
              <i className="icon-wand-sparkles text-[16px] shrink-0 mt-0.5 text-primary-600" />
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-[13px] font-semibold">Treaty relief may lower rate for Orbit Media Licensing Inc.</p>
                  <span className="badge-soft badge-success">Est. S$840 savings</span>
                </div>
                <p className="text-[12.5px] mt-1 text-secondary">
                  A valid Certificate of Residence would reduce the royalty withholding rate from 10% to the
                  US–Singapore treaty rate. Request the COR before filing to avoid over-withholding.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default WithholdingTax;
