import { useEffect, useId, useState, type DragEvent, type ReactNode } from "react";
import Modal from "../modal/Modal";

interface ImportModalProps {
  open: boolean;
  onClose: () => void;
  // What is being imported, e.g. "Orders" (the partial's ieEntity).
  entity: string;
  // Page-specific copy (Products writes its own dialog): the checkboxes, the start button, the
  // progress heading and note, and the done message.
  options?: { label: string; checked: boolean }[];
  startLabel?: string;
  progressTitle?: string;
  progressNote?: string;
  doneMessage?: ReactNode;
}

const DEFAULT_OPTIONS = [
  { label: "Skip duplicate entries", checked: true },
  { label: "Update existing records", checked: false },
  { label: "Notify me when import completes", checked: true },
];

type Step = "drop" | "progress" | "done";

// Generic import dialog: pick or drop a file, then a simulated progress bar, then "ورود اطلاعات تکمیل شد".
const ImportModal = ({
  open,
  onClose,
  entity,
  options = DEFAULT_OPTIONS,
  startLabel = "ورود اطلاعات",
  progressTitle = "در حال ورود اطلاعات…",
  progressNote = "Validating rows…",
  doneMessage = "Your file has been processed successfully.",
}: ImportModalProps) => {
  const id = useId();
  const [step, setStep] = useState<Step>("drop");
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [progress, setProgress] = useState(0);

  // Every time the dialog opens it starts again at the drop step (openImportModal).
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setStep("drop");
      setFileName(null);
      setProgress(0);
    }
  }

  // Random 8–30% steps every 220ms, then the done step 300ms after 100% (startImport).
  useEffect(() => {
    if (step !== "progress") return;
    if (progress >= 100) {
      const timer = setTimeout(() => setStep("done"), 300);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setProgress((value) => Math.min(100, value + Math.random() * 22 + 8)), 220);
    return () => clearTimeout(timer);
  }, [step, progress]);

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragOver(false);
    const file = event.dataTransfer.files[0];
    if (file) setFileName(file.name);
  };

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[460px] p-5" labelledBy={`${id}-title`}>
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          ورود {entity}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>

      {step === "drop" && (
        <div>
          <label
            className="flex flex-col items-center justify-center gap-2 p-8 rounded-xl cursor-pointer transition-colors border-2 border-dashed border-[var(--border-default)] bg-[var(--surface-sunken)]"
            style={dragOver ? { borderColor: "var(--color-primary-500)" } : undefined}
            onDragOver={(event) => {
              event.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <span className="grid place-items-center size-11 rounded-full bg-[var(--color-primary-100)] text-[var(--color-primary-700)]">
              <i className="icon-file-up text-[18px]" />
            </span>
            <span className="block text-[12.5px] font-semibold">فایل را اینجا بکشید و رها کنید</span>
            <span className="block text-[11.5px] text-[var(--text-tertiary)]">
              یا <span className="text-[var(--color-primary-600)] font-semibold">برای انتخاب فایل کلیک کنید</span>
            </span>
            <input
              type="file"
              className="hidden"
              accept=".csv,.xlsx,.json"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) setFileName(file.name);
              }}
            />
          </label>
          {fileName && (
            <p className="text-[12px] font-semibold mt-3 flex items-center gap-2">
              <i className="icon-file-check-2 text-[13px] text-[var(--color-success-600)]" />
              <span>{fileName}</span>
            </p>
          )}

          <div className="flex items-center justify-between mt-4">
            <p className="text-[11.5px] text-[var(--text-tertiary)]">پشتیبانی از CSV، XLSX و JSON · حداکثر ۱۰ مگابایت</p>
            <a
              href="#"
              className="text-[11.5px] font-semibold text-[var(--color-primary-600)]"
              onClick={(event) => event.preventDefault()}
            >
              دانلود قالب نمونه
            </a>
          </div>

          <div className="space-y-2 mt-4">
            {options.map((option) => (
              <label key={option.label} className="flex items-center gap-2 text-[12.5px] font-medium">
                <input
                  type="checkbox"
                  defaultChecked={option.checked}
                  className="size-4 rounded accent-[var(--color-primary-600)]"
                />
                {option.label}
              </label>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-5">
            <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px] flex-1"
              disabled={!fileName}
              onClick={() => setStep("progress")}
            >
              {startLabel}
            </button>
          </div>
        </div>
      )}

      {step === "progress" && (
        <div role="status">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[12.5px] font-semibold">{progressTitle}</p>
            <span className="text-[12px] font-semibold text-[var(--color-primary-600)]">{Math.round(progress).toLocaleString("fa-IR")}٪</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
            <div
              className="h-full rounded-full transition-all bg-[var(--color-primary-600)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[11.5px] mt-2 text-[var(--text-tertiary)]">{progressNote}</p>
        </div>
      )}

      {step === "done" && (
        <div className="flex flex-col items-center text-center py-2" role="status">
          <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success shadow-[0_4px_14px_-2px_color-mix(in_oklab,var(--color-success-500)_45%,transparent)]">
            <i className="icon-check text-[24px]" />
          </span>
          <p className="font-display font-bold text-[15px]">ورود اطلاعات تکمیل شد</p>
          <p className="text-[12.5px] mt-1 text-[var(--text-tertiary)]">{doneMessage}</p>
          <button type="button" className="btn btn-primary !text-[12.5px] w-full mt-5" onClick={onClose}>
            انجام‌شده
          </button>
        </div>
      )}
    </Modal>
  );
};

export default ImportModal;
