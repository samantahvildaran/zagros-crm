import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ShippingZones = () => {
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
                Shipping Zones
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                12 zones · 3 carriers connected
              </p>
            </div>
          </div>
          <Link
            to={all_routes.shippingZoneAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Zone
          </Link>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Zones & Rates
          </h2>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                {"Continental US "}
                <span className="text-[11px] font-normal u-color-text-tertiary">
                  · 48 states
                </span>
              </span>{" "}
              <span className="text-[12px]">$4.99 · Free over $50</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">Alaska & Hawaii</span>{" "}
              <span className="text-[12px]">$12.99</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">Canada</span>{" "}
              <span className="text-[12px]">$14.99 · Free over $100</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">European Union</span>{" "}
              <span className="text-[12px]">€19.99</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">Rest of World</span>{" "}
              <span className="text-[12px]">$29.99</span>
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Connected Carriers
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                <i className="icon-truck text-[14px] u-color-color-primary-600" />
                UPS
              </span>{" "}
              <span className="badge-soft badge-success">متصل</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                <i className="icon-truck text-[14px] u-color-color-primary-600" />
                FedEx
              </span>{" "}
              <span className="badge-soft badge-success">متصل</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                <i className="icon-truck text-[14px] u-color-color-primary-600" />
                USPS
              </span>{" "}
              <span className="badge-soft badge-success">متصل</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                <i className="icon-truck text-[14px] u-color-text-tertiary" />
                DHL Express
              </span>{" "}
              <button
                type="button"
                className="btn btn-outline !text-[11px] !py-1"
              >
                Connect
              </button>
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

export default ShippingZones;
