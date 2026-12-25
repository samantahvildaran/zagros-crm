import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const DeliveryStatus = () => {
  return (
    <>
      <Breadcrumb title="Delivery Status" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.liveMap}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Order #8821
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Renee Foster · Rider: Carlos M.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={all_routes.deliveryEta}
              className="btn btn-outline !text-[12.5px]"
            >
              <i className="icon-clock text-[13px]" />
              زمان تقریبی
            </Link>
            <Link
              to={all_routes.deliveryChat}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-message-circle text-[13px]" />
              گفتگو
            </Link>
          </div>
        </div>
        <div className="flex items-center">
          <div className="flex flex-col items-center gap-1.5">
            <span className="grid place-items-center size-8 rounded-full u-background-color-success-500_color-fff">
              <i className="icon-check text-[13px]" />
            </span>
            <span className="text-[10.5px] font-semibold">تأییدشده</span>
          </div>
          <div className="flex-1 h-0.5 mx-2 u-background-color-success-500" />
          <div className="flex flex-col items-center gap-1.5">
            <span className="grid place-items-center size-8 rounded-full u-background-color-success-500_color-fff">
              <i className="icon-check text-[13px]" />
            </span>
            <span className="text-[10.5px] font-semibold">تحویل گرفته‌شده</span>
          </div>
          <div className="flex-1 h-0.5 mx-2 u-background-color-primary-400" />
          <div className="flex flex-col items-center gap-1.5">
            <span className="grid place-items-center size-8 rounded-full font-bold text-[12px] u-background-color-primary-600_color-fff">
              <i className="icon-bike text-[13px]" />
            </span>
            <span className="text-[10.5px] font-semibold">در مسیر</span>
          </div>
          <div className="flex-1 h-0.5 mx-2 u-background-border-default" />
          <div className="flex flex-col items-center gap-1.5">
            <span className="grid place-items-center size-8 rounded-full font-bold text-[12px] u-background-surface-sunken_color-text-tertiary">
              4
            </span>
            <span className="text-[10.5px] font-semibold u-color-text-tertiary">
              تحویل‌شده
            </span>
          </div>
        </div>
        <div className="surface-card p-5">
          <p className="text-[12.5px] u-color-text-secondary">
            Carlos is 0.8 miles away and should arrive in approximately 8
            minutes.
          </p>
        </div>
      </main>
    </>
  );
};

export default DeliveryStatus;
