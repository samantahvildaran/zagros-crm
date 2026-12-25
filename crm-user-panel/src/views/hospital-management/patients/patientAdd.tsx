import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";
import { PATIENT_DEPARTMENTS, PATIENT_DOCTORS } from "./patientsData";

const emptyForm = () => ({
  fullName: "",
  dob: "",
  gender: "",
  bloodGroup: "",
  status: "Outpatient",
  department: "",
  doctor: "",
  email: "",
  phone: "",
  address: "",
  emergencyName: "",
  emergencyRelationship: "",
  emergencyPhone: "",
  allergyInput: "",
  conditionInput: "",
  notes: "",
  insuranceProvider: "",
  insurancePolicy: "",
  insuranceValidThrough: "",
});

const PatientAdd = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm());
  const set = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  return (
    <>
      <Breadcrumb title="Add Patient" />
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        {/* ============ Header ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.patients} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Add New Patient</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Create a new patient record</p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-plus text-[9px]" />
            New Record
          </span>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">اطلاعات عمومی</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    نام و نام خانوادگی<span className="u-color-color-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Renee Foster"
                    className="w-full field-control"
                    value={form.fullName}
                    onChange={(event) => set("fullName", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    MRN
                  </label>
                  <input type="text" placeholder="Auto-generated" disabled className="w-full field-control opacity-60" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تاریخ تولد
                  </label>
                  <DatePicker value={form.dob} onChange={(_dates, dateStr) => set("dob", dateStr)} />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientAdd_1">
                    Gender
                  </label>
                  <Select
                    inputId="patientAdd_1"
                    options={[
                      { value: "Female", label: "Female" },
                      { value: "Male", label: "Male" },
                      { value: "Other", label: "Other" },
                    ]}
                    value={form.gender}
                    placeholder="Select gender"
                    onChange={(value) => set("gender", (value ?? ""))}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientAdd_2">
                    Blood Group
                  </label>
                  <Select
                    inputId="patientAdd_2"
                    options={[
                      { value: "O+", label: "O+" },
                      { value: "O-", label: "O-" },
                      { value: "A+", label: "A+" },
                      { value: "A-", label: "A-" },
                      { value: "B+", label: "B+" },
                      { value: "B-", label: "B-" },
                      { value: "AB+", label: "AB+" },
                      { value: "AB-", label: "AB-" },
                    ]}
                    value={form.bloodGroup}
                    placeholder="Select blood group"
                    onChange={(value) => set("bloodGroup", (value ?? ""))}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientAdd_3">
                    وضعیت
                  </label>
                  <Select
                    inputId="patientAdd_3"
                    options={[
                      { value: "Outpatient", label: "Outpatient" },
                      { value: "Admitted", label: "Admitted" },
                      { value: "Discharged", label: "Discharged" },
                      { value: "Critical", label: "Critical" },
                    ]}
                    value={form.status}
                    onChange={(value) => set("status", (value ?? ""))}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientAdd_4">
                    واحد
                  </label>
                  <Select
                    inputId="patientAdd_4"
                    options={[
                      ...PATIENT_DEPARTMENTS.map((department) => ({ value: department, label: department })),
                    ]}
                    value={form.department}
                    placeholder="Select department"
                    onChange={(value) => set("department", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientAdd_5">
                    Attending Doctor
                  </label>
                  <Select
                    inputId="patientAdd_5"
                    options={[
                      ...PATIENT_DOCTORS.map((doctor) => ({ value: doctor, label: doctor })),
                    ]}
                    value={form.doctor}
                    placeholder="Select doctor"
                    onChange={(value) => set("doctor", value ?? "")}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">اطلاعات تماس</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    placeholder="name@email.com"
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
                    placeholder="+1 (415) 555-0198"
                    className="w-full field-control"
                    value={form.phone}
                    onChange={(event) => set("phone", event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    آدرس
                  </label>
                  <input
                    type="text"
                    placeholder="Street, City, State"
                    className="w-full field-control"
                    value={form.address}
                    onChange={(event) => set("address", event.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">تماس اضطراری</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    نام
                  </label>
                  <input
                    type="text"
                    placeholder="Contact name"
                    className="w-full field-control"
                    value={form.emergencyName}
                    onChange={(event) => set("emergencyName", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    نسبت
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Spouse"
                    className="w-full field-control"
                    value={form.emergencyRelationship}
                    onChange={(event) => set("emergencyRelationship", event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تلفن
                  </label>
                  <input
                    type="text"
                    placeholder="+1 (415) 555-0173"
                    className="w-full field-control"
                    value={form.emergencyPhone}
                    onChange={(event) => set("emergencyPhone", event.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">Medical Information</h2>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Known Allergies
                </label>
                <div className="flex flex-wrap items-center gap-1.5 mt-1.5 p-2 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                  <input
                    type="text"
                    placeholder="Add allergy…"
                    className="flex-1 min-w-[100px] text-[12px] outline-none bg-transparent"
                    value={form.allergyInput}
                    onChange={(event) => set("allergyInput", event.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Chronic Conditions
                </label>
                <div className="flex flex-wrap items-center gap-1.5 mt-1.5 p-2 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
                  <input
                    type="text"
                    placeholder="Add condition…"
                    className="flex-1 min-w-[100px] text-[12px] outline-none bg-transparent"
                    value={form.conditionInput}
                    onChange={(event) => set("conditionInput", event.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  یادداشت‌ها
                </label>
                <textarea
                  rows={3}
                  placeholder="Any additional notes about the patient…"
                  className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={form.notes}
                  onChange={(event) => set("notes", event.target.value)}
                />
              </div>
            </div>
          </div>
          {/* ============ Insurance ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">بیمه</h2>
              <div className="space-y-3.5">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    ارائه‌دهنده
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. BlueCross BlueShield"
                    className="w-full field-control"
                    value={form.insuranceProvider}
                    onChange={(event) => set("insuranceProvider", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Policy Number
                  </label>
                  <input
                    type="text"
                    placeholder="Policy #"
                    className="w-full field-control"
                    value={form.insurancePolicy}
                    onChange={(event) => set("insurancePolicy", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Valid Through
                  </label>
                  <DatePicker
                    value={form.insuranceValidThrough}
                    onChange={(_dates, dateStr) => set("insuranceValidThrough", dateStr)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Profile Photo</h2>
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="size-20 rounded-full flex items-center justify-center u-background-surface-sunken">
                  <i className="icon-user text-[26px] u-color-text-tertiary" />
                </div>
                <button type="button" className="btn btn-outline !text-[12px] !py-1.5">
                  <i className="icon-upload text-[12px]" />
                  Upload Photo
                </button>
                <p className="text-[11px] u-color-text-tertiary">JPG or PNG, max 2MB</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* ============ Sticky Action Footer ============ */}
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-end gap-2 max-w-[1400px] mx-auto">
          <Link to={all_routes.patients} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => navigate(all_routes.patients)}>
            <i className="icon-check text-[13px]" />
            Save Patient
          </button>
        </div>
      </div>
    </>
  );
};

export default PatientAdd;
