import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const StoreCurrencies = () => {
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
              <h1 className="font-display font-bold text-[19px]">Currencies</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                USD default · 6 currencies enabled
              </p>
            </div>
          </div>
          <Link
            to={all_routes.currencyAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Currency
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
                    ارز
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    Symbol
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    Exchange Rate
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    Rounding
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    وضعیت
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">US Dollar (USD)</td>
                  <td className="px-4 py-3">$</td>
                  <td className="px-4 py-3 u-color-text-tertiary">1.00</td>
                  <td className="px-4 py-3 u-color-text-tertiary">0.00</td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-info">پیش‌فرض</span>
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">Euro (EUR)</td>
                  <td className="px-4 py-3">€</td>
                  <td className="px-4 py-3 u-color-text-tertiary">0.92</td>
                  <td className="px-4 py-3 u-color-text-tertiary">0.05</td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">British Pound (GBP)</td>
                  <td className="px-4 py-3">£</td>
                  <td className="px-4 py-3 u-color-text-tertiary">0.79</td>
                  <td className="px-4 py-3 u-color-text-tertiary">0.05</td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">Indian Rupee (INR)</td>
                  <td className="px-4 py-3">₹</td>
                  <td className="px-4 py-3 u-color-text-tertiary">83.12</td>
                  <td className="px-4 py-3 u-color-text-tertiary">1.00</td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">
                    Australian Dollar (AUD)
                  </td>
                  <td className="px-4 py-3">$</td>
                  <td className="px-4 py-3 u-color-text-tertiary">1.51</td>
                  <td className="px-4 py-3 u-color-text-tertiary">0.05</td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-neutral">غیرفعال</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Display Settings
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                Auto-detect customer currency by location
              </span>{" "}
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                Sync exchange rates daily
              </span>{" "}
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2">
          <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </button>{" "}
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-check text-[13px]" />
            ذخیره تنظیمات
          </button>
        </div>
      </main>
    </>
  );
};

export default StoreCurrencies;
