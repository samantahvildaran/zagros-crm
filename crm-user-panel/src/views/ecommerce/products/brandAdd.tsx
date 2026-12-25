import { useState } from "react";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const BrandAdd = () => {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!name.trim()) errors.push("Brand Name is required.");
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
              to={all_routes.productBrands}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Add New Brand
              </h1>
              <p className="text-[12px] mt-0.5 text-tertiary">
                Register a manufacturer or label to attach to your products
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
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    {"Brand Name "}
                    <span className="text-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (!slugTouched) setSlug(slugify(event.target.value));
                    }}
                    placeholder="e.g. SoundWave"
                    className="w-full field-control"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    توضیحات
                  </label>{" "}
                  <textarea
                    rows={3}
                    placeholder="A short description of the brand shown on its storefront page…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Website
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="https://brand.com"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    URL Handle
                  </label>
                  <div className="flex items-center mt-1.5 rounded-lg overflow-hidden border-subtle">
                    <span className="px-2.5 py-2 text-[12px] shrink-0 bg-sunken-text-tertiary">
                      /brands/
                    </span>{" "}
                    <input
                      type="text"
                      value={slug}
                      onChange={(event) => {
                        setSlugTouched(true);
                        setSlug(event.target.value);
                      }}
                      placeholder="soundwave"
                      className="flex-1 py-2 px-2 text-[12.5px] outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Logo</h2>
              <label className="grid place-items-center rounded-lg p-6 text-center cursor-pointer u-border-1-5px-dashed-border-default_background-surface-sunken">
                <span className="block">
                  <i className="icon-upload-cloud text-[20px] text-tertiary" />
                  <span className="block text-[12px] font-semibold mt-1.5">
                    Drop a logo image here
                  </span>
                  <span className="block text-[11px] mt-0.5 text-tertiary">
                    or click to browse · PNG, SVG up to 2MB
                  </span>
                </span>{" "}
                <input
                  type="file"
                  id="brandLogoInput"
                  className="hidden"
                  accept="image/png,image/svg+xml,image/jpeg"
                />
              </label>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">SEO</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Meta Title
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="Appears in search engine results"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Meta Description
                  </label>{" "}
                  <textarea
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
              <h2 className="font-display font-bold text-[13px] mb-3">
                وضعیت
              </h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer bg-sunken">
                  <input
                    type="radio"
                    name="brandStatus"
                    className="accent-primary"
                    defaultChecked
                  />{" "}
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer bg-sunken">
                  <input
                    type="radio"
                    name="brandStatus"
                    className="accent-primary"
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
                  <span>Featured brand</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded accent-primary"
                  />
                </label>{" "}
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Verified manufacturer</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded accent-primary"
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
              <p className="text-[11.5px] mt-1.5 text-secondary">
                Brands with a logo and verified website badge get 31% higher
                trust from shoppers.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t bg-raised-border-color">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.productBrands}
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
              Create Brand
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this brand anytime."
        goLabel="Go to Brands"
        goTo={all_routes.productBrands}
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
        successTitle="Brand created"
        successMessage={(n) => `"${n}" is now available to attach to products.`}
        failTitle="Can't create yet"
        failMessage="Please fix the following before creating this brand:"
        viewLabel="View Brands"
        viewTo={all_routes.productBrands}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default BrandAdd;
