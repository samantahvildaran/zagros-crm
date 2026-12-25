import { useId, useState } from "react";
import Modal from "../modal/Modal";

const FORMATS = [
  { value: "CSV", icon: "icon-file-text" },
  { value: "Excel", icon: "icon-sheet" },
  { value: "PDF", icon: "icon-file-type" },
  { value: "JSON", icon: "icon-braces" },
] as const;

type ExportFormat = (typeof FORMATS)[number]["value"];

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  // What is being exported, e.g. "Dashboard Report" (the partial's ieEntity).
  entity: string;
  // Number of selected rows for the "Selected rows only" scope.
  selectedCount?: number;
  // Page-specific copy (Products writes its own dialog): the first two scopes with their
  // counts, a Columns picker, and the exported file shown when done.
  scopes?: [{ label: string; count?: number }, { label: string; count?: number }];
  columns?: { label: string; checked: boolean }[];
  // e.g. { name: "products-export-2026-07-22", size: "42 KB" }; the extension follows the format.
  file?: { name: string; size: string };
}

const EXTENSIONS: Record<ExportFormat, string> = { CSV: "csv", Excel: "xlsx", PDF: "pdf", JSON: "json" };

// Generic export dialog.
const ExportModal = ({
  open,
  onClose,
  entity,
  selectedCount = 0,
  scopes = [{ label: "همه رکوردها" }, { label: "نمای فیلترشده فعلی" }],
  columns,
  file,
}: ExportModalProps) => {
  const id = useId();
  const [format, setFormat] = useState<ExportFormat>("CSV");
  const [done, setDone] = useState(false);

  // Every time the dialog opens it starts again at the form step.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setDone(false);
  }

  const scopeRows = [...scopes, { label: "فقط ردیف‌های انتخاب‌شده", count: selectedCount }];

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[440px] p-5" labelledBy={`${id}-title`}>
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          خروجی {entity}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>

      {!done ? (
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-[var(--text-tertiary)]">فرمت</p>
          <div className="grid grid-cols-4 gap-2 mb-4" role="radiogroup" aria-label="فرمت خروجی">
            {FORMATS.map((option) => {
              const active = option.value === format;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setFormat(option.value)}
                  className={`export-format-btn flex flex-col items-center gap-1.5 p-2.5 rounded-lg ${
                    active
                      ? "is-active bg-[var(--color-primary-600)] text-[#fff]"
                      : "bg-[var(--surface-sunken)] text-[var(--text-secondary)]"
                  }`}
                >
                  <i className={`${option.icon} text-[16px]`} />
                  <span className="text-[11px] font-semibold">{option.value}</span>
                </button>
              );
            })}
          </div>

          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-[var(--text-tertiary)]">محدودهٔ دسترسی</p>
          <div className="space-y-2 mb-4">
            {scopeRows.map((scope, index) => (
              <label
                key={scope.label}
                className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer bg-[var(--surface-sunken)]"
              >
                <input
                  type="radio"
                  name={`${id}-scope`}
                  defaultChecked={index === 0}
                  className="accent-[var(--color-primary-600)]"
                />
                {scope.label}
                {scope.count !== undefined && <span className="text-[var(--text-tertiary)]">({scope.count})</span>}
              </label>
            ))}
          </div>

          {columns && (
            <>
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-[var(--text-tertiary)]">ستون‌ها</p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {columns.map((column) => (
                  <label
                    key={column.label}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[var(--surface-sunken)]"
                  >
                    <input
                      type="checkbox"
                      defaultChecked={column.checked}
                      className="size-3.5 rounded accent-[var(--color-primary-600)]"
                    />
                    {column.label}
                  </label>
                ))}
              </div>
            </>
          )}

          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={() => setDone(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center py-4" role="status">
          <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success shadow-[0_4px_14px_-2px_color-mix(in_oklab,var(--color-success-500)_45%,transparent)]">
            <i className="icon-check text-[24px]" />
          </span>
          <p className="font-display font-bold text-[15px]">خروجی {format} آماده است</p>
          <p className="text-[12.5px] mt-1 text-[var(--text-tertiary)]">
            {file ? `${file.name}.${EXTENSIONS[format]} · ${file.size}` : "فایل برای دانلود آماده است."}
          </p>
          <div className="flex items-center gap-2 w-full mt-5">
            <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onClose}>
              بستن
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onClose}>
              <i className="icon-download text-[13px]" />
              دانلود فایل
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default ExportModal;
