import { useState } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

const MERGE_TABLES = ["T9", "T10"];

const TRANSFER_TARGETS = [
  "T9 — Free",
  "T2 — Free",
  "T5 — Free",
  "T10 — Free",
  "T14 — Free",
  "T17 — Free",
];

interface OverlayProps {
  open: boolean;
  onClose: () => void;
}

export const QrMenuModal = ({ open, onClose }: OverlayProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[360px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">QR Menu</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="text-center">
      <div className="rounded-lg p-8 mx-auto max-w-[200px] grid place-items-center u-background-surface-sunken">
        <i className="icon-qr-code text-[64px] u-color-text-primary" />
      </div>
      <p className="text-[13px] font-semibold mt-4">Table 9 QR Code</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
        Scans link to app.dreamsadmin.com/menu/t9
      </p>
      <div className="flex items-center justify-center gap-2 mt-4">
        <button type="button" className="btn btn-outline !text-[12px]">
          <i className="icon-download text-[12px]" />
          دانلود
        </button>
        <button type="button" className="btn btn-outline !text-[12px]">
          <i className="icon-file-text text-[12px]" />
          چاپ
        </button>
      </div>
    </div>
  </Modal>
);

export const MergeTablesModal = ({
  open,
  onClose,
  onConfirm,
}: OverlayProps & { onConfirm: () => void }) => {
  const [picked, setPicked] = useState(MERGE_TABLES);
  const togglePicked = (table: string) =>
    setPicked((current) =>
      current.includes(table)
        ? current.filter((entry) => entry !== table)
        : [...current, table],
    );

  return (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[440px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Merge Tables</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <p className="text-[11.5px] mb-3 u-color-text-tertiary">
      Select two free tables to combine for a larger party.
    </p>
    <div className="grid grid-cols-2 gap-3 mb-4">
      {MERGE_TABLES.map((table) => (
        <button
          key={table}
          type="button"
          className={`merge-table-btn${picked.includes(table) ? " is-active" : ""} p-3 rounded-lg text-center u-background-color-primary-50_border-1-5px-solid-color-primary`}
          onClick={() => togglePicked(table)}
        >
          <span className="block text-[12.5px] font-semibold">{table}</span>
        </button>
      ))}
    </div>
    <div className="flex items-center gap-2 p-3 rounded-lg text-[12.5px] mb-4 u-background-color-info-50_color-color-info-700">
      <i className="icon-info text-[13px]" />
      Merged capacity: 8 guests
    </div>
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        onClick={onConfirm}
        className="btn btn-primary !text-[12.5px] flex-1"
      >
        <i className="icon-merge text-[13px]" />
        Confirm Merge
      </button>
    </div>
  </Modal>
  );
};

export const TransferTableModal = ({
  open,
  onClose,
  onConfirm,
}: OverlayProps & { onConfirm: (target: string) => void }) => {
  const [target, setTarget] = useState(TRANSFER_TARGETS[0]);

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[460px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[15px]">
          Transfer Table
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
      <p className="text-[11.5px] mb-3 u-color-text-tertiary">
        Move an order to a different table.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="py-2 px-2.5 rounded-lg text-[12.5px] u-background-surface-sunken_border-1px-solid-border-subtle">
          T8 · Occupied
        </div>
        <i className="icon-arrow-right text-[16px] hidden sm:block u-color-text-tertiary" />
        <Select
        inputId="transferTargetTable"
        options={TRANSFER_TARGETS.map((value) => ({ value, label: value }))}
        value={target}
        onChange={(value) => setTarget(value ?? TRANSFER_TARGETS[0])}
      />
      </div>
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
          onClick={() => onConfirm(target)}
          className="btn btn-primary !text-[12.5px] flex-1"
        >
          <i className="icon-arrow-right-left text-[13px]" />
          Confirm Transfer
        </button>
      </div>
    </Modal>
  );
};
