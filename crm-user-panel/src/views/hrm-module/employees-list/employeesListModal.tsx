import { useState } from "react";
import DatePicker from "../../../components/date-picker/DatePicker";
import Drawer from "../../../components/drawer/Drawer";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import {
  EMPLOYMENT_TYPES,
  EMPTY_EMPLOYEE_FILTERS,
  type EmployeeFilters,
} from "./employeesData";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

export const EmployeesFilterDrawer = ({
  open,
  onClose,
  filters,
  onApply,
}: {
  open: boolean;
  onClose: () => void;
  filters: EmployeeFilters;
  onApply: (next: EmployeeFilters) => void;
}) => {
  // The drawer edits a draft; Apply commits it, Reset empties the draft.
  const [draft, setDraft] = useState(filters);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setDraft(filters);
  }

  return (
    <Drawer open={open} onClose={onClose} aria-label="Filter Employees">
      <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
        <h2 className="font-display font-bold text-[15px]">Filter Employees</h2>
        <button
          type="button"
          className="header-icon-btn"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[15px]" />
        </button>
      </div>
      <div className="p-4 space-y-4">
        <div>
          <label className={LABEL} htmlFor="empEmploymentType">
            نوع همکاری
          </label>
          <Select
            inputId="empEmploymentType"
            options={EMPLOYMENT_TYPES.map((value) => ({ value, label: value }))}
            value={draft.employmentType}
            onChange={(value) =>
              setDraft((current) => ({
                ...current,
                employmentType: value ?? EMPLOYMENT_TYPES[0],
              }))
            }
          />
        </div>
        <div>
          <p className={LABEL}>Join Date Range</p>
          <div className="flex items-center gap-2 mt-1.5">
            <DatePicker
              aria-label="Joined from"
              placeholder="dd-mm-yyyy"
              value={draft.joinedFrom || null}
              onChange={(_dates, dateStr) =>
                setDraft((current) => ({ ...current, joinedFrom: dateStr }))
              }
            />
            <DatePicker
              aria-label="Joined to"
              placeholder="dd-mm-yyyy"
              value={draft.joinedTo || null}
              onChange={(_dates, dateStr) =>
                setDraft((current) => ({ ...current, joinedTo: dateStr }))
              }
            />
          </div>
        </div>
      </div>
      <div className="p-4 border-t flex items-center gap-2 u-border-color-border-subtle">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1"
          onClick={() => setDraft(EMPTY_EMPLOYEE_FILTERS)}
        >
          بازنشانی
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={() => {
            onApply(draft);
            onClose();
          }}
        >
          اعمال
        </button>
      </div>
    </Drawer>
  );
};

export const DeleteEmployeeModal = ({
  title,
  onClose,
  onConfirm,
}: {
  // The dialog's heading; null keeps it closed.
  title: string | null;
  onClose: () => void;
  onConfirm: () => void;
}) => {
  // Keep the last title on screen while the dialog fades out.
  const [shown, setShown] = useState(title);
  if (title && title !== shown) setShown(title);

  return (
    <Modal
      open={!!title}
      onClose={onClose}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
        <i className="icon-triangle-alert text-[20px]" />
      </span>
      <p className="font-display font-bold text-[15px]">{shown}</p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        This will permanently remove their profile and access. This action
        cannot be undone.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
          onClick={onConfirm}
        >
          حذف
        </button>
      </div>
    </Modal>
  );
};
