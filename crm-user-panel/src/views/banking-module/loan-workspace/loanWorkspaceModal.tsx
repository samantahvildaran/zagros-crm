import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState } from "react";
import Select from "../../../components/select/Select";
import Modal from "../../../components/modal/Modal";
import { EMI_UPCOMING_PAYMENTS } from "./loanWorkspaceData";

interface EmiCalendarModalProps {
  open: boolean;
  onClose: () => void;
}

export const EmiCalendarModal = ({ open, onClose }: EmiCalendarModalProps) => {
  const id = useId();

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Upcoming EMI Payments
        </h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-2">
        {EMI_UPCOMING_PAYMENTS.map((payment) => (
          <div
            key={payment.id}
            className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken"
          >
            <div>
              <p className="text-[12.5px] font-semibold">{payment.date}</p>
              <p className="text-[11px] u-color-text-tertiary">{payment.paymentNumber}</p>
            </div>
            <span className="font-semibold text-[12.5px]">{payment.amount}</span>
          </div>
        ))}
      </div>
    </Modal>
  );
};

interface ExtraPaymentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const ExtraPaymentModal = ({ open, onClose, onSubmit }: ExtraPaymentModalProps) => {
  const id = useId();
  const [amount, setAmount] = useState("");
  const [payFrom, setPayFrom] = useState("Operating Account · $842,600.00");

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Make Extra Payment
        </h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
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
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="loanWorkspaceModal_1">
            Pay From
          </label>
          <Select
            inputId="loanWorkspaceModal_1"
            options={[
              { value: "Operating Account · $842,600.00", label: "Operating Account · $842,600.00" },
              { value: "Reserve Savings · $312,480.00", label: "Reserve Savings · $312,480.00" },
            ]}
            value={payFrom}
            onChange={(value) => setPayFrom(value ?? "")}
          />
        </div>
        <div className="p-2.5 rounded-lg text-[11.5px] u-background-color-primary-50_color-color-primary-700">
          Applying extra payments to principal reduces total interest and can shorten your loan term.
        </div>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onSubmit}>
          <i className="icon-check text-[13px]" />
          Submit Payment
        </button>
      </div>
    </Modal>
  );
};

interface LoanSuccessModalProps {
  open: boolean;
  onClose: () => void;
}

export const LoanSuccessModal = ({ open, onClose }: LoanSuccessModalProps) => {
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
        Payment submitted
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Your extra payment has been applied toward the loan principal.
      </p>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        انجام‌شده
      </button>
    </Modal>
  );
};
