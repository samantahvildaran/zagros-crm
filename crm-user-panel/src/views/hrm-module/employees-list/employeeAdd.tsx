import AmountInput from "../../../components/amount-input/AmountInput";
import { useRef, useState } from "react";
import { useWizard } from "../../../hooks/useWizard";
import {
  EmployeeCreatedModal,
  EmployeeDraftSavedModal,
} from "./employeeAddModal";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";



type FieldKey = (typeof REVIEW_FIELDS)[number]["key"];

const REVIEW_FIELDS = [
  { key: "fullName", label: "Full Name", placeholder: "Jordan Blake" },
  { key: "email", label: "Email", placeholder: "jordan.blake@dreamserp.com" },
  { key: "phone", label: "Phone", placeholder: "+1 (512) 555-0132" },
  { key: "dateOfBirth", label: "Date of Birth", placeholder: "" },
  { key: "department", label: "Department", placeholder: "" },
  { key: "roleTitle", label: "Role Title", placeholder: "Senior Frontend Engineer" },
  { key: "manager", label: "Manager", placeholder: "" },
  { key: "joinDate", label: "Join Date", placeholder: "" },
  { key: "contactName", label: "Contact Name", placeholder: "Maya Blake" },
  { key: "relationship", label: "Relationship", placeholder: "Spouse" },
  { key: "employmentType", label: "Employment Type", placeholder: "" },
  { key: "annualSalary", label: "Annual Salary", placeholder: "$96,000" },
  { key: "payFrequency", label: "Pay Frequency", placeholder: "Monthly" },
  { key: "benefitsPlan", label: "Benefits Plan", placeholder: "Standard" },
] as const;

const INITIAL_FIELDS: Record<FieldKey, string> = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  department: "Engineering",
  roleTitle: "",
  manager: "Alex Turner",
  joinDate: "",
  contactName: "",
  relationship: "",
  employmentType: "Full-time",
  annualSalary: "",
  payFrequency: "Monthly",
  benefitsPlan: "Standard",
};

const EmployeeAdd = () => {
  const [createdOpen, setCreatedOpen] = useState(false);
  const wizard = useWizard(3, () => setCreatedOpen(true));
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [files, setFiles] = useState<string[]>([]);
  const [draftOpen, setDraftOpen] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const setField = (key: FieldKey, value: string) =>
    setFields((current) => ({ ...current, [key]: value }));

  return (
    <>
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link
            to={all_routes.employeesList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Add Employee</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Onboard a new team member
            </p>
          </div>
        </div>
        <div className="surface-card p-4 lg:p-5 mb-5">
          <div className="flex items-start">
            <div className="flex flex-col items-center shrink-0 u-width-64px">
              <span
                className={`grid place-items-center size-9 rounded-full text-[13px] font-bold transition-all duration-300 ${
                  wizard.step >= 1
                    ? "employee-step-dot-active"
                    : "u-background-surface-sunken_color-text-tertiary"
                }`}
              >
                <i className="icon-user-round text-[15px]" />
              </span>
              <span
                className={`text-[11.5px] font-semibold mt-2 text-center transition-colors duration-300 ${
                  wizard.step === 1
                    ? "u-color-color-primary-600"
                    : "u-color-text-tertiary"
                }`}
              >
                جزئیات
              </span>
            </div>
            <div
              className={`flex-1 h-1 rounded-full mx-1 mt-4.5 transition-colors duration-500 ${
                wizard.step > 1
                  ? "u-background-color-primary-600"
                  : "u-background-surface-sunken"
              }`}
            />
            <div className="flex flex-col items-center shrink-0 w-[96px]">
              <span
                className={`grid place-items-center size-9 rounded-full text-[13px] font-bold transition-all duration-300 ${
                  wizard.step >= 2
                    ? "employee-step-dot-active"
                    : "u-background-surface-sunken_color-text-tertiary"
                }`}
              >
                2
              </span>
              <span
                className={`text-[11.5px] font-semibold mt-2 text-center transition-colors duration-300 ${
                  wizard.step === 2
                    ? "u-color-color-primary-600"
                    : "u-color-text-tertiary"
                }`}
              >
                Compensation &amp; Documents
              </span>
            </div>
            <div
              className={`flex-1 h-1 rounded-full mx-1 mt-4.5 transition-colors duration-500 ${
                wizard.step > 2
                  ? "u-background-color-primary-600"
                  : "u-background-surface-sunken"
              }`}
            />
            <div className="flex flex-col items-center shrink-0 u-width-64px">
              <span
                className={`grid place-items-center size-9 rounded-full text-[13px] font-bold transition-all duration-300 ${
                  wizard.step >= 3
                    ? "employee-step-dot-active"
                    : "u-background-surface-sunken_color-text-tertiary"
                }`}
              >
                3
              </span>
              <span
                className={`text-[11.5px] font-semibold mt-2 text-center transition-colors duration-300 ${
                  wizard.step === 3
                    ? "u-color-color-primary-600"
                    : "u-color-text-tertiary"
                }`}
              >
                بررسی
              </span>
            </div>
          </div>
        </div>
        <form className="space-y-4">
          <div className="space-y-4" hidden={wizard.step !== 1}>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Personal Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    نام و نام خانوادگی
                  </label>
                  <input
                    type="text"
                    placeholder="Jordan Blake"
                    value={fields.fullName}
                    onChange={(event) => setField("fullName", event.target.value)}
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    placeholder="jordan.blake@dreamserp.com"
                    value={fields.email}
                    onChange={(event) => setField("email", event.target.value)}
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تلفن
                  </label>
                  <input
                    type="text"
                    placeholder="+1 (512) 555-0132"
                    value={fields.phone}
                    onChange={(event) => setField("phone", event.target.value)}
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تاریخ تولد
                  </label>
                  <DatePicker value={fields.dateOfBirth || null}
                  onChange={(_dates, dateStr) => setField("dateOfBirth", dateStr)}
                />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Employment Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeslist_employeeAdd_1">
                    واحد
                  </label>
                  <Select
                    inputId="employeeslist_employeeAdd_1"
                    options={[
                      { value: "Engineering", label: "Engineering" },
                      { value: "Design", label: "Design" },
                      { value: "Sales", label: "Sales" },
                      { value: "HR", label: "HR" },
                    ]}
                    value={fields.department}
                    onChange={(value) => setField("department", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Role Title
                  </label>
                  <input
                    type="text"
                    placeholder="Senior Frontend Engineer"
                    value={fields.roleTitle}
                    onChange={(event) => setField("roleTitle", event.target.value)}
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeslist_employeeAdd_2">
                    مدیر
                  </label>
                  <Select
                    inputId="employeeslist_employeeAdd_2"
                    options={[
                      { value: "Alex Turner", label: "Alex Turner" },
                      { value: "Sofia Reyes", label: "Sofia Reyes" },
                    ]}
                    value={fields.manager}
                    onChange={(value) => setField("manager", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Join Date
                  </label>
                  <DatePicker value={fields.joinDate || null}
                  onChange={(_dates, dateStr) => setField("joinDate", dateStr)}
                />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                تماس اضطراری
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    placeholder="Maya Blake"
                    value={fields.contactName}
                    onChange={(event) => setField("contactName", event.target.value)}
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    نسبت
                  </label>
                  <input
                    type="text"
                    placeholder="Spouse"
                    value={fields.relationship}
                    onChange={(event) => setField("relationship", event.target.value)}
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4" hidden={wizard.step !== 2}>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Compensation
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeslist_employeeAdd_3">
                    نوع همکاری
                  </label>
                  <Select
                    inputId="employeeslist_employeeAdd_3"
                    options={[
                      { value: "Full-time", label: "Full-time" },
                      { value: "Part-time", label: "Part-time" },
                      { value: "Contract", label: "Contract" },
                    ]}
                    value={fields.employmentType}
                    onChange={(value) => setField("employmentType", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Annual Salary (ریال)
                  </label>
                  <AmountInput
                    placeholder="$96,000"
                    value={fields.annualSalary}
                    onValueChange={(rawValue) => setField("annualSalary", rawValue)}
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeslist_employeeAdd_4">
                    Pay Frequency
                  </label>
                  <Select
                    inputId="employeeslist_employeeAdd_4"
                    options={[
                      { value: "Monthly", label: "Monthly" },
                      { value: "Bi-weekly", label: "Bi-weekly" },
                    ]}
                    value={fields.payFrequency}
                    onChange={(value) => setField("payFrequency", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="employeeslist_employeeAdd_5">
                    Benefits Plan
                  </label>
                  <Select
                    inputId="employeeslist_employeeAdd_5"
                    options={[
                      { value: "Standard", label: "Standard" },
                      { value: "Premium", label: "Premium" },
                      { value: "None", label: "None" },
                    ]}
                    value={fields.benefitsPlan}
                    onChange={(value) => setField("benefitsPlan", value ?? "")}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                اسناد
              </h2>
              <div
                onClick={() => fileInput.current?.click()}
                className="rounded-lg border-2 border-dashed p-6 text-center cursor-pointer u-border-color-border-default"
              >
                <i className="icon-upload-cloud text-[24px] u-color-text-tertiary" />
                <p className="text-[12.5px] font-semibold mt-2">
                  Drop offer letter, ID proof or resume
                </p>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  PDF, JPG, PNG up to 10MB
                </p>
                <input
                  ref={fileInput}
                  onChange={(event) =>
                    setFiles((current) => [
                      ...current,
                      ...Array.from(event.target.files ?? []).map(
                        (file) => file.name,
                      ),
                    ])
                  }
                  type="file"
                  multiple
                  className="hidden"
                />
              </div>
              <div className="space-y-2 mt-3">
                {files.map((name) => (
                  <div
                    key={name}
                    className="flex items-center justify-between p-2.5 rounded-lg text-[12px] u-background-surface-sunken"
                  >
                    <span className="inline-flex items-center gap-2">
                      <i className="icon-file-text text-[13px]" />
                      {name}
                    </span>
                    <i className="icon-check text-[13px] u-color-color-success-600" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-4" hidden={wizard.step !== 3}>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Review &amp; Confirm
              </h2>
              <div className="space-y-2 text-[12.5px]">
                {REVIEW_FIELDS.map(({ key, label, placeholder }) => (
                  <div
                    key={key}
                    className="flex items-center justify-between py-2 border-b u-border-color-border-subtle"
                  >
                    <span className="u-color-text-tertiary">{label}</span>
                    <span className="font-semibold">
                      {fields[key] || placeholder || "\u2014"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </form>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            style={{ visibility: wizard.isFirst ? "hidden" : "visible" }}
            onClick={wizard.back}
          >
            بازگشت
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDraftOpen(true)}
            >
              ذخیره پیش‌نویس
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={wizard.next}
            >
              {wizard.isLast ? (
                <>
                  Submit
                  <i className="icon-check text-[13px]" />
                </>
              ) : (
                <>
                  ادامه
                  <i className="icon-arrow-right text-[13px]" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      <EmployeeDraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
      />
      <EmployeeCreatedModal
        open={createdOpen}
        onClose={() => setCreatedOpen(false)}
      />
    </>
  );
};

export default EmployeeAdd;
