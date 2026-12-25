import { useState } from "react";
import MultiSelect from "../../../components/select/MultiSelect";
import { useRowList } from "../../../hooks/useRowList";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ShippingZoneAdd = () => {
  const rows = useRowList(1);
  const [name, setName] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!name.trim()) errors.push("Zone Name is required.");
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
              to={all_routes.shippingZones}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Add Shipping Zone
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Define a region and its shipping rates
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
                Zone Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    {"Zone Name "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. Western Europe"
                    className="w-full field-control"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Countries / Regions
                  </label>{" "}
                  <MultiSelect
                    options={[
                      { value: "France", label: "France" },
                      { value: "Germany", label: "Germany" },
                      { value: "Netherlands", label: "Netherlands" },
                      { value: "Belgium", label: "Belgium" },
                      { value: "Spain", label: "Spain" },
                      { value: "Italy", label: "Italy" },
                    ]}
                    placeholder="انتخاب"
                  />
                  <p className="text-[11px] mt-1 u-color-text-tertiary">
                    Hold Ctrl/Cmd to select multiple.
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Shipping Rates
                </h2>
                <button
                  type="button"
                  onClick={rows.add}
                  className="btn btn-outline !text-[11.5px] !py-1.5"
                >
                  <i className="icon-plus text-[12px]" />
                  Add Rate
                </button>
              </div>
              <div className="space-y-3">
                {rows.ids.map((id) => (
                  <div
                    key={id}
                    className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken"
                  >
                    <input
                      type="text"
                      placeholder="Rate name e.g. Standard"
                      className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle"
                    />{" "}
                    <input
                      type="text"
                      placeholder="قیمت"
                      className="w-24 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle"
                    />{" "}
                    <input
                      type="text"
                      placeholder="ETA days"
                      className="w-24 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle"
                    />
                    <button
                      type="button"
                      className="header-icon-btn !size-8 u-color-color-danger-600"
                      onClick={() => rows.remove(id)}
                      aria-label="حذف"
                    >
                      <i className="icon-circle-minus text-[14px]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Free Shipping Threshold
              </h2>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="size-4 rounded u-accent-color-color-primary-600"
                />{" "}
                <input
                  type="text"
                  placeholder="Order total e.g. $75"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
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
                    name="zoneStatus"
                    className="u-accent-color-color-primary-600"
                    defaultChecked
                  />{" "}
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="zoneStatus"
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
                Zones with a free-shipping threshold see 18% higher average
                order value.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.shippingZones}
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
              Create Zone
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this zone anytime."
        goLabel="Go to Zones"
        goTo={all_routes.shippingZones}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setName("");
        }}
        successTitle="Zone created"
        successMessage={(n) => `"${n}" is now live in your shipping zones.`}
        failTitle="Can't create yet"
        failMessage="Please fix the following before creating this zone:"
        viewLabel="View Zones"
        viewTo={all_routes.shippingZones}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default ShippingZoneAdd;
