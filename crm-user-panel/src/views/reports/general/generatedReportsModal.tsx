import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";
import type { GeneratedReport } from "./generatedReportsData";

interface ViewReportModalProps {
  report: GeneratedReport | null;
  onClose: () => void;
  onDownload: (report: GeneratedReport) => void;
}

export const ViewReportModal = ({
  report,
  onClose,
  onDownload,
}: ViewReportModalProps) => {
  const id = useId();
  // Keep the last report on screen while the dialog fades out.
  const [shown, setShown] = useState(report);
  if (report && report !== shown) setShown(report);

  return (
    <Modal
      open={!!report}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[560px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <span className="icon-chip is-primary size-9">
            <i className="icon-sparkles text-[16px]" />
          </span>
          <div>
            <h2 id={id} className="font-display font-bold text-[15px]">
              {shown?.name}
            </h2>
            <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
              {shown?.type} · {shown?.date}
            </p>
          </div>
        </div>
        <button
          type="button"
          className="header-icon-btn"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Key Insights
      </p>
      <div className="space-y-2 mb-2">
        {shown?.insights.map((insight) => (
          <div
            key={insight}
            className="flex items-start gap-2 p-2.5 rounded-lg text-[12.5px] u-background-surface-sunken"
          >
            <i className="icon-lightbulb text-[13px] mt-0.5 shrink-0 u-color-color-primary-500" />
            {insight}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1"
          onClick={onClose}
        >
          بستن
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={() => shown && onDownload(shown)}
        >
          <i className="icon-download text-[13px]" />
          دانلود
        </button>
      </div>
    </Modal>
  );
};

interface RenameReportModalProps {
  report: GeneratedReport | null;
  onClose: () => void;
  onSave: (report: GeneratedReport, newName: string) => void;
}

export const RenameReportModal = ({
  report,
  onClose,
  onSave,
}: RenameReportModalProps) => {
  const id = useId();
  const [shown, setShown] = useState(report);
  const [name, setName] = useState(report?.name ?? "");
  if (report && report !== shown) {
    setShown(report);
    setName(report.name);
  }

  return (
    <Modal
      open={!!report}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[420px] p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 id={id} className="font-display font-bold text-[15px]">
          Rename Report
        </h2>
        <button
          type="button"
          className="header-icon-btn"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
        Report Name
      </label>
      <input
        type="text"
        className="w-full field-control"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <div className="flex items-center gap-2 mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={() => shown && onSave(shown, name.trim() || shown.name)}
        >
          <i className="icon-check text-[13px]" />
          ذخیره
        </button>
      </div>
    </Modal>
  );
};

interface DeleteReportModalProps {
  report: GeneratedReport | null;
  onClose: () => void;
  onConfirm: (report: GeneratedReport) => void;
}

export const DeleteReportModal = ({
  report,
  onClose,
  onConfirm,
}: DeleteReportModalProps) => {
  const id = useId();
  const [shown, setShown] = useState(report);
  if (report && report !== shown) setShown(report);

  return (
    <Modal
      open={!!report}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-danger-100_color-color-danger-700">
        <i className="icon-trash-2 text-[18px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px] mb-1">
        Delete this report?
      </p>
      <p className="text-[12.5px] mb-4 u-color-text-tertiary">
        This will permanently remove <span className="font-semibold">{shown?.name}</span>. This
        action cannot be undone.
      </p>
      <div className="flex items-center gap-2 w-full">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 u-background-color-danger-600_color-fff"
          onClick={() => shown && onConfirm(shown)}
        >
          حذف
        </button>
      </div>
    </Modal>
  );
};
