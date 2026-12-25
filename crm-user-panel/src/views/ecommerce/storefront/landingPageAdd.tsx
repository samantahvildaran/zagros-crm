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

const LandingPageAdd = () => {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!title.trim()) errors.push("Page Title is required.");
    setResult(
      errors.length
        ? { published: false, errors }
        : { published: true, name: title.trim() },
    );
  };

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.storefrontLandingPages}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                New Landing Page
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Build a custom campaign or promo page for your storefront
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
                Page Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    {"Page Title "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={title}
                    onChange={(event) => {
                      setTitle(event.target.value);
                      if (!slugTouched) setSlug(slugify(event.target.value));
                    }}
                    placeholder="e.g. Summer Sale 2026"
                    className="w-full field-control"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    URL Handle
                  </label>
                  <div className="flex items-center mt-1.5 rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                    <span className="px-2.5 py-2 text-[12px] shrink-0 u-background-surface-sunken_color-text-tertiary">
                      /pages/
                    </span>{" "}
                    <input
                      type="text"
                      value={slug}
                      onChange={(event) => {
                        setSlugTouched(true);
                        setSlug(event.target.value);
                      }}
                      placeholder="summer-sale-2026"
                      className="flex-1 py-2 px-2 text-[12.5px] outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="landingPageAdd_1"
                  >
                    Template
                  </label>{" "}
                  <Select
                    inputId="landingPageAdd_1"
                    options={[
                      { value: "Promo / Sale", label: "Promo / Sale" },
                      { value: "Product Launch", label: "Product Launch" },
                      { value: "Lead Capture", label: "Lead Capture" },
                      { value: "Blank Canvas", label: "Blank Canvas" },
                    ]}
                    defaultValue={"Promo / Sale"}
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="landingPageAdd_2"
                  >
                    Campaign
                  </label>{" "}
                  <Select
                    inputId="landingPageAdd_2"
                    options={[
                      { value: "None", label: "None" },
                      { value: "Email Newsletter", label: "Email Newsletter" },
                      { value: "Paid Social", label: "Paid Social" },
                      { value: "Google Ads", label: "Google Ads" },
                    ]}
                    defaultValue={"None"}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Hero Content
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Headline
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="e.g. Up to 50% off — this week only"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Subheading
                  </label>{" "}
                  <textarea
                    rows={2}
                    placeholder="Supporting copy shown under the headline…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
                <label className="grid place-items-center rounded-lg p-6 text-center cursor-pointer u-border-1-5px-dashed-border-default_background-surface-sunken">
                  <span className="block">
                    <i className="icon-upload-cloud text-[20px] u-color-text-tertiary" />
                    <span className="block text-[12px] font-semibold mt-1.5">
                      Drop a hero image here
                    </span>
                    <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                      or click to browse · PNG, JPG up to 5MB
                    </span>
                  </span>{" "}
                  <input
                    type="file"
                    className="hidden"
                    accept="image/png,image/jpeg"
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
                    name="lpStatus"
                    className="u-accent-color-color-primary-600"
                  />{" "}
                  <span className="text-[12.5px] font-medium">Published</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="lpStatus"
                    className="u-accent-color-color-primary-600"
                    defaultChecked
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
                Landing pages with a single clear CTA convert 26% better than
                multi-offer pages.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.storefrontLandingPages}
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
              Publish Page
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this page anytime."
        goLabel="Go to Landing Pages"
        goTo={all_routes.storefrontLandingPages}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setTitle("");
          setSlug("");
          setSlugTouched(false);
        }}
        successTitle="Landing page published"
        successMessage={(n) => `"${n}" is now live on your storefront.`}
        failTitle="Can't publish yet"
        failMessage="Please fix the following before publishing this page:"
        viewLabel="View Landing Pages"
        viewTo={all_routes.storefrontLandingPages}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default LandingPageAdd;
