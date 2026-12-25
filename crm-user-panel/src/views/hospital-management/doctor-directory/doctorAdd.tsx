import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import { all_routes } from "../../../routes/all_routes";

const DEPARTMENT_OPTIONS = ["Cardiology", "Neurology", "Pediatrics", "Orthopedics", "Dermatology", "General Medicine"];
const STATUS_OPTIONS = ["Active", "On Leave", "Inactive"];

const emptyForm = () => ({
  name: "",
  specialization: "",
  department: DEPARTMENT_OPTIONS[0],
  yearsExperience: "",
  bio: "",
  email: "",
  phone: "",
  licenseNumber: "",
  consultationFee: "",
  status: STATUS_OPTIONS[0],
});

const DoctorAdd = () => {
  const [form, setForm] = useState(emptyForm());
  const [draftOpen, setDraftOpen] = useState(false);
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);
  const [formKey, setFormKey] = useState(0);
  const set = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const publishDoctor = () => {
    const errors: string[] = [];
    if (!form.name.trim()) errors.push("Full Name is required.");
    if (!form.specialization.trim()) errors.push("Specialization is required.");
    if (!form.email.trim()) errors.push("Email is required.");
    if (errors.length) {
      setPublishResult({ published: false, errors });
      return;
    }
    setPublishResult({ published: true, name: form.name.trim() });
  };

  const addAnother = () => {
    setPublishResult(null);
    setForm(emptyForm());
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="Add Doctor" />
      <main key={formKey} className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.doctorDirectory} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Add Doctor</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Add a new physician to the directory
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                اطلاعات پایه
              </h2>
              <label className="grid place-items-center rounded-lg p-6 text-center cursor-pointer mb-4 u-border-1-5px-dashed-border-default_background-surface-sunken">
                <span className="block">
                  <i className="icon-upload-cloud text-[20px] u-color-text-tertiary" />
                  <span className="block text-[12px] font-semibold mt-1.5">
                    Upload profile photo
                  </span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">
                    PNG, JPG up to 5MB
                  </span>
                </span>
                <input
                  type="file"
                  id="doctorPhotoInput"
                  className="hidden"
                  accept="image/png,image/jpeg"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    نام و نام خانوادگی<span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="drName"
                    placeholder="e.g. Dr. Sarah Chen"
                    className="w-full field-control"
                    value={form.name}
                    onChange={(event) => set("name", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Specialization{" "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="drSpecialization"
                    placeholder="e.g. Cardiology"
                    className="w-full field-control"
                    value={form.specialization}
                    onChange={(event) => set("specialization", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="doctorAdd_1">
                    واحد
                  </label>
                  <Select
                    inputId="doctorAdd_1"
                    options={[
                      ...DEPARTMENT_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.department}
                    onChange={(value) => set("department", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    placeholder="8"
                    className="w-full field-control"
                    value={form.yearsExperience}
                    onChange={(event) => set("yearsExperience", event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Bio
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Brief professional biography…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    value={form.bio}
                    onChange={(event) => set("bio", event.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Contact &amp; Credentials
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    ایمیل<span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="drEmail"
                    placeholder="name@hospital.com"
                    className="w-full field-control"
                    value={form.email}
                    onChange={(event) => set("email", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تلفن
                  </label>
                  <input
                    type="text"
                    placeholder="+1 (555) 000-0000"
                    className="w-full field-control"
                    value={form.phone}
                    onChange={(event) => set("phone", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    License Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. MD-84213"
                    className="w-full field-control"
                    value={form.licenseNumber}
                    onChange={(event) => set("licenseNumber", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Consultation Fee (ریال)
                  </label>
                  <div className="relative mt-1.5">
                    <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                      ریال
                    </span>
                    <AmountInput
                      placeholder="0.00"
                      className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                      value={form.consultationFee}
                      onValueChange={(rawValue) => set("consultationFee", rawValue)}
                    />
                  </div>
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
                    className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <input
                      type="radio"
                      name="drStatus"
                      className="u-accent-color-color-primary-600"
                      checked={form.status === option}
                      onChange={() => set("status", option)}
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
                Profiles with a photo and a bio over 30 words get 2.4x more
                appointment bookings.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.doctorDirectory} className="btn btn-outline !text-[12.5px] order-last ms-auto">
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
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={publishDoctor}>
              <i className="icon-check text-[13px]" />
              Add Doctor
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this profile anytime."
        goLabel="Go to Directory"
        goTo={all_routes.doctorDirectory}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={publishResult}
        onClose={() => setPublishResult(null)}
        onAddAnother={addAnother}
        successTitle="Doctor added"
        successMessage={(name) => `${name} has been added to the directory.`}
        failTitle="Can't add doctor yet"
        failMessage="Please fix the following before adding this doctor:"
        viewLabel="View Directory"
        viewTo={all_routes.doctorDirectory}
      />
    </>
  );
};

export default DoctorAdd;
