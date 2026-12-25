import { useState } from "react";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const CurrencyAdd = () => {
  const [code, setCode] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!code.trim()) errors.push("Currency selection is required.");
    setResult(
      errors.length
        ? { published: false, errors }
        : { published: true, name: code.trim() },
    );
  };

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.storeCurrencies}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Add Currency
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Enable a new currency for checkout and pricing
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
              <h2 className="font-display font-bold text-[14px] mb-4">
                Currency Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="currencyCode"
                  >
                    {"Currency "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>{" "}
                  <Select
                    inputId="currencyCode"
                    options={[
                      {
                        value: "JPY — Japanese Yen",
                        label: "JPY — Japanese Yen",
                      },
                      {
                        value: "AUD — Australian Dollar",
                        label: "AUD — Australian Dollar",
                      },
                      {
                        value: "CAD — Canadian Dollar",
                        label: "CAD — Canadian Dollar",
                      },
                      {
                        value: "INR — Indian Rupee",
                        label: "INR — Indian Rupee",
                      },
                      { value: "AED — UAE Dirham", label: "AED — UAE Dirham" },
                      {
                        value: "CHF — Swiss Franc",
                        label: "CHF — Swiss Franc",
                      },
                    ]}
                    placeholder="Select currency…"
                    value={code || null}
                    onChange={(value) => setCode(value ?? "")}
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="currencyAdd_2"
                  >
                    Symbol Position
                  </label>{" "}
                  <Select
                    inputId="currencyAdd_2"
                    options={[
                      {
                        value: "Before amount ($100)",
                        label: "Before amount ($100)",
                      },
                      {
                        value: "After amount (100$)",
                        label: "After amount (100$)",
                      },
                    ]}
                    defaultValue={"Before amount ($100)"}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Exchange Rate (vs base)
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="e.g. 1.09"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="currencyAdd_3"
                  >
                    Rate Source
                  </label>{" "}
                  <Select
                    inputId="currencyAdd_3"
                    options={[
                      {
                        value: "Auto-update (live market rate)",
                        label: "Auto-update (live market rate)",
                      },
                      {
                        value: "Manual (fixed rate)",
                        label: "Manual (fixed rate)",
                      },
                    ]}
                    defaultValue={"Auto-update (live market rate)"}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Rounding & Formatting
              </h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Round to nearest whole number</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                  />
                </label>{" "}
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Use psychological pricing (e.g. .99)</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    defaultChecked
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
                    name="currencyStatus"
                    className="u-accent-color-color-primary-600"
                    defaultChecked
                  />{" "}
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="currencyStatus"
                    className="u-accent-color-color-primary-600"
                  />{" "}
                  <span className="text-[12.5px] font-medium">پیش‌نویس</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Auto-updating rates reduce manual pricing errors by up to 40%.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.storeCurrencies}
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
              Add Currency
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this currency anytime."
        goLabel="Go to Currencies"
        goTo={all_routes.storeCurrencies}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setCode("");
        }}
        successTitle="Currency added"
        successMessage={(n) => `"${n}" is now available at checkout.`}
        failTitle="Can't add yet"
        failMessage="Please fix the following before adding this currency:"
        viewLabel="View Currencies"
        viewTo={all_routes.storeCurrencies}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default CurrencyAdd;
