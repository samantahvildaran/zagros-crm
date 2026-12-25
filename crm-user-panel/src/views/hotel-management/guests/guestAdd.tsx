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

const ROOM_PREFERENCE_OPTIONS = [
  "No preference",
  "High floor",
  "Near elevator",
  "Away from elevator",
  "Non-smoking",
].map((value) => ({ value, label: value }));

const GuestAdd = () => {
  const [name, setName] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);
  const [formKey, setFormKey] = useState(0);

  const addGuest = () =>
    setResult(
      name.trim()
        ? { published: true, name: name.trim() }
        : { published: false, errors: ["Full Name is required."] },
    );

  const addAnother = () => {
    setResult(null);
    setName("");
    setFormKey((key) => key + 1);
  };

  return (
    <>
  <Breadcrumb title="Add Guest" />
  <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-3">
        <Link
          to={all_routes.guestDirectory}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">Add Guest</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Create a new guest profile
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
            Guest Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                نام و نام خانوادگی<span className="u-color-color-danger-600">*</span>
              </label>
              <input
                type="text"
                id="guestName"
                placeholder="e.g. Renee Foster"
                className="w-full field-control"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                ایمیل
              </label>
              <input
                type="email"
                placeholder="renee.foster@gmail.com"
                className="w-full field-control"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                Phone Number
              </label>
              <input
                type="text"
                placeholder="+1 (555) 123-4567"
                className="w-full field-control"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                تاریخ تولد
              </label>
              <DatePicker key={formKey} />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                Nationality
              </label>
              <input
                type="text"
                placeholder="e.g. United States"
                className="w-full field-control"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                ID / Passport Number
              </label>
              <input
                type="text"
                placeholder="e.g. X12345678"
                className="w-full field-control"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                آدرس
              </label>
              <input
                type="text"
                placeholder="e.g. New York, USA"
                className="w-full field-control"
              />
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Preferences &amp; Notes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                Room Preference
              </label>
              <Select
                aria-label="Room Preference"
                options={ROOM_PREFERENCE_OPTIONS}
                defaultValue="No preference"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                Special Requests
              </label>
              <input
                type="text"
                placeholder="e.g. Extra pillows, late checkout"
                className="w-full field-control"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                یادداشت‌ها
              </label>
              <textarea
                rows={3}
                placeholder="Any additional notes about this guest…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                defaultValue={""}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Right rail */}
      <div className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[13px] mb-3">
            Loyalty Tier
          </h2>
          <div className="space-y-2">
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="guestTier"
                defaultChecked
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">استاندارد</span>
            </label>
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="guestTier"
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">Silver</span>
            </label>
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="guestTier"
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">Gold</span>
            </label>
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="guestTier"
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">Platinum</span>
            </label>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[13px] mb-3">
            Profile Photo
          </h2>
          <div
            id="guestDropzone"
            className="rounded-lg border-2 border-dashed p-5 text-center cursor-pointer u-border-color-border-default"
          >
            <i className="icon-upload-cloud text-[22px] u-color-text-tertiary" />
            <p className="text-[12px] font-semibold mt-2">Upload a photo</p>
            <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">
              JPG, PNG up to 5MB
            </p>
            <input
              id="guestFileInput"
              type="file"
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>
        <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
          <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
            <i className="icon-sparkle text-[13px]" />
            Tip
          </p>
          <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
            Adding an email lets guests receive digital receipts and loyalty
            updates automatically.
          </p>
        </div>
      </div>
    </div>
  </main>
  <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
    <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
      <Link to={all_routes.guestDirectory} className="btn btn-outline !text-[12.5px] order-last ms-auto">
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
          onClick={addGuest}
        >
          <i className="icon-check text-[13px]" />
          Add Guest
        </button>
      </div>
    </div>
  </div>
  <DraftSavedModal
    open={draftOpen}
    onClose={() => setDraftOpen(false)}
    message="Your progress has been saved. You can come back and finish this guest profile anytime."
    goLabel="Go to Guests"
    goTo={all_routes.guestDirectory}
    iconClassName="u-background-color-primary-100_color-color-primary-700"
  />
  <PublishResultModal
    result={result}
    onClose={() => setResult(null)}
    onAddAnother={addAnother}
    successTitle="Guest added"
    successMessage={(guest) => `"${guest}" has been added to the guest directory.`}
    failTitle="Can't add guest yet"
    failMessage="Please fix the following before adding this guest:"
    viewLabel="View Guests"
    viewTo={all_routes.guestDirectory}
  />
</>
  );
};

export default GuestAdd;

