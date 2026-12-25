import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, {
  type PublishResult,
} from "../../../components/modal/PublishResultModal";
import { all_routes } from "../../../routes/all_routes";

const PricingRuleAdd = () => {
  const [zone, setZone] = useState("");
  const [baseFee, setBaseFee] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const save = () => {
    const errors: string[] = [];
    if (!zone.trim()) errors.push("Zone Name is required.");
    if (!baseFee.trim() || isNaN(Number(baseFee)) || Number(baseFee) < 0) {
      errors.push("A valid Base Fee is required.");
    }
    setResult(
      errors.length
        ? { published: false, errors }
        : { published: true, name: zone.trim() },
    );
  };

  const addAnother = () => {
    setResult(null);
    setZone("");
    setBaseFee("");
  };

  return (
    <>
      <Breadcrumb title="محدوده‌های ارسال" />
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.deliveryPricingRules}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Add Pricing Rule
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Define a new delivery fee structure for a zone
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Rule Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Zone Name{" "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="prZone"
                value={zone}
                onChange={(event) => setZone(event.target.value)}
                    placeholder="e.g. Zone C"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Max Distance (miles)
                  </label>
                  <input
                    type="number"
                    placeholder="12"
                    className="w-full field-control"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    توضیحات
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Notes on when this rule applies…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    defaultValue={""}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Fee Structure
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Base Fee (ریال) <span className="u-color-color-danger-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                      ریال
                    </span>
                    <AmountInput
                      id="prBaseFee"
                value={baseFee}
                onValueChange={(rawValue) => setBaseFee(rawValue)}
                      placeholder="0.0"
                      className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Per Mile Rate (ریال)
                  </label>
                  <div className="relative mt-1.5">
                    <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                      ریال
                    </span>
                    <AmountInput
                      placeholder="0.75"
                      className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Surge Multiplier
                  </label>
                  <input
                    type="text"
                    placeholder="1.5x"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Free Delivery Threshold (ریال)
                  </label>
                  <div className="relative mt-1.5">
                    <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                      ریال
                    </span>
                    <AmountInput
                      placeholder="35.0"
                      className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    />
                  </div>
                </div>
              </div>
              <label className="flex items-center justify-between p-3 rounded-lg mt-4 u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">
                  Apply peak-hour surge automatically
                </span>
                <span className="relative inline-block w-9 h-5 shrink-0">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="peer sr-only"
                  />
                  <span className="absolute inset-0 rounded-full transition-colors duration-200 ease-in-out bg-[var(--border-default)] peer-checked:!bg-[var(--color-primary-600)]" />
                  <span className="absolute top-0.5 start-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                </span>
              </label>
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
                    name="prStatus"
                    defaultChecked
                    className="u-accent-color-color-primary-600"
                  />
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="prStatus"
                    className="u-accent-color-color-primary-600"
                  />
                  <span className="text-[12.5px] font-medium">زمان‌بندی‌شده</span>
                </label>
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="prStatus"
                    className="u-accent-color-color-primary-600"
                  />
                  <span className="text-[12.5px] font-medium">غیرفعال</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Zones with a per-mile rate above $1.00 see 8% higher cart
                abandonment — consider a lower rate with a surge cap instead.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.deliveryPricingRules}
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
              onClick={save}
            >
              <i className="icon-check text-[13px]" />
              Save Rule
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this rule anytime."
        goLabel="Go to Pricing Rules"
        goTo={all_routes.deliveryPricingRules}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={addAnother}
        successTitle="Pricing rule saved"
        successMessage={(name) => `"${name}" pricing rule is now live.`}
        failTitle="Can't save yet"
        failMessage="Please fix the following before saving:"
        viewLabel="View Rules"
        viewTo={all_routes.deliveryPricingRules}
      />
    </>
  );
};

export default PricingRuleAdd;
