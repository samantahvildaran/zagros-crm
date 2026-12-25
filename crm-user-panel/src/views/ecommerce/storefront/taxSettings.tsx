import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const TaxSettings = () => {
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
                Tax Settings
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Regional tax rules & exemptions
              </p>
            </div>
          </div>
          <Link
            to={all_routes.taxRegionAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Tax Region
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
                    منطقه
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    Tax Name
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    نرخ
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    Applies To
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
                  <td className="px-4 py-3 font-medium">California, US</td>
                  <td className="px-4 py-3 u-color-text-tertiary">
                    CA State Sales Tax
                  </td>
                  <td className="px-4 py-3">7.25%</td>
                  <td className="px-4 py-3 u-color-text-tertiary">
                    All products
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">New York, US</td>
                  <td className="px-4 py-3 u-color-text-tertiary">
                    NY State Sales Tax
                  </td>
                  <td className="px-4 py-3">8.875%</td>
                  <td className="px-4 py-3 u-color-text-tertiary">
                    All products
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">European Union</td>
                  <td className="px-4 py-3 u-color-text-tertiary">VAT</td>
                  <td className="px-4 py-3">20%</td>
                  <td className="px-4 py-3 u-color-text-tertiary">
                    All products
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">فعال</span>
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">United Kingdom</td>
                  <td className="px-4 py-3 u-color-text-tertiary">UK VAT</td>
                  <td className="px-4 py-3">20%</td>
                  <td className="px-4 py-3 u-color-text-tertiary">
                    All products
                  </td>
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
            Tax Calculation
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                Prices include tax
              </span>{" "}
              <label className="toggle-switch">
                <input type="checkbox" />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                Charge tax on shipping
              </span>{" "}
              <label className="toggle-switch">
                <input type="checkbox" defaultChecked />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                Exempt wholesale & B2B customers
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

export default TaxSettings;
