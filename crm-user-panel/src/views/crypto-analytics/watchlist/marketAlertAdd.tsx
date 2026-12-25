import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const MarketAlertAdd = () => {
  const [symbol, setSymbol] = useState("");
  const [target, setTarget] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!symbol.trim()) errors.push("Asset / Symbol is required.");
    if (!target.trim() || isNaN(Number(target)) || Number(target) <= 0)
      errors.push("A valid Target Value is required.");
    setResult(
      errors.length
        ? { published: false, errors }
        : { published: true, name: symbol.trim() },
    );
  };

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.marketAlerts}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                New Price Alert
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Get notified when an asset hits your target price
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Alert Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    {"Asset / Symbol "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={symbol}
                    onChange={(event) => setSymbol(event.target.value)}
                    placeholder="e.g. AAPL, BTC-USD"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="alertCondition"
                  >
                    Condition
                  </label>{" "}
                  <Select
                    inputId="alertCondition"
                    options={[
                      {
                        value: "Price rises above",
                        label: "Price rises above",
                      },
                      {
                        value: "Price falls below",
                        label: "Price falls below",
                      },
                      { value: "% change exceeds", label: "% change exceeds" },
                    ]}
                    defaultValue={"Price rises above"}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    {"Target Value "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                      ریال
                    </span>{" "}
                    <AmountInput
                      value={target}
                      onValueChange={(rawValue) => setTarget(rawValue)}
                      placeholder="0.00"
                      className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="marketAlertAdd_2"
                  >
                    Frequency
                  </label>{" "}
                  <Select
                    inputId="marketAlertAdd_2"
                    options={[
                      { value: "Notify once", label: "Notify once" },
                      {
                        value: "Notify every time",
                        label: "Notify every time",
                      },
                      { value: "Once per day", label: "Once per day" },
                    ]}
                    defaultValue={"Notify once"}
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="marketAlertAdd_3"
                  >
                    Expires
                  </label>{" "}
                  <Select
                    inputId="marketAlertAdd_3"
                    options={[
                      { value: "Never", label: "Never" },
                      { value: "In 24 hours", label: "In 24 hours" },
                      { value: "In 7 days", label: "In 7 days" },
                      { value: "In 30 days", label: "In 30 days" },
                    ]}
                    defaultValue={"Never"}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Notification Channels
              </h2>
              <div className="space-y-2.5">
                <label className="flex items-center justify-between text-[12.5px] font-medium">
                  <span className="flex items-center gap-2">
                    <i className="icon-bell text-[13px] u-color-text-tertiary" />
                    Push Notification
                  </span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    defaultChecked
                  />
                </label>{" "}
                <label className="flex items-center justify-between text-[12.5px] font-medium">
                  <span className="flex items-center gap-2">
                    <i className="icon-mail text-[13px] u-color-text-tertiary" />
                    ایمیل
                  </span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    defaultChecked
                  />
                </label>{" "}
                <label className="flex items-center justify-between text-[12.5px] font-medium">
                  <span className="flex items-center gap-2">
                    <i className="icon-message-square text-[13px] u-color-text-tertiary" />
                    SMS
                  </span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                  />
                </label>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                وضعیت
              </h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="alertStatus"
                    className="u-accent-color-color-primary-600"
                    defaultChecked
                  />{" "}
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="alertStatus"
                    className="u-accent-color-color-primary-600"
                  />{" "}
                  <span className="text-[12.5px] font-medium">متوقف‌شده</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                پیشنهادهای هوش مصنوعی
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Set a % change alert alongside a price target to catch sudden
                volatility.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.marketAlerts}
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
            </button>{" "}
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={publish}
            >
              <i className="icon-check text-[13px]" />
              Create Alert
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this alert anytime."
        goLabel="Go to Alerts"
        goTo={all_routes.marketAlerts}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setSymbol("");
          setTarget("");
        }}
        successTitle="Alert created"
        successMessage={(n) => `You'll be notified when ${n} hits your target.`}
        failTitle="Can't create alert yet"
        failMessage="Please fix the following before creating:"
        viewLabel="View Alerts"
        viewTo={all_routes.marketAlerts}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default MarketAlertAdd;
