import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { useChartPalette } from "../../../hooks/useChartPalette";
import { all_routes } from "../../../routes/all_routes";
import {
  taxJurisdictionOptions,
  taxJurisdictionSeries,
  taxProvisionOptions,
  taxProvisionSeries,
} from "./corporateTaxCharts";
import { COMPLIANCE_CALENDAR, ENTITY_TAX_POSITIONS, RECENT_FILINGS } from "./corporateTaxData";

const CorporateTax = () => {
  const palette = useChartPalette();

  return (
    <>
      <Breadcrumb title="Corporate Tax" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Corporate Tax</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              Multi-entity tax position, filings &amp; compliance calendar — FY 2026
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={all_routes.taxFilingCenter} className="btn btn-outline !text-[12.5px]">
              <i className="icon-file-search text-[13px]" />
              Filing Center
            </Link>
          </div>
        </div>

        {/* ============ KPI Strip ============ */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
          <article className="surface-card is-interactive p-4">
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Effective Tax Rate</p>
            <h2 className="font-display font-extrabold text-[19px] leading-none mt-1.5">24.6%</h2>
            <p className="text-[10.5px] mt-1 text-success-600 flex items-center gap-1">
              <i className="icon-arrow-down-right text-[10px]" />
              -1.2pt vs prior year
            </p>
          </article>
          <article className="surface-card is-interactive p-4">
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Total Tax Provision</p>
            <h3 className="font-display font-extrabold text-[19px] leading-none mt-1.5">$1,842,600</h3>
            <p className="text-[10.5px] mt-1 text-tertiary">Across 6 entities</p>
          </article>
          <article className="surface-card is-interactive p-4">
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Estimated Payments YTD</p>
            <h3 className="font-display font-extrabold text-[19px] leading-none mt-1.5">$1,204,000</h3>
            <p className="text-[10.5px] mt-1 text-tertiary">65% of annual liability</p>
          </article>
          <article className="surface-card is-interactive p-4">
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Upcoming Filings</p>
            <h3 className="font-display font-extrabold text-[19px] leading-none mt-1.5 text-warning-600">5</h3>
            <p className="text-[10.5px] mt-1 text-tertiary">Next due in 9 days</p>
          </article>
          <article className="surface-card is-interactive p-4">
            <p className="text-[10.5px] uppercase tracking-wide font-semibold text-tertiary">Open Notices</p>
            <h3 className="font-display font-extrabold text-[19px] leading-none mt-1.5 text-danger-600">2</h3>
            <p className="text-[10.5px] mt-1 text-tertiary">1 requires response by Aug 5</p>
          </article>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Tax Provision Trend + Jurisdiction Mix ============ */}
          <div className="surface-card p-4 xl:col-span-8">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[13.5px]">Tax Provision by Quarter</h2>
              <div className="flex items-center gap-3 text-[11px] text-tertiary">
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-primary-600" />
                  Current Tax
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-accent-500" />
                  Deferred Tax
                </span>
              </div>
            </div>
            <div className="mt-2">
              <Chart type="bar" height={280} options={taxProvisionOptions(palette)} series={taxProvisionSeries} />
            </div>
          </div>

          <div className="surface-card p-4 xl:col-span-4">
            <h2 className="font-display font-bold text-[13.5px] mb-1">Liability by Jurisdiction</h2>
            <Chart type="donut" height={240} options={taxJurisdictionOptions(palette)} series={taxJurisdictionSeries} />
          </div>

          {/* ============ Compliance Calendar ============ */}
          <div className="surface-card !p-0 overflow-hidden xl:col-span-7">
            <div className="flex items-center justify-between p-3.5 border-b border-color-subtle">
              <h2 className="font-display font-bold text-[13.5px]">Compliance Calendar</h2>
              <span className="badge-soft badge-warning">5 upcoming</span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {COMPLIANCE_CALENDAR.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3.5">
                  <div className={`grid place-items-center size-11 rounded-xl shrink-0 ${item.iconBoxClass}`}>
                    <p className="text-[9.5px] font-semibold leading-none uppercase">{item.month}</p>
                    <p className="text-[13px] font-bold leading-none mt-0.5">{item.day}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold">{item.title}</p>
                    <p className="text-[11px] text-tertiary mt-0.5">{item.subtitle}</p>
                  </div>
                  <span className={item.badgeClass}>{item.badgeText}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ============ Entity Tax Position ============ */}
          <div className="surface-card !p-0 overflow-hidden xl:col-span-5">
            <div className="flex items-center justify-between p-3.5 border-b border-color-subtle">
              <h2 className="font-display font-bold text-[13.5px]">Entity Tax Position</h2>
              <span className="badge-soft badge-neutral">6 entities</span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {ENTITY_TAX_POSITIONS.map((entity) => (
                <div key={entity.id} className="p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[12.5px] font-semibold">{entity.name}</p>
                    <p className="text-[12.5px] font-bold">{entity.value}</p>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden mt-2 bg-sunken">
                    <div className={`h-full rounded-full ${entity.barColorClass} ${entity.widthClass}`} />
                  </div>
                  <p className="text-[10.5px] mt-1 text-tertiary">{entity.detail}</p>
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
                  <p className="text-[13px] font-semibold">R&amp;D tax credit eligibility identified — US Holdings Inc.</p>
                  <span className="badge-soft badge-success">Est. $18,400 credit</span>
                </div>
                <p className="text-[12.5px] mt-1 text-secondary">
                  Engineering payroll costs for Q1–Q2 2026 may qualify for the federal R&amp;D tax credit under Section 41.
                </p>
              </div>
            </div>
          </div>

          {/* ============ Recent Filings ============ */}
          <div className="surface-card !p-0 overflow-hidden xl:col-span-12">
            <div className="flex items-center justify-between p-3.5 border-b border-color-subtle">
              <h2 className="font-display font-bold text-[13.5px]">Recent Filings</h2>
              <Link to={all_routes.taxFilingCenter} className="text-[12px] font-semibold text-primary-600">
                View all →
              </Link>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[900px]">
                <thead>
                  <tr>
                    <th scope="col">Filing</th>
                    <th scope="col">Entity</th>
                    <th scope="col">Jurisdiction</th>
                    <th scope="col">دوره</th>
                    <th className="text-right" scope="col">
                      Liability
                    </th>
                    <th scope="col">وضعیت</th>
                    <th scope="col">Filed</th>
                  </tr>
                </thead>
                <tbody>
                  {RECENT_FILINGS.map((row) => (
                    <tr key={row.id}>
                      <td className="font-semibold">{row.filing}</td>
                      <td className="text-tertiary">{row.entity}</td>
                      <td className="text-tertiary">{row.jurisdiction}</td>
                      <td className="text-tertiary">{row.period}</td>
                      <td className="text-right font-semibold">{row.liability}</td>
                      <td>
                        <span className={row.statusClass}>{row.statusText}</span>
                      </td>
                      <td className="text-tertiary">{row.filed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default CorporateTax;
