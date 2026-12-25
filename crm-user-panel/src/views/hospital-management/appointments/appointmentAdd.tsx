import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import { all_routes } from "../../../routes/all_routes";

const DOCTOR_OPTIONS = [
  "Dr. Amara Chen · Cardiology",
  "Dr. David Park · Neurology",
  "Dr. Maria Gomez · Pediatrics",
  "Dr. James Okafor · Orthopedics",
];
const VISIT_TYPE_OPTIONS = ["New Consultation", "Follow-up", "Routine Check-up", "Second Opinion"];
const STATUS_OPTIONS = ["Confirmed", "Pending"];

const emptyForm = () => ({
  patientName: "",
  phone: "",
  reason: "",
  doctor: DOCTOR_OPTIONS[0],
  visitType: VISIT_TYPE_OPTIONS[0],
  date: "",
  time: "",
  status: STATUS_OPTIONS[0],
});

const AppointmentAdd = () => {
  const [form, setForm] = useState(emptyForm());
  const [draftOpen, setDraftOpen] = useState(false);
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);
  const [formKey, setFormKey] = useState(0);
  const set = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const publishAppointment = () => {
    const errors: string[] = [];
    if (!form.patientName.trim()) errors.push("Patient Name is required.");
    if (errors.length) {
      setPublishResult({ published: false, errors });
      return;
    }
    setPublishResult({ published: true, name: form.patientName.trim() });
  };

  const addAnother = () => {
    setPublishResult(null);
    setForm(emptyForm());
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="Book Appointment" />
      <main key={formKey} className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.doctorDirectory} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Book Appointment</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Schedule a consultation with a doctor</p>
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
              <h2 className="font-display font-bold text-[14px] mb-4">Patient Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                    Patient Name <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="apptPatient"
                    placeholder="e.g. Sarah Mitchell"
                    className="w-full field-control"
                    value={form.patientName}
                    onChange={(event) => set("patientName", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="(555) 123-4567"
                    className="w-full field-control"
                    value={form.phone}
                    onChange={(event) => set("phone", event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                    Reason for Visit
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe the symptoms or reason for the visit…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    value={form.reason}
                    onChange={(event) => set("reason", event.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Appointment Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary" htmlFor="appointmentAdd_1">
                    Doctor
                  </label>
                  <Select
                    inputId="appointmentAdd_1"
                    options={[
                      ...DOCTOR_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.doctor}
                    onChange={(value) => set("doctor", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary" htmlFor="appointmentAdd_2">
                    Visit Type
                  </label>
                  <Select
                    inputId="appointmentAdd_2"
                    options={[
                      ...VISIT_TYPE_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.visitType}
                    onChange={(value) => set("visitType", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                    تاریخ
                  </label>
                  <DatePicker value={form.date} onChange={(_dates, dateStr) => set("date", dateStr)} />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                    زمان
                  </label>
                  <DatePicker
                    value={form.time}
                    onChange={(_dates, dateStr) => set("time", dateStr)}
                    dateFormat="h:i K"
                    enableTime
                    time24hr={false}
                    icon="icon-clock"
                    placeholder="--:--"
                    options={{ noCalendar: true }}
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
                    className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <input
                      type="radio"
                      name="apptStatus"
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
                Sending an SMS reminder 24 hours before cuts no-shows by roughly 20%.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t bg-raised-border-color">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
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
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={publishAppointment}>
              <i className="icon-check text-[13px]" />
              Book Appointment
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this appointment anytime."
        goLabel="Go to Appointments"
        goTo={all_routes.appointments}
      />
      <PublishResultModal
        result={publishResult}
        onClose={() => setPublishResult(null)}
        onAddAnother={addAnother}
        successTitle="Appointment booked"
        successMessage={(name) => `The appointment for ${name} has been booked.`}
        failTitle="Can't book appointment yet"
        failMessage="Please fix the following before booking this appointment:"
        viewLabel="View Appointments"
        viewTo={all_routes.appointments}
      />
    </>
  );
};

export default AppointmentAdd;
