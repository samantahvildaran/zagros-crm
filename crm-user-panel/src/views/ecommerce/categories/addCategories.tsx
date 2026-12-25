import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary";
const PARENTS = ["None — Top-level category", "Electronics", "Fashion", "Home & Living", "Beauty", "Sports"];

// The icon picker.
const ICONS = [
  { icon: "icon-smartphone", label: "Smartphone" },
  { icon: "icon-shirt", label: "Shirt" },
  { icon: "icon-lamp", label: "Lamp" },
  { icon: "icon-sparkles", label: "AI insights" },
  { icon: "icon-dumbbell", label: "Dumbbell" },
  { icon: "icon-gem", label: "Upgrade" },
];
const ICON_FIRST =
  "bg-[var(--color-primary-50)] text-[var(--color-primary-600)] border-[1.5px] border-solid border-[var(--color-primary-500)]";

const COLORS = [
  {
    label: "Primary",
    swatch: "bg-[var(--color-primary-500)] outline outline-2 outline-[var(--color-primary-500)] outline-offset-2",
    color: "var(--color-primary-500)",
  },
  { label: "Accent", swatch: "u-background-color-accent-500", color: "var(--color-accent-500)" },
  { label: "Info", swatch: "bg-info-500", color: "var(--color-info-500)" },
  { label: "Success", swatch: "bg-success-500", color: "var(--color-success-500)" },
  { label: "Warning", swatch: "bg-warning-500", color: "var(--color-warning-500)" },
  { label: "Danger", swatch: "bg-danger-500", color: "var(--color-danger-500)" },
];

const toSlug = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const AddCategories = () => {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [icon, setIcon] = useState(0);
  const [color, setColor] = useState(0);
  const [banner, setBanner] = useState<{ name: string; url: string } | null>(null);
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [formKey, setFormKey] = useState(0);

  // Release the banner preview's object URL when it changes or the page goes away.
  useEffect(() => {
    if (!banner) return;
    return () => URL.revokeObjectURL(banner.url);
  }, [banner]);

  const nameMissing = !name.trim();

  const create = () => {
    setShowErrors(nameMissing);
    setResult(
      nameMissing
        ? { published: false, errors: ["Category Name is required."] }
        : { published: true, name: name.trim() },
    );
  };

  const addAnother = () => {
    setResult(null);
    setName("");
    setSlug("");
    setSlugTouched(false);
    setIcon(0);
    setColor(0);
    setBanner(null);
    setShowErrors(false);
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="Add Category" />
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.categories} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Add New Category</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">
                Create a new top-level or sub-category for your storefront
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-file-edit text-[10px]" />
            ذخیره‌نشده
          </span>
        </div>

        <div key={formKey} className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">اطلاعات پایه</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="catName">
                    Category Name <span className="text-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="catName"
                    placeholder="e.g. Outdoor & Garden"
                    className={`w-full field-control${showErrors && nameMissing ? " !border-danger-500" : ""}`}
                    aria-invalid={(showErrors && nameMissing) || undefined}
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (!slugTouched) setSlug(toSlug(event.target.value));
                    }}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="catDescription">
                    توضیحات
                  </label>
                  <textarea
                    id="catDescription"
                    rows={3}
                    placeholder="A short description shown on the category landing page…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="catParent">
                    Parent Category
                  </label>
                  <Select
                    inputId="catParent"
                    options={PARENTS.map((value) => ({ value, label: value }))}
                    defaultValue={PARENTS[0]}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="catSlug">
                    URL Handle
                  </label>
                  <div className="flex items-center mt-1.5 rounded-lg overflow-hidden border-subtle">
                    <span className="px-2.5 py-2 text-[12px] shrink-0 bg-sunken-text-tertiary">/categories/</span>
                    <input
                      type="text"
                      id="catSlug"
                      placeholder="outdoor-garden"
                      className="flex-1 py-2 px-2 text-[12.5px] outline-none"
                      value={slug}
                      onChange={(event) => {
                        setSlug(event.target.value);
                        setSlugTouched(true);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Icon &amp; Image</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL}>Icon</label>
                  <div className="grid grid-cols-6 gap-2 mt-1.5">
                    {ICONS.map((item, index) => (
                      <button
                        key={item.icon}
                        type="button"
                        aria-label={item.label}
                        aria-pressed={icon === index}
                        className={`icon-pick-btn${icon === index ? " is-active" : ""} grid place-items-center size-10 rounded-lg ${
                          index === 0 ? ICON_FIRST : "bg-sunken-transparent-border"
                        }`}
                        style={
                          icon === index
                            ? { border: "1.5px solid var(--color-primary-500)", background: "var(--color-primary-50)" }
                            : { border: "1.5px solid transparent", background: "var(--surface-sunken)" }
                        }
                        onClick={() => setIcon(index)}
                      >
                        <i className={`${item.icon} text-[16px]`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className={LABEL}>Accent Color</label>
                  <div className="flex items-center gap-2 mt-2">
                    {COLORS.map((item, index) => (
                      <button
                        key={item.label}
                        type="button"
                        aria-label={item.label}
                        aria-pressed={color === index}
                        className={`color-pick-btn${color === index ? " is-active" : ""} size-7 rounded-full ${item.swatch}`}
                        style={
                          color === index
                            ? { outline: `2px solid ${item.color}`, outlineOffset: 2 }
                            : { outline: "none" }
                        }
                        onClick={() => setColor(index)}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <label className="grid place-items-center rounded-lg p-6 text-center cursor-pointer mt-4 u-border-1-5px-dashed-border-default_background-surface-sunken">
                <span className="block">
                  <i className="icon-upload-cloud text-[20px] text-tertiary" />
                  <span className="block text-[12px] font-semibold mt-1.5">Drop a banner image here</span>
                  <span className="block text-[11px] mt-0.5 text-tertiary">
                    or click to browse · PNG, JPG up to 5MB
                  </span>
                </span>
                <input
                  type="file"
                  className="hidden"
                  accept="image/png,image/jpeg"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) setBanner({ name: file.name, url: URL.createObjectURL(file) });
                    event.target.value = "";
                  }}
                />
              </label>
              {banner && (
                <div className="flex items-center gap-3 mt-3">
                  <img src={banner.url} alt="Category banner preview" className="h-12 w-24 rounded-md object-cover" />
                  <p className="text-[12px] font-semibold flex items-center gap-2 min-w-0 flex-1">
                    <i className="icon-file-check-2 text-[13px] u-color-color-success-600" />
                    <span className="truncate">{banner.name}</span>
                  </p>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="Remove banner"
                    onClick={() => setBanner(null)}
                  >
                    <i className="icon-x text-[12px]" />
                  </button>
                </div>
              )}
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">SEO</h2>
              <div className="space-y-4">
                <div>
                  <label className={LABEL} htmlFor="catMetaTitle">
                    Meta Title
                  </label>
                  <input
                    id="catMetaTitle"
                    type="text"
                    placeholder="Appears in search engine results"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="catMetaDescription">
                    Meta Description
                  </label>
                  <textarea
                    id="catMetaDescription"
                    rows={2}
                    placeholder="A short summary shown under the title in search results…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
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
                {["Active", "Draft"].map((status, index) => (
                  <label
                    key={status}
                    className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer bg-sunken"
                  >
                    <input type="radio" name="catStatus" defaultChecked={index === 0} className="accent-primary" />
                    <span className="text-[12.5px] font-medium">{status}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Options</h2>
              <div className="space-y-3">
                {[
                  { label: "Show in navigation menu", checked: true },
                  { label: "Feature on homepage", checked: false },
                  { label: "Allow product reviews", checked: true },
                ].map((option) => (
                  <label
                    key={option.label}
                    className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer"
                  >
                    <span>{option.label}</span>
                    <input type="checkbox" defaultChecked={option.checked} className="size-4 rounded accent-primary" />
                  </label>
                ))}
              </div>
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 text-secondary">
                Categories with a description over 40 words and a banner image see 23% better search ranking.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t bg-raised-border-color">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link to={all_routes.categories} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={create}>
              <i className="icon-check text-[13px]" />
              Create Category
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this category anytime."
        goLabel="Go to Categories"
        goTo={all_routes.categories}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={addAnother}
        successTitle="Category created"
        successMessage={(value) => `"${value}" is now live in your category tree.`}
        failTitle="Can't create yet"
        failMessage="Please fix the following before creating this category:"
        viewLabel="View Categories"
        viewTo={all_routes.categories}
      />
    </>
  );
};

export default AddCategories;
