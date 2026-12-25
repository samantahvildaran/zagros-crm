import { useState } from "react";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const TaxRegionAdd = () => {
  const [name, setName] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!name.trim()) errors.push("Region Name is required.");
    setResult(
      errors.length
        ? { published: false, errors }
        : { published: true, name: name.trim() },
    );
  };

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.taxSettings}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Add Tax Region
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Configure tax collection rules for a country, state or region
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
                Region Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    {"Region Name "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. California, USA"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="taxRegionAdd_1"
                  >
                    کشور
                  </label>{" "}
                  <Select
                    inputId="taxRegionAdd_1"
                    options={[
                      { value: "United States", label: "United States" },
                      { value: "Canada", label: "Canada" },
                      { value: "United Kingdom", label: "United Kingdom" },
                      { value: "Germany", label: "Germany" },
                      { value: "Australia", label: "Australia" },
                      { value: "India", label: "India" },
                    ]}
                    defaultValue={"United States"}
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="taxRegionAdd_2"
                  >
                    Tax Type
                  </label>{" "}
                  <Select
                    inputId="taxRegionAdd_2"
                    options={[
                      { value: "Sales Tax", label: "Sales Tax" },
                      { value: "VAT", label: "VAT" },
                      { value: "GST", label: "GST" },
                      { value: "Custom", label: "Custom" },
                    ]}
                    defaultValue={"Sales Tax"}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Tax Rate (%)
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="e.g. 7.25"
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Rules</h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Apply tax to shipping charges</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                  />
                </label>{" "}
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Include tax in displayed prices</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                  />
                </label>{" "}
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Enable tax-exempt customer groups</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    defaultChecked
                  />
                </label>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Registration ID
              </h2>
              <input
                type="text"
                placeholder="Tax registration / VAT number for this region"
                className="w-full field-control"
              />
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
                    name="taxRegionStatus"
                    className="u-accent-color-color-primary-600"
                    defaultChecked
                  />{" "}
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="taxRegionStatus"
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
                Double-check nexus thresholds before activating a new region to
                avoid under-collection.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.taxSettings}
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
              Add Region
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this region anytime."
        goLabel="Go to Tax Settings"
        goTo={all_routes.taxSettings}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setName("");
        }}
        successTitle="Tax region added"
        successMessage={(n) => `"${n}" is now configured for tax collection.`}
        failTitle="Can't add yet"
        failMessage="Please fix the following before adding this tax region:"
        viewLabel="View Tax Settings"
        viewTo={all_routes.taxSettings}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default TaxRegionAdd;
