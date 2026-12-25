import { useState } from "react";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const LanguageAdd = () => {
  const [name, setName] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!name.trim()) errors.push("Language selection is required.");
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
              to={all_routes.storeLanguages}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Add Language
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Enable a new storefront language and translation set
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
                Language Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="langName"
                  >
                    {"Language "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>{" "}
                  <Select
                    inputId="langName"
                    options={[
                      { value: "German (Deutsch)", label: "German (Deutsch)" },
                      {
                        value: "Japanese (日本語)",
                        label: "Japanese (日本語)",
                      },
                      {
                        value: "Portuguese (Português)",
                        label: "Portuguese (Português)",
                      },
                      { value: "Hindi (हिन्दी)", label: "Hindi (हिन्दी)" },
                      { value: "Arabic (العربية)", label: "Arabic (العربية)" },
                      {
                        value: "Italian (Italiano)",
                        label: "Italian (Italiano)",
                      },
                    ]}
                    placeholder="Select language…"
                    value={name || null}
                    onChange={(value) => setName(value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Locale Code
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="e.g. de-DE"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="languageAdd_2"
                  >
                    Text Direction
                  </label>{" "}
                  <Select
                    inputId="languageAdd_2"
                    options={[
                      {
                        value: "Left to Right (LTR)",
                        label: "Left to Right (LTR)",
                      },
                      {
                        value: "Right to Left (RTL)",
                        label: "Right to Left (RTL)",
                      },
                    ]}
                    defaultValue={"Left to Right (LTR)"}
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="languageAdd_3"
                  >
                    Translation Method
                  </label>{" "}
                  <Select
                    inputId="languageAdd_3"
                    options={[
                      {
                        value: "Auto-translate (AI)",
                        label: "Auto-translate (AI)",
                      },
                      {
                        value: "Manual / imported",
                        label: "Manual / imported",
                      },
                    ]}
                    defaultValue={"Auto-translate (AI)"}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">محدودهٔ دسترسی</h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Storefront pages & navigation</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    defaultChecked
                  />
                </label>{" "}
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Product titles & descriptions</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    defaultChecked
                  />
                </label>{" "}
                <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                  <span>Checkout & transactional emails</span>{" "}
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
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
                    name="langStatus"
                    className="u-accent-color-color-primary-600"
                    defaultChecked
                  />{" "}
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="langStatus"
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
                Auto-translate gets you live in minutes; review flagged strings
                before publishing.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.storeLanguages}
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
              Add Language
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this language anytime."
        goLabel="Go to Languages"
        goTo={all_routes.storeLanguages}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setName("");
        }}
        successTitle="Language added"
        successMessage={(n) => `"${n}" is now available on your storefront.`}
        failTitle="Can't add yet"
        failMessage="Please fix the following before adding this language:"
        viewLabel="View Languages"
        viewTo={all_routes.storeLanguages}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default LanguageAdd;
