import { useState } from "react";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const CollectionAdd = () => {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!name.trim()) errors.push("Collection Name is required.");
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
              to={all_routes.productCollections}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Create Collection
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Group products together for merchandising, promotions or a
                themed storefront section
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
                اطلاعات پایه
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    {"Collection Name "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (!slugTouched) setSlug(slugify(event.target.value));
                    }}
                    placeholder="e.g. Summer Essentials"
                    className="w-full field-control"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    توضیحات
                  </label>{" "}
                  <textarea
                    rows={3}
                    placeholder="A short description shown on the collection landing page…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="collectionAdd_1"
                  >
                    Collection Type
                  </label>{" "}
                  <Select
                    inputId="collectionAdd_1"
                    options={[
                      {
                        value: "Manual — hand-pick products",
                        label: "Manual — hand-pick products",
                      },
                      {
                        value: "Automated — rule based",
                        label: "Automated — rule based",
                      },
                    ]}
                    defaultValue={"Manual — hand-pick products"}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    URL Handle
                  </label>
                  <div className="flex items-center mt-1.5 rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                    <span className="px-2.5 py-2 text-[12px] shrink-0 u-background-surface-sunken_color-text-tertiary">
                      /collections/
                    </span>{" "}
                    <input
                      type="text"
                      value={slug}
                      onChange={(event) => {
                        setSlugTouched(true);
                        setSlug(event.target.value);
                      }}
                      placeholder="summer-essentials"
                      className="flex-1 py-2 px-2 text-[12.5px] outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Cover Image
              </h2>
              <label className="grid place-items-center rounded-lg p-6 text-center cursor-pointer u-border-1-5px-dashed-border-default_background-surface-sunken">
                <span className="block">
                  <i className="icon-upload-cloud text-[20px] u-color-text-tertiary" />
                  <span className="block text-[12px] font-semibold mt-1.5">
                    Drop a cover image here
                  </span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                    or click to browse · PNG, JPG up to 5MB
                  </span>
                </span>{" "}
                <input
                  type="file"
                  id="collectionImageInput"
                  className="hidden"
                  accept="image/png,image/jpeg"
                />
              </label>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                محصولات
              </h2>
              <p className="text-[11.5px] mb-3 u-color-text-tertiary">
                Search and add products to include in this collection.
              </p>
              <input
                type="text"
                placeholder="Search products by name or SKU…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none mb-3 u-background-surface-sunken_border-1px-solid-border-subtle"
              />
              <div className="flex items-center justify-between p-3 rounded-lg u-border-1px-solid-border-subtle">
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg u-background-surface-sunken">
                    <i className="icon-box text-[14px]" />
                  </span>{" "}
                  <span className="text-[12.5px] font-medium">
                    No products added yet
                  </span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">SEO</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Meta Title
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="Appears in search engine results"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Meta Description
                  </label>{" "}
                  <textarea
                    rows={2}
                    placeholder="A short summary shown under the title in search results…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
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
                    name="collectionStatus"
                    className="u-accent-color-color-primary-600"
                    defaultChecked
                  />{" "}
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="collectionStatus"
                    className="u-accent-color-color-primary-600"
                  />{" "}
                  <span className="text-[12.5px] font-medium">پیش‌نویس</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Options
              </h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Feature on homepage</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                  />
                </label>{" "}
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Show in navigation menu</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    defaultChecked
                  />
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Automated collections with 2-3 rules stay fresher and need 60%
                less manual upkeep.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.productCollections}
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
              Create Collection
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this collection anytime."
        goLabel="Go to Collections"
        goTo={all_routes.productCollections}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setName("");
          setSlug("");
          setSlugTouched(false);
        }}
        successTitle="Collection created"
        successMessage={(n) => `"${n}" is now live in your collection list.`}
        failTitle="Can't create yet"
        failMessage="Please fix the following before creating this collection:"
        viewLabel="View Collections"
        viewTo={all_routes.productCollections}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default CollectionAdd;
