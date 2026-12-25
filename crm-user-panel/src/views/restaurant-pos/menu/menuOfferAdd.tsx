import AmountInput from "../../../components/amount-input/AmountInput";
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

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const TYPE_OPTIONS = toOptions([
  "Percentage off",
  "Fixed amount off",
  "Buy One Get One",
  "Free delivery",
]);
const APPLIES_OPTIONS = toOptions([
  "All items",
  "Starters",
  "Mains",
  "Desserts",
  "Beverages",
]);
const STATUS_OPTIONS = ["Active", "Scheduled", "Draft"];

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

const MenuOfferAdd = () => {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<string | null>(null);
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("Active");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);
  const [formKey, setFormKey] = useState(0);

  const createOffer = () =>
    setResult(
      title.trim() && type && value.trim()
        ? { published: true, name: title.trim() }
        : { published: false, errors: [] },
    );

  const createAnother = () => {
    setResult(null);
    setTitle("");
    setType(null);
    setValue("");
    setStatus("Active");
    setFormKey((key) => key + 1);
  };

  return (
    <>
      <Breadcrumb title="منو" />
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.menuOffers}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Create Offer</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Set up a new promotion or discount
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
                Offer Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="moTitle">
                    Offer Title <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="moTitle"
                    placeholder="e.g. 20% off all desserts"
                    className="w-full field-control"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="moType">
                    Discount Type{" "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>
                  <Select
                    inputId="moType"
                    options={TYPE_OPTIONS}
                    placeholder="Select type…"
                    value={type}
                    onChange={setType}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="moValue">
                    مقدار<span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="moValue"
                    placeholder="20%"
                    className="w-full field-control"
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="moApplies">
                    Applies To
                  </label>
                  <Select
                    inputId="moApplies"
                    options={APPLIES_OPTIONS}
                    defaultValue="All items"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="moMinimum">
                    Minimum Order (ریال)
                  </label>
                  <AmountInput
                    id="moMinimum"
                    placeholder="$0.00"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="moStart">
                    تاریخ شروع
                  </label>
                  <DatePicker key={`start-${formKey}`} id="moStart" />
                </div>
                <div>
                  <label className={LABEL} htmlFor="moEnd">
                    تاریخ پایان
                  </label>
                  <DatePicker key={`end-${formKey}`} id="moEnd" />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="moHours">
                    Active Hours / Days
                  </label>
                  <input
                    type="text"
                    id="moHours"
                    placeholder="e.g. Weekdays 2-5 PM"
                    className="w-full field-control"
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
                {STATUS_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <input
                      type="radio"
                      name="moStatus"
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
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Offers restricted to off-peak hours (2-5 PM) tend to lift weekday
                orders by 14% without cutting into peak-hour margin.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.menuOffers}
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
              onClick={createOffer}
            >
              <i className="icon-check text-[13px]" />
              Create Offer
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this offer anytime."
        goLabel="Go to Offers"
        goTo={all_routes.menuOffers}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={createAnother}
        successTitle="Offer created"
        successMessage={(name) => `"${name}" is now live for eligible customers.`}
        failTitle="Missing required fields"
        failMessage="Please fill in the offer title, discount type, and value before continuing."
        viewLabel="View Offers"
        viewTo={all_routes.menuOffers}
        addAnotherLabel="Create Another"
      />
    </>
  );
};

export default MenuOfferAdd;
