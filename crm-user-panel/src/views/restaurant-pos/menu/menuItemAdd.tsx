import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, {
  type PublishResult,
} from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const CATEGORY_OPTIONS = ["Starters", "Mains", "Desserts", "Beverages"].map(
  (value) => ({ value, label: value }),
);

const MenuItemAdd = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Starters");
  const [price, setPrice] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () =>
    setResult(
      name.trim() && category && price.trim()
        ? { published: true, name: name.trim() }
        : { published: false, errors: [] },
    );

  return (
      <>
      <Breadcrumb title="منو" />
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.menuBuilder}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Add Menu Item
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Create a new dish or beverage for your menu
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-file-edit text-[10px]" />
            ذخیره‌نشده
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Item Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Item Name{" "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="miName"
                value={name}
                onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. Margherita Pizza"
                    className="w-full field-control"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    توضیحات
                  </label>
                  <textarea
                    rows={3}
                    id="miDescription"
                    placeholder="Short description shown to diners…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    defaultValue={""}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    دسته‌بندی<span className="u-color-color-danger-600">*</span>
                  </label>
                  <Select

                    inputId="miCategory"

                    options={CATEGORY_OPTIONS}

                    value={category}

                    onChange={(value) => setCategory(value ?? "Starters")}

                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    قیمت (ریال)<span className="u-color-color-danger-600">*</span>
                  </label>
                  <AmountInput
                    id="miPrice"
                value={price}
                onValueChange={(rawValue) => setPrice(rawValue)}
                    step="0.01"
                    placeholder="18.0"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Prep Time (min)
                  </label>
                  <input
                    type="number"
                    placeholder="15"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Calories
                  </label>
                  <input
                    type="number"
                    placeholder="640"
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Allergens
              </h2>
              <div className="flex flex-wrap gap-2">
                <label className="flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer text-[12px] font-medium u-background-surface-sunken_border-1px-solid-border-subtle">
                  <input
                    type="checkbox"
                    className="u-accent-color-color-primary-600"
                  />
                  Dairy
                </label>
                <label className="flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer text-[12px] font-medium u-background-surface-sunken_border-1px-solid-border-subtle">
                  <input
                    type="checkbox"
                    className="u-accent-color-color-primary-600"
                  />
                  Gluten
                </label>
                <label className="flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer text-[12px] font-medium u-background-surface-sunken_border-1px-solid-border-subtle">
                  <input
                    type="checkbox"
                    className="u-accent-color-color-primary-600"
                  />
                  Nuts
                </label>
                <label className="flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer text-[12px] font-medium u-background-surface-sunken_border-1px-solid-border-subtle">
                  <input
                    type="checkbox"
                    className="u-accent-color-color-primary-600"
                  />
                  Shellfish
                </label>
                <label className="flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer text-[12px] font-medium u-background-surface-sunken_border-1px-solid-border-subtle">
                  <input
                    type="checkbox"
                    className="u-accent-color-color-primary-600"
                  />
                  Egg
                </label>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Photo</h2>
              <div className="rounded-lg p-6 text-center bg-[var(--surface-sunken)] border-[1px] border-dashed border-[var(--border-subtle)]">
                <i className="icon-image-plus text-[24px] u-color-text-tertiary" />
                <p className="text-[12px] mt-2 font-medium">
                  Drag and drop a photo, or{" "}
                  <span className="u-color-color-primary-600">browse</span>
                </p>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  JPG or PNG, up to 5MB
                </p>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Availability
              </h2>
              <div className="space-y-2">
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="miStatus"
                    defaultChecked
                    className="u-accent-color-color-primary-600"
                  />
                  <span className="text-[12.5px] font-medium">
                    Available now
                  </span>
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="miStatus"
                    className="u-accent-color-color-primary-600"
                  />
                  <span className="text-[12.5px] font-medium">
                    Out of stock
                  </span>
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="miStatus"
                    className="u-accent-color-color-primary-600"
                  />
                  <span className="text-[12.5px] font-medium">زمان‌بندی‌شده</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Items tagged "Vegetarian" in the Mains category sell 18% better
                with a photo attached.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.menuBuilder}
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
              onClick={publish}
            >
              <i className="icon-check text-[13px]" />
              افزودن مورد
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this item anytime."
        goLabel="Go to Menu"
        goTo={all_routes.menuBuilder}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setName("");
          setPrice("");
          setCategory("Starters");
        }}
        successTitle="Item added"
        successMessage={(item) => `"${item}" has been added to ${category}.`}
        failTitle="Missing required fields"
        failMessage="Please fill in item name, category, and price before adding this item."
        viewLabel="View Menu"
        viewTo={all_routes.menuBuilder}
      />
    </>
  );
};

export default MenuItemAdd;
