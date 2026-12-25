import { useId, useState } from "react";
import Select from "../../../components/select/Select";
import Modal from "../../../components/modal/Modal";

interface AllergiesModalProps {
  open: boolean;
  onClose: () => void;
}

export const AllergiesModal = ({ open, onClose }: AllergiesModalProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 id={id} className="font-display font-bold text-[15px]">
          <i className="icon-alert-triangle text-[15px] me-1.5" />
          حساسیت‌ها
        </h3>
        <button type="button" className="header-icon-btn !size-8" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[13px]" />
        </button>
      </div>
      <div className="space-y-2.5">
        <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
          <span className="icon-chip is-danger size-8 shrink-0">
            <i className="icon-alert-triangle text-[14px]" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold">Penicillin</p>
            <p className="text-[11px] u-color-text-tertiary">Severe · Hives and difficulty breathing</p>
          </div>
        </div>
      </div>
      <button type="button" className="btn btn-outline w-full justify-center !text-[12.5px] mt-4" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};

const DOCUMENTS = [
  { name: "Lipid Panel Report", date: "Jan 14, 2026" },
  { name: "Chest X-Ray Imaging", date: "Mar 3, 2026" },
  { name: "Admission Consent Form", date: "Mar 3, 2026" },
];

interface DocumentsModalProps {
  open: boolean;
  onClose: () => void;
}

export const DocumentsModal = ({ open, onClose }: DocumentsModalProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 id={id} className="font-display font-bold text-[15px]">
          <i className="icon-folder text-[15px] me-1.5" />
          اسناد
        </h3>
        <button type="button" className="header-icon-btn !size-8" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[13px]" />
        </button>
      </div>
      <div className="space-y-2.5">
        {DOCUMENTS.map((document) => (
          <div key={document.name} className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
            <div className="flex items-center gap-2.5">
              <span className="icon-chip is-info size-8 shrink-0">
                <i className="icon-file-text text-[14px]" />
              </span>
              <div>
                <p className="text-[12.5px] font-semibold">{document.name}</p>
                <p className="text-[11px] u-color-text-tertiary">{document.date}</p>
              </div>
            </div>
            <button type="button" className="header-icon-btn !size-8" aria-label="دانلود">
              <i className="icon-download text-[13px]" />
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn-outline w-full justify-center !text-[12.5px] mt-4" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};

export interface PrescriptionForm {
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  checkAllergyInteractions: boolean;
}

const emptyPrescription = (): PrescriptionForm => ({
  medication: "",
  dosage: "",
  frequency: "Once daily",
  duration: "",
  checkAllergyInteractions: true,
});

interface PrescriptionModalProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
}

export const PrescriptionModal = ({ open, onClose, onSave }: PrescriptionModalProps) => {
  const id = useId();
  const [form, setForm] = useState<PrescriptionForm>(emptyPrescription());
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setForm(emptyPrescription());
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={id} className="font-display font-bold text-[15px]">
          New Prescription
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Medication
          </label>
          <input
            type="text"
            placeholder="e.g. Amlodipine 5mg"
            className="w-full field-control"
            value={form.medication}
            onChange={(event) => setForm({ ...form, medication: event.target.value })}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              Dosage
            </label>
            <input
              type="text"
              placeholder="1 tablet"
              className="w-full field-control"
              value={form.dosage}
              onChange={(event) => setForm({ ...form, dosage: event.target.value })}
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="patientProfileModal_1">
              Frequency
            </label>
            <Select
              inputId="patientProfileModal_1"
              options={[
                { value: "Once daily", label: "Once daily" },
                { value: "Twice daily", label: "Twice daily" },
                { value: "Three times daily", label: "Three times daily" },
                { value: "As needed", label: "As needed" },
              ]}
              value={form.frequency}
              onChange={(value) => setForm({ ...form, frequency: (value ?? "") })}
            />
          </div>
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            مدت
          </label>
          <input
            type="text"
            placeholder="e.g. 30 days"
            className="w-full field-control"
            value={form.duration}
            onChange={(event) => setForm({ ...form, duration: event.target.value })}
          />
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            className="size-4 rounded u-accent-color-color-primary-600"
            checked={form.checkAllergyInteractions}
            onChange={(event) => setForm({ ...form, checkAllergyInteractions: event.target.checked })}
          />
          <span className="text-[12.5px] font-medium">Check for allergy interactions before saving</span>
        </label>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onSave}>
          <i className="icon-clipboard-list text-[13px]" />
          Save Prescription
        </button>
      </div>
    </Modal>
  );
};

interface DischargeModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  patientName: string;
  mrn: string;
  department: string;
}

export const DischargeModal = ({ open, onClose, onConfirm, patientName, mrn, department }: DischargeModalProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
        <i className="icon-triangle-alert text-[20px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Discharge this patient?
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        This will discharge {patientName} ({mrn}) from {department} and close the current admission. This action
        cannot be undone.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onClose}>
          Keep Admitted
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
          onClick={onConfirm}
        >
          Discharge
        </button>
      </div>
    </Modal>
  );
};
