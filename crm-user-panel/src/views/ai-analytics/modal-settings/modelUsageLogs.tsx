import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
const ModelUsageLogs = () => {
  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <Link
        to={all_routes.modelSettingsList}
        className="header-icon-btn"
        aria-label="بازگشت"
      >
        <i className="icon-arrow-left text-[15px]" />
      </Link>
      <div>
        <h1 className="font-display font-bold text-[19px]">گزارش مصرف</h1>
        <p className="text-[12px] mt-0.5 u-color-text-tertiary">
          Per-request logs across all connected models
        </p>
      </div>
    </div>
    <button type="button" className="btn btn-outline !text-[12.5px]">
      <i className="icon-download text-[13px]" />
      Export Logs
    </button>
  </div>
  <div className="surface-card !p-0 overflow-hidden">
    <div className="overflow-x-auto scroll-thin">
      <table className="data-table w-full min-w-[900px]">
        <thead>
          <tr>
            <th scope="col">Timestamp</th>
            <th scope="col">Model</th>
            <th scope="col">Feature</th>
            <th scope="col">Tokens</th>
            <th scope="col">تأخیر</th>
            <th scope="col">وضعیت</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="u-color-text-tertiary">Jul 21, 2026, 3:42 PM</td>
            <td className="font-semibold">Claude Sonnet 5</td>
            <td className="u-color-text-tertiary">دستیار چت‌بات</td>
            <td className="u-color-text-tertiary">1,240</td>
            <td className="u-color-text-tertiary">720ms</td>
            <td>
              <span className="badge-soft badge-success">200 OK</span>
            </td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 21, 2026, 3:41 PM</td>
            <td className="font-semibold">Prediction Engine v3</td>
            <td className="u-color-text-tertiary">Churn Forecast</td>
            <td className="u-color-text-tertiary">840</td>
            <td className="u-color-text-tertiary">1.2s</td>
            <td>
              <span className="badge-soft badge-success">200 OK</span>
            </td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 21, 2026, 3:39 PM</td>
            <td className="font-semibold">Claude Sonnet 5</td>
            <td className="u-color-text-tertiary">بینش‌های هوش مصنوعی</td>
            <td className="u-color-text-tertiary">2,180</td>
            <td className="u-color-text-tertiary">980ms</td>
            <td>
              <span className="badge-soft badge-success">200 OK</span>
            </td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 21, 2026, 3:35 PM</td>
            <td className="font-semibold">Claude Haiku 4.5</td>
            <td className="u-color-text-tertiary">دستیار چت‌بات</td>
            <td className="u-color-text-tertiary">340</td>
            <td className="u-color-text-tertiary">280ms</td>
            <td>
              <span className="badge-soft badge-danger">429 Rate Limited</span>
            </td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 21, 2026, 3:31 PM</td>
            <td className="font-semibold">Claude Opus 4.8</td>
            <td className="u-color-text-tertiary">بررسی قرارداد</td>
            <td className="u-color-text-tertiary">4,920</td>
            <td className="u-color-text-tertiary">2.4s</td>
            <td>
              <span className="badge-soft badge-success">200 OK</span>
            </td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 21, 2026, 3:28 PM</td>
            <td className="font-semibold">Prediction Engine v3</td>
            <td className="u-color-text-tertiary">Demand Forecast</td>
            <td className="u-color-text-tertiary">1,080</td>
            <td className="u-color-text-tertiary">1.1s</td>
            <td>
              <span className="badge-soft badge-success">200 OK</span>
            </td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 21, 2026, 3:24 PM</td>
            <td className="font-semibold">Claude Sonnet 5</td>
            <td className="u-color-text-tertiary">Email Draft Assistant</td>
            <td className="u-color-text-tertiary">960</td>
            <td className="u-color-text-tertiary">640ms</td>
            <td>
              <span className="badge-soft badge-success">200 OK</span>
            </td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 21, 2026, 3:19 PM</td>
            <td className="font-semibold">Claude Haiku 4.5</td>
            <td className="u-color-text-tertiary">دستیار چت‌بات</td>
            <td className="u-color-text-tertiary">410</td>
            <td className="u-color-text-tertiary">310ms</td>
            <td>
              <span className="badge-soft badge-success">200 OK</span>
            </td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 21, 2026, 3:14 PM</td>
            <td className="font-semibold">Claude Sonnet 5</td>
            <td className="u-color-text-tertiary">بینش‌های هوش مصنوعی</td>
            <td className="u-color-text-tertiary">1,760</td>
            <td className="u-color-text-tertiary">890ms</td>
            <td>
              <span className="badge-soft badge-warning">خطای ۵۰۰ - خطای سرور</span>
            </td>
          </tr>
          <tr>
            <td className="u-color-text-tertiary">Jul 21, 2026, 3:08 PM</td>
            <td className="font-semibold">Prediction Engine v3</td>
            <td className="u-color-text-tertiary">Churn Forecast</td>
            <td className="u-color-text-tertiary">790</td>
            <td className="u-color-text-tertiary">1.0s</td>
            <td>
              <span className="badge-soft badge-success">200 OK</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>
</>
  )
}

export default ModelUsageLogs