import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const PartnerRestaurantOrders = () => {
  return (
    <>
      <Breadcrumb title="سفارش‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.partnerRestaurantProfile}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">سفارش‌ها</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              The Wolseley · Delivery platform orders today
            </p>
          </div>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Orders Today
            </p>
            <p className="text-[19px] font-bold mt-0.5">5</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              درآمد امروز
            </p>
            <p className="text-[19px] font-bold mt-0.5">$186.50</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              In Preparation
            </p>
            <p className="text-[19px] font-bold mt-0.5 text-[var(--color-warning-600)]">
              2
            </p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Avg Order Value
            </p>
            <p className="text-[19px] font-bold mt-0.5">$37.30</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="px-3 py-1.5 rounded-full text-[11px] font-semibold text-white bg-[var(--color-primary-600)]"
          >
            همه
          </button>
          <button
            type="button"
            className="px-3 py-1.5 rounded-full text-[11px] font-medium bg-sunken-bordered"
          >
            در حال آماده‌سازی
          </button>
          <button
            type="button"
            className="px-3 py-1.5 rounded-full text-[11px] font-medium bg-sunken-bordered"
          >
            Out for Delivery
          </button>
          <button
            type="button"
            className="px-3 py-1.5 rounded-full text-[11px] font-medium bg-sunken-bordered"
          >
            تحویل‌شده
          </button>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[620px]">
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">مشتری</th>
                  <th scope="col">موارد</th>
                  <th scope="col">مجموع</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">#8821</td>
                  <td className="text-tertiary">Renee Foster</td>
                  <td className="text-tertiary">3 items</td>
                  <td className="font-semibold">$42.00</td>
                  <td>
                    <span className="badge-soft badge-warning">در حال آماده‌سازی</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#8820</td>
                  <td className="text-tertiary">Priya Nair</td>
                  <td className="text-tertiary">2 items</td>
                  <td className="font-semibold">$29.50</td>
                  <td>
                    <span className="badge-soft badge-info">
                      Out for Delivery
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#8819</td>
                  <td className="text-tertiary">Marcus Lee</td>
                  <td className="text-tertiary">1 item</td>
                  <td className="font-semibold">$28.00</td>
                  <td>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#8817</td>
                  <td className="text-tertiary">Hannah Osei</td>
                  <td className="text-tertiary">4 items</td>
                  <td className="font-semibold">$54.00</td>
                  <td>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold">#8814</td>
                  <td className="text-tertiary">Diego Alvarez</td>
                  <td className="text-tertiary">2 items</td>
                  <td className="font-semibold">$33.00</td>
                  <td>
                    <span className="badge-soft badge-warning">در حال آماده‌سازی</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
};

export default PartnerRestaurantOrders;
