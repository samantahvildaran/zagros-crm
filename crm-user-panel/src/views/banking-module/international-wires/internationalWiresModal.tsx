import AmountInput from "../../../components/amount-input/AmountInput";
import { useId } from "react";
import Select from "../../../components/select/Select";
import Modal from "../../../components/modal/Modal";
import type { WireCard } from "./internationalWiresData";

interface NewWireModalProps {
  open: boolean;
  onClose: () => void;
  onSend: () => void;
}

export const NewWireModal = ({ open, onClose, onSend }: NewWireModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[440px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          New Wire Transfer
        </h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3.5">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Recipient Name <span className="u-color-color-danger-600">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Berlin Distribution GmbH"
            className="w-full field-control"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="internationalWiresModal_1">
              کشور
            </label>
            <Select
              inputId="internationalWiresModal_1"
              options={[
                { value: "Germany", label: "Germany" },
                { value: "United Kingdom", label: "United Kingdom" },
                { value: "Hong Kong", label: "Hong Kong" },
                { value: "Sweden", label: "Sweden" },
                { value: "United Arab Emirates", label: "United Arab Emirates" },
                { value: "Japan", label: "Japan" },
              ]}
              defaultValue="Germany"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="internationalWiresModal_2">
              ارز
            </label>
            <Select
              inputId="internationalWiresModal_2"
              options={[
                { value: "EUR", label: "EUR" },
                { value: "GBP", label: "GBP" },
                { value: "HKD", label: "HKD" },
                { value: "SEK", label: "SEK" },
                { value: "AED", label: "AED" },
                { value: "JPY", label: "JPY" },
              ]}
              defaultValue="EUR"
            />
          </div>
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Bank Name
          </label>
          <input type="text" placeholder="e.g. Deutsche Bank AG" className="w-full field-control" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              SWIFT / BIC
            </label>
            <input type="text" placeholder="DEUTDEFF" className="w-full field-control" />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              IBAN / Account No.
            </label>
            <input type="text" placeholder="DE89 3704 …" className="w-full field-control" />
          </div>
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Amount (ریال)
          </label>
          <div className="relative mt-1.5">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">ریال</span>
            <AmountInput
              placeholder="0"
              className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            />
          </div>
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Purpose of Payment
          </label>
          <input type="text" placeholder="e.g. Supplier invoice payment" className="w-full field-control" />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onSend}>
          <i className="icon-send-to-back text-[13px]" />
          Send Wire
        </button>
      </div>
    </Modal>
  );
};

interface WireDetailsModalProps {
  wire: WireCard | null;
  onClose: () => void;
}

export const WireDetailsModal = ({ wire, onClose }: WireDetailsModalProps) => {
  const id = useId();

  return (
    <Modal open={wire !== null} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          {wire?.details.name}
        </h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="u-color-text-tertiary">SWIFT / BIC</span>
          <span className="font-semibold">{wire?.details.swift}</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="u-color-text-tertiary">IBAN</span>
          <span className="font-semibold">{wire?.details.iban}</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="u-color-text-tertiary">You send</span>
          <span className="font-semibold">{wire?.details.send}</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="u-color-text-tertiary">They receive</span>
          <span className="font-semibold">{wire?.details.receive}</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px]">
          <span className="u-color-text-tertiary">FX rate</span>
          <span className="font-semibold">{wire?.details.rate}</span>
        </div>
        <div className="flex items-center justify-between text-[12.5px] pt-2.5 border-t border-subtle">
          <span className="u-color-text-tertiary">وضعیت</span>
          <span className="font-semibold">{wire?.details.status}</span>
        </div>
      </div>
      <button type="button" className="btn btn-outline w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};

interface WireSuccessModalProps {
  open: boolean;
  onClose: () => void;
}

export const WireSuccessModal = ({ open, onClose }: WireSuccessModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success">
        <i className="icon-check text-[24px]" />
      </span>
      <p id={`${id}-title`} className="font-display font-bold text-[15px]">
        Wire submitted
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Your international wire has been queued for compliance screening and will settle within 1-2 business days.
      </p>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        انجام‌شده
      </button>
    </Modal>
  );
};
