import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const StorefrontLandingPages = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.storefront}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Landing Pages
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Custom campaign & promo pages
              </p>
            </div>
          </div>
          <Link
            to={all_routes.landingPageAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            New Landing Page
          </Link>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-[12.5px]">
              <thead>
                <tr className="text-left u-background-surface-sunken">
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    Page
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    URL
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    وضعیت
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    Visits
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  />
                </tr>
              </thead>
              <tbody>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">Black Friday 2026</td>
                  <td className="px-4 py-3 u-color-text-tertiary">
                    /lp/black-friday
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-warning">زمان‌بندی‌شده</span>
                  </td>
                  <td className="px-4 py-3">—</td>
                  <td className="px-4 py-3 text-right">
                    <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">Summer Sale</td>
                  <td className="px-4 py-3 u-color-text-tertiary">
                    /lp/summer-sale
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">زنده</span>
                  </td>
                  <td className="px-4 py-3">12,480</td>
                  <td className="px-4 py-3 text-right">
                    <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">
                    New Customer Welcome
                  </td>
                  <td className="px-4 py-3 u-color-text-tertiary">
                    /lp/welcome
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">زنده</span>
                  </td>
                  <td className="px-4 py-3">4,092</td>
                  <td className="px-4 py-3 text-right">
                    <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">
                    Spring Preview (draft)
                  </td>
                  <td className="px-4 py-3 u-color-text-tertiary">
                    /lp/spring-preview
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-neutral">پیش‌نویس</span>
                  </td>
                  <td className="px-4 py-3">—</td>
                  <td className="px-4 py-3 text-right">
                    <i className="icon-pencil text-[13px] u-color-text-tertiary" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Page Templates
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-3.5 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
              <i className="icon-percent text-[16px] u-color-color-primary-600" />
              <p className="text-[12.5px] font-semibold mt-2">
                Sale & Discount
              </p>
            </div>
            <div className="p-3.5 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
              <i className="icon-package text-[16px] u-color-color-primary-600" />
              <p className="text-[12.5px] font-semibold mt-2">Product Launch</p>
            </div>
            <div className="p-3.5 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
              <i className="icon-gift text-[16px] u-color-color-primary-600" />
              <p className="text-[12.5px] font-semibold mt-2">
                Holiday Campaign
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default StorefrontLandingPages;
