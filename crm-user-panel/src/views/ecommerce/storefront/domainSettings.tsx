import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const DomainSettings = () => {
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
                Domain Settings
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Custom domains & DNS records
              </p>
            </div>
          </div>
          <Link
            to={all_routes.domainAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Domain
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
                    دامنه
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    نوع
                  </th>
                  <th
                    className="px-4 py-2.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    SSL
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
                  />
                </tr>
              </thead>
              <tbody>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">dreamsiot-store.com</td>
                  <td className="px-4 py-3 u-color-text-tertiary">اصلی</td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">Secured</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">متصل</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <i className="icon-settings text-[13px] u-color-text-tertiary" />
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">
                    www.dreamsiot-store.com
                  </td>
                  <td className="px-4 py-3 u-color-text-tertiary">Redirect</td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">Secured</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-success">متصل</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <i className="icon-settings text-[13px] u-color-text-tertiary" />
                  </td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="px-4 py-3 font-medium">shop.dreamsiot.io</td>
                  <td className="px-4 py-3 u-color-text-tertiary">Secondary</td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-warning">در انتظار</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge-soft badge-warning">Verifying</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <i className="icon-settings text-[13px] u-color-text-tertiary" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            DNS Records — shop.dreamsiot.io
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-[12.5px]">
              <thead>
                <tr className="text-left">
                  <th
                    className="py-1.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    نوع
                  </th>
                  <th
                    className="py-1.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    Host
                  </th>
                  <th
                    className="py-1.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    مقدار
                  </th>
                  <th
                    className="py-1.5 font-semibold text-[11.5px] uppercase tracking-wide u-color-text-tertiary"
                    scope="col"
                  >
                    TTL
                  </th>
                </tr>
              </thead>
              <tbody className="font-mono">
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="py-2">A</td>
                  <td className="py-2">@</td>
                  <td className="py-2">76.76.21.61</td>
                  <td className="py-2">3600</td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="py-2">CNAME</td>
                  <td className="py-2">shop</td>
                  <td className="py-2">cname.dreamsiot-store.com</td>
                  <td className="py-2">3600</td>
                </tr>
                <tr className="u-border-top-1px-solid-border-subtle">
                  <td className="py-2">TXT</td>
                  <td className="py-2">@</td>
                  <td className="py-2">dreamsiot-verify=8f2ad91</td>
                  <td className="py-2">3600</td>
                </tr>
              </tbody>
            </table>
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

export default DomainSettings;
