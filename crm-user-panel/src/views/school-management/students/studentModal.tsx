import { useState, type ReactNode } from "react";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { STUDENT_GRADE_SECTIONS } from "./studentsData";

const GRADE_SECTION_OPTIONS = STUDENT_GRADE_SECTIONS.map((value) => ({ value, label: value }));

export interface EnrollStudentValues {
  fullName: string;
  rollNumber: string;
  gradeSection: string;
  guardianName: string;
  guardianPhone: string;
  email: string;
}

const emptyEnrollForm = (): EnrollStudentValues => ({
  fullName: "",
  rollNumber: "",
  gradeSection: STUDENT_GRADE_SECTIONS[0],
  guardianName: "",
  guardianPhone: "",
  email: "",
});

interface EnrollStudentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: EnrollStudentValues) => void;
}

export const EnrollStudentModal = ({ open, onClose, onSubmit }: EnrollStudentModalProps) => {
  const [values, setValues] = useState(emptyEnrollForm());
  const [showErrors, setShowErrors] = useState(false);
  const set = <K extends keyof EnrollStudentValues>(key: K, value: EnrollStudentValues[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  const missing = !values.fullName.trim() || !values.rollNumber.trim() || !values.guardianName.trim() || !values.email.trim();

  const submit = () => {
    if (missing) {
      setShowErrors(true);
      return;
    }
    onSubmit(values);
    setShowErrors(false);
    setValues(emptyEnrollForm());
  };

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[560px] p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="font-display font-bold text-[15px]">Enroll Student</p>
        <button type="button" className="header-icon-btn !size-7" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[13px]" />
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            نام و نام خانوادگی<span className="u-color-color-danger-600">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Emma Whitfield"
            className={`w-full field-control${showErrors && !values.fullName.trim() ? " !border-danger-500" : ""}`}
            value={values.fullName}
            onChange={(event) => set("fullName", event.target.value)}
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Roll Number <span className="u-color-color-danger-600">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. 4821"
            className={`w-full field-control${showErrors && !values.rollNumber.trim() ? " !border-danger-500" : ""}`}
            value={values.rollNumber}
            onChange={(event) => set("rollNumber", event.target.value)}
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Grade &amp; Section
          </label>
          <Select
            aria-label="Grade & Section"
            options={GRADE_SECTION_OPTIONS}
            value={values.gradeSection}
            onChange={(value) => set("gradeSection", value ?? STUDENT_GRADE_SECTIONS[0])}
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Guardian Name <span className="u-color-color-danger-600">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Marcus Whitfield"
            className={`w-full field-control${showErrors && !values.guardianName.trim() ? " !border-danger-500" : ""}`}
            value={values.guardianName}
            onChange={(event) => set("guardianName", event.target.value)}
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Guardian Phone
          </label>
          <input
            type="text"
            placeholder="+1 (555) 000-0000"
            className="w-full field-control"
            value={values.guardianPhone}
            onChange={(event) => set("guardianPhone", event.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            ایمیل<span className="u-color-color-danger-600">*</span>
          </label>
          <input
            type="email"
            placeholder="name@school.com"
            className={`w-full field-control${showErrors && !values.email.trim() ? " !border-danger-500" : ""}`}
            value={values.email}
            onChange={(event) => set("email", event.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px]" onClick={submit}>
          <i className="icon-check text-[13px]" />
          Enroll Student
        </button>
      </div>
    </Modal>
  );
};

interface EnrollSuccessModalProps {
  open: boolean;
  onClose: () => void;
  message: string;
}

export const EnrollSuccessModal = ({ open, onClose, message }: EnrollSuccessModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center">
    <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-success-100_color-color-success-700">
      <i className="icon-check text-[18px]" />
    </span>
    <p className="font-display font-bold text-[15px]">Student enrolled</p>
    <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{message}</p>
    <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
      انجام‌شده
    </button>
  </Modal>
);

const InfoPanelHeader = ({ title, onClose, actions }: { title: string; onClose: () => void; actions?: ReactNode }) => (
  <div className="flex justify-between items-center py-3 px-4 border-b border-color-subtle">
    <h3 className="font-display font-bold text-[14px]">{title}</h3>
    <div className="flex items-center gap-2">
      {actions}
      <button
        type="button"
        className="size-8 inline-flex justify-center items-center rounded-full hover:bg-danger hover:text-white"
        aria-label="بستن"
        onClick={onClose}
      >
        <i className="icon-x text-[15px]" />
      </button>
    </div>
  </div>
);

interface PanelModalProps {
  open: boolean;
  onClose: () => void;
}

export const ParentInfoModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} panelClassName="surface-card !bg-white shadow-xl" dialogClassName="!max-w-lg">
    <InfoPanelHeader title="Parent / Guardian Information" onClose={onClose} />
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <div className="flex items-center gap-3 mb-3">
          <ImageWithBasePath src="assets/img/avatar/avatar-15.jpg" className="size-10 rounded-full" alt="Diane Whitfield profile photo" />
          <div>
            <p className="text-[13px] font-semibold">Diane Whitfield</p>
            <p className="text-[11px] u-color-text-tertiary">Mother · Primary Contact</p>
          </div>
        </div>
        <div className="space-y-1.5 text-[12.5px]">
          <p className="u-color-text-tertiary">diane.w@example.com</p>
          <p className="u-color-text-tertiary">+1 (415) 555-0192</p>
        </div>
      </div>
      <div>
        <div className="flex items-center gap-3 mb-3">
          <ImageWithBasePath src="assets/img/avatar/avatar-05.jpg" className="size-10 rounded-full" alt="Robert Whitfield profile photo" />
          <div>
            <p className="text-[13px] font-semibold">Robert Whitfield</p>
            <p className="text-[11px] u-color-text-tertiary">Father</p>
          </div>
        </div>
        <div className="space-y-1.5 text-[12.5px]">
          <p className="u-color-text-tertiary">robert.w@example.com</p>
          <p className="u-color-text-tertiary">+1 (415) 555-0187</p>
        </div>
      </div>
    </div>
  </Modal>
);

export const MedicalInfoModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} panelClassName="surface-card !bg-white shadow-xl" dialogClassName="!max-w-lg">
    <InfoPanelHeader title="Medical Information — Confidential" onClose={onClose} />
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2 p-3 rounded-lg text-[12.5px] u-background-color-danger-50_color-color-danger-700">
        <i className="icon-triangle-alert text-[14px]" />
        Severe peanut allergy — carries EpiPen at all times
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div>
          <p className="text-[11px] u-color-text-tertiary">Blood Type</p>
          <p className="text-[13px] font-semibold mt-0.5">O+</p>
        </div>
        <div>
          <p className="text-[11px] u-color-text-tertiary">حساسیت‌ها</p>
          <p className="text-[13px] font-semibold mt-0.5">Peanuts (severe)</p>
        </div>
        <div>
          <p className="text-[11px] u-color-text-tertiary">Conditions</p>
          <p className="text-[13px] font-semibold mt-0.5">None on file</p>
        </div>
        <div>
          <p className="text-[11px] u-color-text-tertiary">Immunizations</p>
          <p className="text-[13px] font-semibold mt-0.5 u-color-color-success-600">Up to date</p>
        </div>
        <div>
          <p className="text-[11px] u-color-text-tertiary">تماس اضطراری</p>
          <p className="text-[13px] font-semibold mt-0.5">Diane Whitfield</p>
        </div>
      </div>
    </div>
  </Modal>
);

export const DocumentsModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} panelClassName="surface-card !bg-white shadow-xl" dialogClassName="!max-w-lg">
    <InfoPanelHeader
      title="اسناد"
      onClose={onClose}
      actions={
        <button type="button" className="btn btn-primary !text-[11.5px] !py-1.5">
          <i className="icon-upload text-[12px]" />
          بارگذاری
        </button>
      }
    />
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="surface-card p-4">
        <span className="icon-chip is-danger size-10">
          <i className="icon-file-text text-[17px]" />
        </span>
        <p className="text-[12.5px] font-semibold mt-3">Birth_Certificate.pdf</p>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">420 KB</p>
      </div>
      <div className="surface-card p-4">
        <span className="icon-chip is-success size-10">
          <i className="icon-file-spreadsheet text-[17px]" />
        </span>
        <p className="text-[12.5px] font-semibold mt-3">Previous_Transcript.pdf</p>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">86 KB</p>
      </div>
    </div>
  </Modal>
);

interface DisciplineModalProps extends PanelModalProps {
  onLogIncident: () => void;
}

export const DisciplineModal = ({ open, onClose, onLogIncident }: DisciplineModalProps) => (
  <Modal open={open} onClose={onClose} panelClassName="surface-card !bg-white shadow-xl" dialogClassName="!max-w-md">
    <InfoPanelHeader
      title="Discipline Record"
      onClose={onClose}
      actions={
        <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5" onClick={onLogIncident}>
          <i className="icon-plus text-[12px]" />
          Log Incident
        </button>
      }
    />
    <div className="p-6 text-center">
      <span className="grid place-items-center size-12 rounded-full mx-auto u-background-color-success-50_color-color-success-600">
        <i className="icon-check-circle-2 text-[22px]" />
      </span>
      <p className="text-[13px] font-semibold mt-3">No Disciplinary Incidents</p>
      <p className="text-[12px] mt-1 u-color-text-tertiary">Clean record for the current academic year</p>
    </div>
  </Modal>
);

export const ClubsModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} panelClassName="surface-card !bg-white shadow-xl" dialogClassName="!max-w-lg">
    <InfoPanelHeader title="Clubs & Activities" onClose={onClose} />
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="surface-card p-4">
        <span className="icon-chip is-primary size-9">
          <i className="icon-users-round text-[16px]" />
        </span>
        <p className="text-[13px] font-semibold mt-3">Debate Club</p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">Member since Sep 2024 · Vice President</p>
      </div>
      <div className="surface-card p-4">
        <span className="icon-chip is-success size-9">
          <i className="icon-users-round text-[16px]" />
        </span>
        <p className="text-[13px] font-semibold mt-3">Varsity Swim Team</p>
        <p className="text-[11.5px] mt-1 u-color-text-tertiary">Member since Jan 2025</p>
      </div>
    </div>
  </Modal>
);
