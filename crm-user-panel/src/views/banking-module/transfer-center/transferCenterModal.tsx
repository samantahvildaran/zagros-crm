import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState } from "react";
import Select from "../../../components/select/Select";
import Modal from "../../../components/modal/Modal";
import { SCHEDULED_TRANSFERS, type QuickSendPayee } from "./transferCenterData";

interface InternalTransferModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const InternalTransferModal = ({ open, onClose, onSubmit }: InternalTransferModalProps) => {
  const id = useId();
  const [from, setFrom] = useState("Operating Account · $842,600.00");
  const [to, setTo] = useState("Reserve Savings · $312,480.00");
  const [amount, setAmount] = useState("");
  const [memo, setMemo] = useState("");

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Internal Transfer
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="transferCenterModal_1">
            از
          </label>
          <Select
            inputId="transferCenterModal_1"
            options={[
              { value: "Operating Account · $842,600.00", label: "Operating Account · $842,600.00" },
              { value: "Reserve Savings · $312,480.00", label: "Reserve Savings · $312,480.00" },
              { value: "EUR Business Account · €98,240.00", label: "EUR Business Account · €98,240.00" },
            ]}
            value={from}
            onChange={(value) => setFrom(value ?? "")}
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="transferCenterModal_2">
            به
          </label>
          <Select
            inputId="transferCenterModal_2"
            options={[
              { value: "Reserve Savings · $312,480.00", label: "Reserve Savings · $312,480.00" },
              { value: "Operating Account · $842,600.00", label: "Operating Account · $842,600.00" },
              { value: "EUR Business Account · €98,240.00", label: "EUR Business Account · €98,240.00" },
            ]}
            value={to}
            onChange={(value) => setTo(value ?? "")}
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            مبلغ (ریال)
          </label>
          <div className="relative mt-1.5">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">ریال</span>
            <AmountInput
              placeholder="0.00"
              className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              value={amount}
              onValueChange={(rawValue) => setAmount(rawValue)}
            />
          </div>
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Memo (optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Monthly reserve top-up"
            className="w-full field-control"
            value={memo}
            onChange={(event) => setMemo(event.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onSubmit}>
          <i className="icon-repeat text-[13px]" />
          Transfer
        </button>
      </div>
    </Modal>
  );
};

interface ExternalTransferModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const ExternalTransferModal = ({ open, onClose, onSubmit }: ExternalTransferModalProps) => {
  const id = useId();
  const [beneficiary, setBeneficiary] = useState("Northstar Supplies · ···· 8842");
  const [amount, setAmount] = useState("");
  const [speed, setSpeed] = useState("Standard (1-2 days)");
  const [memo, setMemo] = useState("");
  const [saveFavorite, setSaveFavorite] = useState(false);

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[440px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          External Transfer
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="transferCenterModal_3">
            Beneficiary
          </label>
          <Select
            inputId="transferCenterModal_3"
            options={[
              { value: "Northstar Supplies · ···· 8842", label: "Northstar Supplies · ···· 8842" },
              { value: "Meridian Property Group · ···· 2201", label: "Meridian Property Group · ···· 2201" },
              { value: "Aria Payroll Services · ···· 5510", label: "Aria Payroll Services · ···· 5510" },
              { value: "+ Add new beneficiary…", label: "+ Add new beneficiary…" },
            ]}
            value={beneficiary}
            onChange={(value) => setBeneficiary(value ?? "")}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              مبلغ (ریال)
            </label>
            <div className="relative mt-1.5">
              <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">ریال</span>
              <AmountInput
                placeholder="0.00"
                className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={amount}
                onValueChange={(rawValue) => setAmount(rawValue)}
              />
            </div>
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="transferCenterModal_4">
              Speed
            </label>
            <Select
              inputId="transferCenterModal_4"
              options={[
                { value: "Standard (1-2 days)", label: "Standard (1-2 days)" },
                { value: "Same-day", label: "Same-day" },
                { value: "Wire (instant)", label: "Wire (instant)" },
              ]}
              value={speed}
              onChange={(value) => setSpeed(value ?? "")}
            />
          </div>
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Memo (optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Invoice #4471"
            className="w-full field-control"
            value={memo}
            onChange={(event) => setMemo(event.target.value)}
          />
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            className="size-4 rounded u-accent-color-color-primary-600"
            checked={saveFavorite}
            onChange={(event) => setSaveFavorite(event.target.checked)}
          />
          <span className="text-[12.5px] font-medium">Save as favorite payee</span>
        </label>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onSubmit}>
          <i className="icon-send-to-back text-[13px]" />
          Send Transfer
        </button>
      </div>
    </Modal>
  );
};

interface ScheduledTransferModalProps {
  open: boolean;
  onClose: () => void;
}

export const ScheduledTransferModal = ({ open, onClose }: ScheduledTransferModalProps) => {
  const id = useId();

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[460px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Scheduled Transfers
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-2 mb-4">
        {SCHEDULED_TRANSFERS.map((transfer) => (
          <div key={transfer.id} className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
            <div>
              <p className="text-[12.5px] font-semibold">{transfer.label}</p>
              <p className="text-[11px] u-color-text-tertiary">{transfer.cadence}</p>
            </div>
            <span className="text-[12.5px] font-semibold">{transfer.amount}</span>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px]" onClick={onClose}>
        <i className="icon-plus text-[13px]" />
        Schedule New Transfer
      </button>
    </Modal>
  );
};

interface BulkTransferModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const BulkTransferModal = ({ open, onClose, onSubmit }: BulkTransferModalProps) => {
  const id = useId();

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[440px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Bulk Transfer
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <label className="flex flex-col items-center justify-center gap-2 p-8 rounded-xl cursor-pointer transition-colors u-border-2px-dashed-border-default_background-surface-sunken">
        <span className="grid place-items-center size-11 rounded-full u-background-color-primary-100_color-color-primary-700">
          <i className="icon-file-up text-[18px]" />
        </span>
        <span className="block text-[12.5px] font-semibold">Drag &amp; drop a CSV here</span>
        <span className="block text-[11.5px] u-color-text-tertiary">
          or <span className="u-color-color-primary-600_font-weight-600">browse to upload</span>
        </span>
        <input type="file" className="hidden" accept=".csv" />
      </label>
      <div className="flex items-center justify-between mt-4">
        <p className="text-[11.5px] u-color-text-tertiary">payee, amount, memo columns · max 500 rows</p>
        <a
          href="#"
          className="text-[11.5px] font-semibold u-color-color-primary-600"
          onClick={(event) => event.preventDefault()}
        >
          Download template
        </a>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onSubmit}>
          <i className="icon-layers text-[13px]" />
          Review Batch
        </button>
      </div>
    </Modal>
  );
};

interface QuickSendModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  payee: QuickSendPayee | null;
}

export const QuickSendModal = ({ open, onClose, onSubmit, payee }: QuickSendModalProps) => {
  const id = useId();
  const [amount, setAmount] = useState("");

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[380px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Quick Send
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="flex items-center gap-2.5 p-2.5 rounded-lg mb-3 u-background-surface-sunken">
        <span className="icon-chip is-neutral size-9 shrink-0 text-[12px] font-bold">{payee?.initials}</span>
        <div className="min-w-0">
          <p className="text-[12.5px] font-semibold truncate">{payee?.name}</p>
          <p className="text-[11px] u-color-text-tertiary">{payee?.account}</p>
        </div>
      </div>
      <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
        مبلغ (ریال)
      </label>
      <div className="relative mt-1.5">
        <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">ریال</span>
        <AmountInput
          placeholder="0.00"
          className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
          value={amount}
          onValueChange={(rawValue) => setAmount(rawValue)}
        />
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onSubmit}>
          <i className="icon-send text-[13px]" />
          ارسال
        </button>
      </div>
    </Modal>
  );
};

interface TransferSuccessModalProps {
  open: boolean;
  onClose: () => void;
}

export const TransferSuccessModal = ({ open, onClose }: TransferSuccessModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
        <i className="icon-check text-[24px]" />
      </span>
      <p id={`${id}-title`} className="font-display font-bold text-[15px]">
        Transfer submitted
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Your transfer is being processed and will complete shortly.
      </p>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        انجام‌شده
      </button>
    </Modal>
  );
};
