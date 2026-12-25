import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, {
  type PublishResult,
} from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const ICON_OPTIONS = ["Utensils", "Cake", "Coffee", "Salad"].map((value) => ({
  value,
  label: value,
}));

const MenuCategoryAdd = () => {
  const [name, setName] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () =>
    setResult(
      name.trim() ? { published: true, name: name.trim() } : { published: false, errors: [] },
    );

  return (
  <>
  <Breadcrumb title="منو" />
  <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-3">
        <Link
          to={all_routes.menuCategories}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">
            Add Menu Category
          </h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Create a new category to organize menu items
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
            Category Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Category Name{" "}
                <span className="u-color-color-danger-600">*</span>
              </label>
              <input
                type="text"
                id="mcName"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Desserts"
                className="w-full field-control"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                توضیحات
              </label>
              <textarea
                rows={2}
                placeholder="Optional short description…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                defaultValue={""}
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Display Order
              </label>
              <input
                type="number"
                placeholder="4"
                className="w-full field-control"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Icon
              </label>
              <Select aria-label="Icon" options={ICON_OPTIONS} defaultValue="Utensils" />
            </div>
          </div>
        </div>
      </div>
      {/* Right rail */}
      <div className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[13px] mb-3">
            نمایش
          </h2>
          <div className="space-y-2">
            <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="mcVisibility"
                defaultChecked
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">Visible on menu</span>
            </label>
            <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="mcVisibility"
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">مخفی</span>
            </label>
          </div>
        </div>
        <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
          <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
            <i className="icon-sparkle text-[13px]" />
            AI Suggestion
          </p>
          <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
            Menus with a dedicated "Beverages" category see 12% higher average
            order value.
          </p>
        </div>
      </div>
    </div>
  </main>
  <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
    <div className="mx-auto p-4 flex items-center justify-between gap-2">
      <Link to={all_routes.menuCategories} className="btn btn-outline !text-[12.5px] order-last ms-auto">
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
          Add Category
        </button>
      </div>
    </div>
  </div>
  <DraftSavedModal
    open={draftOpen}
    onClose={() => setDraftOpen(false)}
    message="Your progress has been saved. You can come back and finish this category anytime."
    goLabel="Go to Categories"
    goTo={all_routes.menuCategories}
    iconClassName="u-background-color-primary-100_color-color-primary-700"
  />
  <PublishResultModal
    result={result}
    onClose={() => setResult(null)}
    onAddAnother={() => {
      setResult(null);
      setName("");
    }}
    successTitle="Category added"
    successMessage={(category) => `"${category}" has been added to your menu.`}
    failTitle="Missing required fields"
    failMessage="Please fill in the category name before adding it."
    viewLabel="View Categories"
    viewTo={all_routes.menuCategories}
  />
</>

  )
}

export default MenuCategoryAdd
