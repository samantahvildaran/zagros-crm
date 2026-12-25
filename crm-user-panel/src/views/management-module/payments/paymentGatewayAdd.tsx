import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";
import {
  DraftSavedModal,
  PublishSuccessModal,
  ValidationErrorModal,
} from "./paymentGatewayAddModal";

const PaymentGatewayAdd = () => {
  const [provider, setProvider] = useState("Select provider…");
  const [publicKey, setPublicKey] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [connected, setConnected] = useState<string | null>(null);
  const [invalidOpen, setInvalidOpen] = useState(false);

  const connect = () => {
    if (
      provider === "Select provider…" ||
      !publicKey.trim() ||
      !secretKey.trim()
    ) {
      setInvalidOpen(true);
      return;
    }
    setConnected(provider);
  };

  return (
    <>
  <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-3">
        <Link
          to={all_routes.paymentGateways}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">
            Add Payment Gateway
          </h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Connect a new payment provider to accept payments
          </p>
        </div>
      </div>
      <span className="badge-soft badge-neutral">
        <i className="icon-file-edit text-[10px]" />
        ذخیره‌نشده
      </span>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">
      <div className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">ارائه‌دهنده</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="payments_paymentGatewayAdd_1">
                Gateway <span className="u-color-color-danger-600">*</span>
              </label>
              <Select
                inputId="payments_paymentGatewayAdd_1"
                options={[
                  { value: "Select provider…", label: "Select provider…" },
                  { value: "Stripe", label: "Stripe" },
                  { value: "PayPal", label: "PayPal" },
                  { value: "Square", label: "Square" },
                  { value: "Razorpay", label: "Razorpay" },
                  { value: "Authorize.net", label: "Authorize.net" },
                ]}
                value={provider}
                onChange={(value) => setProvider(value ?? "Select provider…")}
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Display Name
              </label>
              <input
                type="text"
                placeholder="e.g. Stripe (Backup)"
                className="w-full field-control"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="payments_paymentGatewayAdd_2">
                Mode
              </label>
              <Select
                inputId="payments_paymentGatewayAdd_2"
                options={[
                  { value: "Live", label: "Live" },
                  { value: "Test / Sandbox", label: "Test / Sandbox" },
                ]}
                defaultValue="Live"
              />
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            API Credentials
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Public / Publishable Key{" "}
                <span className="u-color-color-danger-600">*</span>
              </label>
              <input
                type="text"
                placeholder="pk_live_XXXXXXXXXXXXXXXX"
                value={publicKey}
                onChange={(event) => setPublicKey(event.target.value)}
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none font-mono u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Secret Key <span className="u-color-color-danger-600">*</span>
              </label>
              <input
                type="password"
                placeholder="sk_live_XXXXXXXXXXXXXXXX"
                value={secretKey}
                onChange={(event) => setSecretKey(event.target.value)}
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none font-mono u-background-surface-sunken_border-1px-solid-border-subtle"
                autoComplete="new-password"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Webhook URL
              </label>
              <input
                type="text"
                defaultValue="https://yourstore.com/api/webhooks/payments"
                readOnly
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none font-mono u-background-surface-sunken_border-1px-solid-border-subtle_col"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Right rail */}
      <div className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
          <div className="space-y-2">
            <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="pgStatus"
                defaultChecked
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">فعال</span>
            </label>
            <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="pgStatus"
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">Disabled</span>
            </label>
          </div>
          <label className="flex items-center gap-2.5 mt-4 cursor-pointer">
            <input
              type="checkbox"
              className="size-4 rounded u-accent-color-color-primary-600"
            />
            <span className="text-[12.5px] font-medium">
              Set as primary gateway
            </span>
          </label>
        </div>
        <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
          <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
            <i className="icon-sparkle text-[13px]" />
            AI Suggestion
          </p>
          <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
            Adding a backup gateway can reduce failed-payment checkout
            abandonment by up to 6%.
          </p>
        </div>
      </div>
    </div>
  </main>
  <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
    <div className="mx-auto p-4 flex items-center justify-between gap-2">
      <Link
        to={all_routes.paymentGateways}
        className="btn btn-outline !text-[12.5px] order-last ms-auto"
      >
        انصراف
      </Link>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px]"
          onClick={() => setDraftOpen(true)}
        >
          <i className="icon-save text-[13px]" />
          ذخیره به‌عنوان پیش‌نویس
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px]"
          onClick={connect}
        >
          <i className="icon-check text-[13px]" />
          Connect Gateway
        </button>
      </div>
    </div>
  </div>
      <DraftSavedModal open={draftOpen} onClose={() => setDraftOpen(false)} />
      <PublishSuccessModal
        provider={connected}
        onClose={() => setConnected(null)}
      />
      <ValidationErrorModal
        open={invalidOpen}
        onClose={() => setInvalidOpen(false)}
      />
</>

  )
}

export default PaymentGatewayAdd