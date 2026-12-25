import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { LOG_STATUSES, type CommLog, type LogStatus } from "./callsEmailsData";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const STATUS_OPTIONS = LOG_STATUSES.map((value) => ({ value, label: value }));

interface EditLogModalProps {
  log: CommLog | null;
  onClose: () => void;
  onSave: (id: string, patch: { status: LogStatus; notes: string }) => void;
}

// Edit Log: the log's status and notes. Open it by passing the log; pass null to close.
export const EditLogModal = ({ log, onClose, onSave }: EditLogModalProps) => {
  const id = useId();
  const [status, setStatus] = useState<LogStatus>("Completed");
  const [notes, setNotes] = useState("");
  // Keep the last log on screen while the dialog fades out; every opening starts from the log.
  const [shown, setShown] = useState<CommLog | null>(null);
  const [wasOpen, setWasOpen] = useState(false);
  if (!!log !== wasOpen) {
    setWasOpen(!!log);
    if (log) {
      setShown(log);
      setStatus(log.status);
      setNotes(log.notes);
    }
  }

  const save = () => {
    if (!shown) return;
    onSave(shown.id, { status, notes: notes.trim() });
    onClose();
  };

  return (
    <Modal open={!!log} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[440px] p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            Edit Log
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            {shown?.name} · {shown?.subject}
          </p>
        </div>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3.5">
        <div>
          <label className={LABEL} htmlFor={`${id}-status`}>
            وضعیت
          </label>
          <Select
            inputId={`${id}-status`}
            options={STATUS_OPTIONS}
            value={status}
            onChange={(next) => setStatus((next as LogStatus) ?? status)}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-notes`}>
            یادداشت‌ها
          </label>
          <textarea
            id={`${id}-notes`}
            rows={5}
            placeholder="Add notes about this call or email…"
            className="w-full p-3 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={save}>
          ذخیره تغییرات
        </button>
      </div>
    </Modal>
  );
};
