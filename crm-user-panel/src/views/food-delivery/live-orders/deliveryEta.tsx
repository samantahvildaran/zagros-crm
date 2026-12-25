import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const DeliveryEta = () => {
  return (
    <>
    <Breadcrumb title="زمان تقریبی" />
    <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
      <div className="flex items-center gap-3 mb-4">
        <Link
          to={all_routes.deliveryStatus}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">
            Estimated Arrival
          </h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Order #8821
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 surface-card !p-0 overflow-hidden">
          <div className="relative h-56 delivery-eta-map-bg">
            <div className="absolute inset-0 delivery-eta-map-dots" />
            <span className="absolute top-1/2 left-[28%] -translate-y-1/2 grid place-items-center size-9 rounded-full text-white shadow-lg bg-[var(--color-neutral-900)]">
              <i className="icon-store text-[15px]" />
            </span>
            <span className="absolute top-[35%] left-[62%] -translate-y-1/2 grid place-items-center size-10 rounded-full text-white shadow-lg animate-pulse bg-[var(--color-primary-600)]">
              <i className="icon-bike text-[16px]" />
            </span>
            <span className="absolute top-[70%] left-[82%] -translate-y-1/2 grid place-items-center size-9 rounded-full text-white shadow-lg bg-[var(--color-success-600)]">
              <i className="icon-map-pin text-[15px]" />
            </span>
            <svg
              className="absolute inset-0 w-full h-full [pointer-events:none]"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {/* Traveled: store -> rider */}
              <path
                d="M 28 50 Q 45 22, 62 35"
                stroke="rgba(15,23,42,0.35)"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
                strokeDasharray="5,5"
                fill="none"
              />
              {/* Remaining: rider -> customer */}
              <path
                d="M 62 35 Q 74 45, 82 70"
                stroke="rgba(15,23,42,0.18)"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
                strokeDasharray="5,5"
                fill="none"
              />
            </svg>
            <span className="absolute top-3 right-3 badge-soft badge-neutral shadow-sm">
              Live tracking
            </span>
          </div>
          <div className="p-5 text-center">
            <i className="icon-navigation text-[24px] text-[var(--color-primary-500)]" />
            <p className="font-display font-bold text-[32px] mt-2 leading-none">
              8 min
            </p>
            <p className="text-[12.5px] mt-1.5 text-[var(--text-tertiary)]">
              Carlos M. is 0.8 miles away
            </p>
            <div className="w-full h-1.5 rounded-full overflow-hidden mt-4 bg-[var(--surface-sunken)]">
              <div className="h-full rounded-full w-[78%] bg-[var(--color-primary-500)]" />
            </div>
            <div className="grid grid-cols-4 gap-2 mt-6 text-center">
              <div>
                <span className="grid place-items-center size-8 rounded-full mx-auto mb-1.5 bg-[var(--color-success-100)] text-[var(--color-success-700)]">
                  <i className="icon-check text-[12px]" />
                </span>
                <p className="text-[10px] font-semibold text-[var(--text-tertiary)]">
                  Placed
                </p>
              </div>
              <div>
                <span className="grid place-items-center size-8 rounded-full mx-auto mb-1.5 bg-[var(--color-success-100)] text-[var(--color-success-700)]">
                  <i className="icon-check text-[12px]" />
                </span>
                <p className="text-[10px] font-semibold text-[var(--text-tertiary)]">
                  Prepared
                </p>
              </div>
              <div>
                <span className="grid place-items-center size-8 rounded-full mx-auto mb-1.5 text-white bg-[var(--color-primary-600)]">
                  <i className="icon-bike text-[12px]" />
                </span>
                <p className="text-[10px] font-semibold">On the way</p>
              </div>
              <div>
                <span className="grid place-items-center size-8 rounded-full mx-auto mb-1.5 bg-[var(--surface-sunken)] text-[var(--text-tertiary)]">
                  <i className="icon-home text-[12px]" />
                </span>
                <p className="text-[10px] font-semibold text-[var(--text-tertiary)]">
                  تحویل‌شده
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="surface-card p-5">
            <div className="flex items-center gap-3">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-13.jpg"
                className="size-11 rounded-full object-cover"
                alt="Carlos Mendez profile photo"
              />
              <div>
                <p className="text-[13px] font-semibold">Carlos Mendez</p>
                <p className="text-[11px] flex items-center gap-1 text-[var(--text-tertiary)]">
                  <i className="icon-star text-[10px] text-[var(--color-warning-500)]" />
                  4.9 · Honda Activa
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button
                type="button"
                className="btn btn-outline !text-[12px] flex-1"
              >
                <i className="icon-phone text-[12px]" />
                Call
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] flex-1"
              >
                <i className="icon-message-circle text-[12px]" />
                پیام
              </button>
            </div>
          </div>
          <div className="surface-card p-5">
            <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-[var(--text-tertiary)]">
              Delivering To
            </p>
            <p className="text-[12.5px] font-semibold flex items-start gap-2">
              <i className="icon-map-pin text-[12px] mt-0.5 text-[var(--color-primary-600)]" />
              142 Market Street, Apt 4B, San Francisco, CA
            </p>
            <p className="text-[11.5px] mt-3 text-[var(--text-tertiary)]">
              Order #8821 · 3 items · $42.50
            </p>
          </div>
        </div>
      </div>
    </main>
    </>
  );
};

export default DeliveryEta;
