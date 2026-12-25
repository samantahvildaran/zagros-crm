import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import { all_routes } from "../../../routes/all_routes";

const ADMIN_ALERTS = [
  { label: "New order placed", defaultOn: true },
  { label: "Low stock warning", defaultOn: true },
  { label: "Payment failed", defaultOn: true },
  { label: "New customer review submitted", defaultOn: false },
];

const CUSTOMER_ALERTS = [
  { label: "Order status updates", defaultOn: true },
  { label: "Back-in-stock alerts", defaultOn: true },
  { label: "Price drop alerts on wishlist items", defaultOn: false },
];

const DELIVERY_CHANNELS = [
  {
    label: "Email",
    icon: "icon-mail",
    iconClass: "u-color-color-primary-600",
    badge: "badge-success",
    state: "On",
  },
  {
    label: "SMS",
    icon: "icon-message-square",
    iconClass: "u-color-color-primary-600",
    badge: "badge-success",
    state: "On",
  },
  {
    label: "Push",
    icon: "icon-bell",
    iconClass: "u-color-text-tertiary",
    badge: "badge-neutral",
    state: "Off",
  },
];

const ToggleRow = ({
  label,
  defaultOn,
}: {
  label: string;
  defaultOn: boolean;
}) => (
  <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
    <span className="text-[12.5px] font-medium">{label}</span>
    <label className="toggle-switch">
      <input type="checkbox" defaultChecked={defaultOn} />
      <span className="toggle-track" />
      <span className="toggle-thumb" />
    </label>
  </div>
);

const NotificationSettings = () => {
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  return (
    <>
      <Breadcrumb title="Notification Settings" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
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
              Notification Settings
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Admin &amp; customer alerts
            </p>
          </div>
        </div>

        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Admin Alerts
          </h2>
          <div className="space-y-3">
            {ADMIN_ALERTS.map((row) => (
              <ToggleRow key={row.label} {...row} />
            ))}
          </div>
        </div>

        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Customer Alerts
          </h2>
          <div className="space-y-3">
            {CUSTOMER_ALERTS.map((row) => (
              <ToggleRow key={row.label} {...row} />
            ))}
          </div>
        </div>

        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Delivery Channels
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {DELIVERY_CHANNELS.map((channel) => (
              <div
                key={channel.label}
                className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken"
              >
                <span className="flex items-center gap-2 text-[12.5px] font-medium">
                  <i className={`${channel.icon} text-[13px] ${channel.iconClass}`} />
                  {channel.label}
                </span>
                <span className={`badge-soft ${channel.badge}`}>
                  {channel.state}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <Link
            to={all_routes.storefront}
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px]"
            onClick={() =>
              setNotice({
                title: "Settings saved",
                message: "Your notification preferences have been updated.",
              })
            }
          >
            <i className="icon-check text-[13px]" />
            ذخیره تنظیمات
          </button>
        </div>
      </main>

      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default NotificationSettings;
