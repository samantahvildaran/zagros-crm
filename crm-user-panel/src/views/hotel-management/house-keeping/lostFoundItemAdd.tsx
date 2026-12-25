import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, {
  type PublishResult,
} from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const CATEGORY_OPTIONS = [
  "Electronics",
  "Clothing & Accessories",
  "Documents & Cards",
  "Jewelry",
  "Other",
].map((value) => ({ value, label: value }));

const FOUND_BY_OPTIONS = ["Maria Gomez", "Daniel Osei", "Aisha Khan"].map(
  (value) => ({ value, label: value }),
);

const STATUS_OPTIONS = ["Unclaimed", "Claimed", "Disposed"];

const LostFoundItemAdd = () => {
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("Unclaimed");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);
  const [formKey, setFormKey] = useState(0);

  const logItem = () => {
    const errors: string[] = [];
    if (!description.trim()) errors.push("Item Description is required.");
    if (!location.trim()) errors.push("Room / Location Found is required.");
    setResult(
      errors.length
        ? { published: false, errors }
        : { published: true, name: description.trim() },
    );
  };

  const logAnother = () => {
    setResult(null);
    setDescription("");
    setLocation("");
    setStatus("Unclaimed");
    setFormKey((key) => key + 1);
  };

  return (
    <>
      <Breadcrumb title="Log Lost & Found Item" />
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.lostAndFound}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Log Lost &amp; Found Item
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Record an item reported by housekeeping
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Item Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="itemDesc"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Item Description <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="itemDesc"
                    placeholder="e.g. Black leather wallet"
                    className="w-full field-control"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="itemCategory"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    دسته‌بندی
                  </label>
                  <Select
                    inputId="itemCategory"
                    options={CATEGORY_OPTIONS}
                    defaultValue="Electronics"
                  />
                </div>
                <div>
                  <label
                    htmlFor="itemLocation"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Room / Location Found{" "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="itemLocation"
                    placeholder="e.g. Room 318"
                    className="w-full field-control"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="itemDateFound"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Date Found
                  </label>
                  <DatePicker key={formKey} id="itemDateFound" />
                </div>
                <div>
                  <label
                    htmlFor="itemFoundBy"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Found By
                  </label>
                  <Select
                    inputId="itemFoundBy"
                    options={FOUND_BY_OPTIONS}
                    defaultValue="Maria Gomez"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="itemStorage"
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                  >
                    Storage Location
                  </label>
                  <input
                    type="text"
                    id="itemStorage"
                    placeholder="e.g. Front Desk Safe, Shelf B"
                    className="w-full field-control"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label
                  htmlFor="itemNotes"
                  className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                >
                  یادداشت‌ها
                </label>
                <textarea
                  id="itemNotes"
                  rows={3}
                  placeholder="Condition, distinguishing marks, guest claim details, etc.…"
                  className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Photo</h2>
              <label className="grid place-items-center rounded-lg p-8 text-center cursor-pointer u-border-1-5px-dashed-border-default_background-surface-sunken">
                <span className="block">
                  <i className="icon-upload-cloud text-[22px] u-color-text-tertiary" />
                  <span className="block text-[12px] font-semibold mt-2">
                    Drop a photo here
                  </span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                    or click to browse · PNG, JPG up to 5MB
                  </span>
                </span>
                <input
                  type="file"
                  id="itemPhotoInput"
                  className="hidden"
                  accept="image/png,image/jpeg"
                />
              </label>
            </div>
          </div>

          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                {STATUS_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <input
                      type="radio"
                      name="itemStatus"
                      className="u-accent-color-color-primary-600"
                      checked={status === option}
                      onChange={() => setStatus(option)}
                    />
                    <span className="text-[12.5px] font-medium">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                پیشنهادهای هوش مصنوعی
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Adding a photo increases successful guest claim rates by over 50%.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.lostAndFound}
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
              onClick={logItem}
            >
              <i className="icon-check text-[13px]" />
              Log Item
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish logging this item anytime."
        goLabel="Go to Lost & Found"
        goTo={all_routes.lostAndFound}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={logAnother}
        successTitle="Item logged"
        successMessage={(name) => `"${name}" has been added to Lost & Found.`}
        failTitle="Can't log item yet"
        failMessage="Please fix the following before logging:"
        viewLabel="View List"
        viewTo={all_routes.lostAndFound}
        addAnotherLabel="Log Another"
      />
    </>
  );
};

export default LostFoundItemAdd;
