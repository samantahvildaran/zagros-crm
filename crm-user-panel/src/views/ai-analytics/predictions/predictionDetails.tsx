import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";


const PredictionDetails = () => {
  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  {/* ============ Hero ============ */}
  <div className="surface-card p-5 lg:p-6 animate-rise-in">
    <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
      <div className="flex items-center gap-3.5">
        <Link
          to={all_routes.predictionsList}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[16px]" />
        </Link>
        <span className="grid place-items-center size-11 rounded-xl shrink-0 u-background-color-danger-50">
          <i className="icon-user-round-x text-[19px] u-color-color-danger-600" />
        </span>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-display font-bold text-[19px]">
              Customer Churn Forecast
            </h1>
            <span className="badge-soft badge-danger">
              <i className="icon-triangle-alert text-[9px]" />
              ریسک بالا
            </span>
          </div>
          <p className="text-[12px] mt-1 u-color-text-tertiary">
            Model: ChurnNet-v4 (Gradient Boosted Trees) · Updated 4 hours ago
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Link
          to={all_routes.predictionEdit}
          className="btn btn-primary !text-[12.5px]"
        >
          <i className="icon-edit text-[13px]" />
          Edit Parameters
        </Link>
      </div>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="rounded-xl p-3.5 flex items-center gap-3 u-background-surface-sunken">
        <span className="icon-chip is-danger size-9 shrink-0">
          <i className="icon-users text-[15px]" />
        </span>
        <div className="min-w-0">
          <p className="text-[10.5px] u-color-text-tertiary">
            At-Risk Accounts
          </p>
          <p className="text-[16px] font-display font-bold u-color-color-danger-600">
            142
          </p>
        </div>
      </div>
      <div className="rounded-xl p-3.5 flex items-center gap-3 u-background-surface-sunken">
        <span className="icon-chip is-warning size-9 shrink-0">
          <i className="icon-dollar-sign text-[15px]" />
        </span>
        <div className="min-w-0">
          <p className="text-[10.5px] u-color-text-tertiary">Revenue at Risk</p>
          <p className="text-[16px] font-display font-bold">$284K</p>
        </div>
      </div>
      <div className="rounded-xl p-3.5 u-background-surface-sunken">
        <div className="flex items-center justify-between">
          <p className="text-[10.5px] u-color-text-tertiary">
            Model Confidence
          </p>
          <p className="text-[13px] font-display font-bold u-color-color-primary-600">
            89%
          </p>
        </div>
        <div className="w-full h-1.5 rounded-full overflow-hidden mt-2 u-background-border-subtle">
          <div className="h-full rounded-full u-background-color-primary-600 w-[89%]" />
        </div>
      </div>
      <div className="rounded-xl p-3.5 flex items-center gap-3 u-background-surface-sunken">
        <span className="icon-chip is-info size-9 shrink-0">
          <i className="icon-database text-[15px]" />
        </span>
        <div className="min-w-0">
          <p className="text-[10.5px] u-color-text-tertiary">Accounts Scored</p>
          <p className="text-[16px] font-display font-bold">3,412</p>
        </div>
      </div>
    </div>
    <p className="text-[11px] mt-3 u-color-text-tertiary">
      Last trained Jul 18, 2026
    </p>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
    <div className="xl:col-span-8 space-y-4">
      {/* Risk Breakdown */}
      <div className="surface-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-[14px]">
            Risk Segmentation
          </h2>
          <span className="text-[11.5px] u-color-text-tertiary">
            3,412 accounts scored
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="surface-card p-3.5">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full u-background-color-danger-500" />
              <p className="text-[11.5px] font-semibold">Critical (&gt;80%)</p>
            </div>
            <p className="text-[17px] font-display font-bold mt-1.5 u-color-color-danger-600">
              142
            </p>
            <p className="text-[10.5px] u-color-text-tertiary">4.2% of base</p>
          </div>
          <div className="surface-card p-3.5">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full u-background-color-warning-500" />
              <p className="text-[11.5px] font-semibold">Elevated (50-80%)</p>
            </div>
            <p className="text-[17px] font-display font-bold mt-1.5 u-color-color-warning-600">
              486
            </p>
            <p className="text-[10.5px] u-color-text-tertiary">14.2% of base</p>
          </div>
          <div className="surface-card p-3.5">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full u-background-color-success-500" />
              <p className="text-[11.5px] font-semibold">Healthy (&lt;50%)</p>
            </div>
            <p className="text-[17px] font-display font-bold mt-1.5 u-color-color-success-600">
              2,784
            </p>
            <p className="text-[10.5px] u-color-text-tertiary">81.6% of base</p>
          </div>
        </div>
        <div className="w-full h-3 rounded-full overflow-hidden flex u-background-surface-sunken">
          <div className="h-full u-background-color-danger-500 w-[4.2%]" />
          <div className="h-full u-background-color-warning-500 w-[14.2%]" />
          <div className="h-full u-background-color-success-500 w-[81.6%]" />
        </div>
      </div>
      {/* Feature Drivers */}
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Top Feature Drivers
        </h2>
        <div className="space-y-3.5">
          <div>
            <div className="flex items-center justify-between text-[12.5px] mb-1">
              <span className="font-medium">Login frequency decline (30d)</span>
              <span className="font-bold u-color-color-danger-600">
                0.34 impact
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-danger-500 w-[34%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12.5px] mb-1">
              <span className="font-medium">
                Open/unresolved support tickets
              </span>
              <span className="font-bold u-color-color-danger-600">
                0.27 impact
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-danger-500 w-[27%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12.5px] mb-1">
              <span className="font-medium">Days to contract renewal</span>
              <span className="font-bold u-color-color-warning-600">
                0.19 impact
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-warning-500 w-[19%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12.5px] mb-1">
              <span className="font-medium">Feature adoption breadth</span>
              <span className="font-bold u-color-color-warning-600">
                0.12 impact
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-warning-500 w-[12%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12.5px] mb-1">
              <span className="font-medium">NPS survey sentiment</span>
              <span className="font-bold u-color-color-primary-600">
                0.08 impact
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-500 w-[8%]" />
            </div>
          </div>
        </div>
      </div>
      {/* Top At-Risk Accounts */}
      <div className="surface-card !p-0 overflow-hidden">
        <div className="p-5 pb-3 flex items-center justify-between">
          <h2 className="font-display font-bold text-[14px]">
            Top At-Risk Accounts
          </h2>
          <Link
            to={all_routes.companies}
            className="text-[11.5px] font-semibold u-color-color-primary-600"
          >
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[700px]">
            <thead>
              <tr>
                <th scope="col">حساب کاربری</th>
                <th scope="col">Churn Probability</th>
                <th scope="col">MRR</th>
                <th scope="col">Key Signal</th>
                <th scope="col">روند</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">Northwind Traders</td>
                <td>
                  <span className="font-bold u-color-color-danger-600">
                    94%
                  </span>
                </td>
                <td className="u-color-text-tertiary">$4,200</td>
                <td className="u-color-text-tertiary">
                  Login frequency down 80%
                </td>
                <td>
                  <span className="badge-soft badge-danger">
                    <i className="icon-trending-up text-[9px]" />
                    Worsening
                  </span>
                </td>
              </tr>
              <tr>
                <td className="font-semibold">Blue Harbor Co.</td>
                <td>
                  <span className="font-bold u-color-color-danger-600">
                    88%
                  </span>
                </td>
                <td className="u-color-text-tertiary">$2,800</td>
                <td className="u-color-text-tertiary">
                  3 unresolved support tickets
                </td>
                <td>
                  <span className="badge-soft badge-danger">
                    <i className="icon-trending-up text-[9px]" />
                    Worsening
                  </span>
                </td>
              </tr>
              <tr>
                <td className="font-semibold">Summit Retail Group</td>
                <td>
                  <span className="font-bold u-color-color-warning-600">
                    76%
                  </span>
                </td>
                <td className="u-color-text-tertiary">$6,100</td>
                <td className="u-color-text-tertiary">
                  Contract renewal in 14 days, no engagement
                </td>
                <td>
                  <span className="badge-soft badge-warning">
                    <i className="icon-minus text-[9px]" />
                    پایدار
                  </span>
                </td>
              </tr>
              <tr>
                <td className="font-semibold">Cascade Analytics</td>
                <td>
                  <span className="font-bold u-color-color-warning-600">
                    71%
                  </span>
                </td>
                <td className="u-color-text-tertiary">$1,950</td>
                <td className="u-color-text-tertiary">
                  Feature adoption below cohort avg
                </td>
                <td>
                  <span className="badge-soft badge-warning">
                    <i className="icon-minus text-[9px]" />
                    پایدار
                  </span>
                </td>
              </tr>
              <tr>
                <td className="font-semibold">Ironclad Freight</td>
                <td>
                  <span className="font-bold u-color-color-warning-600">
                    68%
                  </span>
                </td>
                <td className="u-color-text-tertiary">$3,400</td>
                <td className="u-color-text-tertiary">
                  NPS score dropped to 4
                </td>
                <td>
                  <span className="badge-soft badge-success">
                    <i className="icon-trending-down text-[9px]" />
                    Improving
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div className="xl:col-span-4 space-y-4">
      {/* AI Suggested Action */}
      <div className="ai-callout p-5">
        <div className="flex items-start gap-3">
          <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-primary-100_color-color-primary-700">
            <i className="icon-wand-sparkles text-[16px]" />
          </span>
          <div>
            <p className="text-[13px] font-semibold">Suggested Action</p>
            <p className="text-[12.5px] mt-1 u-color-text-secondary">
              Trigger a proactive check-in campaign for accounts scoring above
              85% — historically this reduces churn by 22% when initiated within
              48 hours.
            </p>
          </div>
        </div>
      </div>
      {/* Model Accuracy Trend */}
      <div className="surface-card p-4">
        <h2 className="font-display font-bold text-[13px] mb-3">
          Model Accuracy Trend
        </h2>
        <div className="space-y-2.5">
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="u-color-text-tertiary">Apr 2026</span>
              <span className="font-semibold">84.1%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-400 w-[84%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="u-color-text-tertiary">May 2026</span>
              <span className="font-semibold">86.4%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-400 w-[86%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="u-color-text-tertiary">Jun 2026</span>
              <span className="font-semibold">87.8%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-500 w-[88%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="u-color-text-tertiary">Jul 2026</span>
              <span className="font-semibold">89.0%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-success-500 w-[89%]" />
            </div>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t u-border-color-border-subtle flex items-center justify-between text-[11.5px]">
          <span className="u-color-text-tertiary">Precision / Recall</span>
          <span className="font-semibold">0.86 / 0.81</span>
        </div>
      </div>
      {/* Model Metadata */}
      <div className="surface-card p-4">
        <h2 className="font-display font-bold text-[13px] mb-3">
          Model Details
        </h2>
        <ul className="space-y-2.5 text-[12.5px]">
          <li className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Algorithm</span>
            <span className="font-semibold">Gradient Boosted Trees</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Training Set</span>
            <span className="font-semibold">18,204 records</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Features Used</span>
            <span className="font-semibold">32</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Retrain Cadence</span>
            <span className="font-semibold">Weekly</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Next Retrain</span>
            <span className="font-semibold">Jul 25, 2026</span>
          </li>
        </ul>
      </div>
      {/* Recent Activity */}
      <div className="surface-card p-4">
        <h2 className="font-display font-bold text-[13px] mb-3">
          فعالیت‌های اخیر
        </h2>
        <ul className="space-y-3">
          <li className="flex items-start gap-2 text-[12px]">
            <i className="icon-refresh-cw text-[13px] mt-0.5 u-color-color-primary-600" />
            <span>
              <span className="font-semibold">Model retrained</span>
              <br />
              <span className="u-color-text-tertiary">
                Jul 18, 2026 · accuracy +1.2%
              </span>
            </span>
          </li>
          <li className="flex items-start gap-2 text-[12px]">
            <i className="icon-mail text-[13px] mt-0.5 u-color-color-info-600" />
            <span>
              <span className="font-semibold">Check-in campaign sent</span>
              <br />
              <span className="u-color-text-tertiary">
                Jul 16, 2026 · 38 accounts
              </span>
            </span>
          </li>
          <li className="flex items-start gap-2 text-[12px]">
            <i className="icon-circle-check text-[13px] mt-0.5 u-color-color-success-600" />
            <span>
              <span className="font-semibold">
                3 accounts moved out of risk band
              </span>
              <br />
              <span className="u-color-text-tertiary">Jul 12, 2026</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</main>
</>
  )
}

export default PredictionDetails