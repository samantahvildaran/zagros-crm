import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";
import { CARD_ACTION_CONTENT, type CardActionRequest } from "./cardGalleryData";

interface SimpleModalProps {
  open: boolean;
  onClose: () => void;
}

// ============ Request Card Modal ============
export const RequestCardModal = ({ open, onClose }: SimpleModalProps) => {
  const id = useId();
  const [step, setStep] = useState<"form" | "done">("form");
  const [cardholder, setCardholder] = useState("");
  const [showError, setShowError] = useState(false);
  // Reset the form whenever the modal transitions from closed to open.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setStep("form");
      setCardholder("");
      setShowError(false);
    }
  }

  const submit = () => {
    if (!cardholder.trim()) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setStep("done");
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      panelClassName={step === "form" ? "ui-modal-dialog" : "surface-card"}
      dialogClassName={
        step === "form" ? "!max-w-[420px] p-5" : "w-full max-w-[360px] p-6 flex flex-col items-center text-center"
      }
    >
      {step === "form" ? (
        <>
          <div className="flex items-center justify-between mb-4">
            <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
              Request New Card
            </h2>
            <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
              <i className="icon-x text-[16px]" />
            </button>
          </div>
          <div className="space-y-3.5">
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                Cardholder <span className="text-danger-600">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Priya Sharma"
                className="w-full field-control"
                value={cardholder}
                onChange={(event) => setCardholder(event.target.value)}
              />
              {showError && <p className="text-[11px] mt-1 text-danger-600">Cardholder name is required.</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="cardGalleryModal_1">
                  Card Type
                </label>
                <Select
                  inputId="cardGalleryModal_1"
                  options={[
                    { value: "Physical Card", label: "Physical Card" },
                    { value: "Virtual Card", label: "Virtual Card" },
                  ]}
                  defaultValue="Physical Card"
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="cardGalleryModal_2">
                  Network
                </label>
                <Select
                  inputId="cardGalleryModal_2"
                  options={[
                    { value: "Visa", label: "Visa" },
                    { value: "Mastercard", label: "Mastercard" },
                  ]}
                  defaultValue="Visa"
                />
              </div>
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                Monthly Spending Limit (ریال)
              </label>
              <div className="relative mt-1.5">
                <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] text-tertiary">ریال</span>
                <AmountInput
                  placeholder="3,000"
                  className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                />
              </div>
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                Purpose
              </label>
              <input type="text" placeholder="e.g. Marketing expenses" className="w-full field-control" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-5">
            <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={submit}>
              Submit Request
            </button>
          </div>
        </>
      ) : (
        <>
          <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-success-100_color-color-success-700">
            <i className="icon-check text-[18px]" />
          </span>
          <p className="font-display font-bold text-[15px]">Request submitted</p>
          <p className="text-[12.5px] mt-1.5 text-tertiary">
            Your card request has been sent for approval. You'll be notified once it's reviewed.
          </p>
          <div className="flex items-center gap-2 w-full mt-5">
            <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onClose}>
              بستن
            </button>
            <Link to={all_routes.cardRequests} className="btn btn-primary !text-[12.5px] flex-1 justify-center">
              View Requests
            </Link>
          </div>
        </>
      )}
    </Modal>
  );
};

// ============ Virtual Cards Modal ============
export const VirtualCardsModal = ({ open, onClose }: SimpleModalProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[460px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Virtual Cards
        </h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <p className="text-[12px] mb-3 text-tertiary">Single-use &amp; merchant-locked cards for online spend</p>
      <div className="space-y-3">
        <div className="rounded-xl p-4 bg-[linear-gradient(135deg,var(--color-accent-500),var(--color-accent-700))] text-[#fff]">
          <div className="flex items-center justify-between">
            <i className="icon-globe-lock text-[16px] u-opacity-0-85" />
            <span className="text-[10px] font-semibold uppercase tracking-wide u-opacity-0-75">Single-use</span>
          </div>
          <p className="text-[13px] font-mono mt-4 tracking-wider">4921 ···· ···· 0092</p>
          <p className="text-[10.5px] mt-2 u-opacity-0-85">Locked to: Facebook Ads · Expires after 1 use</p>
        </div>
        <div className="rounded-xl p-4 bg-[linear-gradient(135deg,var(--color-info-500),var(--color-info-700))] text-[#fff]">
          <div className="flex items-center justify-between">
            <i className="icon-globe-lock text-[16px] u-opacity-0-85" />
            <span className="text-[10px] font-semibold uppercase tracking-wide u-opacity-0-75">Recurring</span>
          </div>
          <p className="text-[13px] font-mono mt-4 tracking-wider">4921 ···· ···· 6614</p>
          <p className="text-[10.5px] mt-2 u-opacity-0-85">Locked to: AWS · $15,000/mo limit</p>
        </div>
      </div>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-4">
        <i className="icon-globe-lock text-[13px]" />
        Generate Virtual Card
      </button>
    </Modal>
  );
};

// ============ Generic Card Action Modal ============
interface CardActionModalProps {
  request: CardActionRequest | null;
  onClose: () => void;
  onConfirm: (request: CardActionRequest, newLimit: string) => void;
}

export const CardActionModal = ({ request: currentRequest, onClose, onConfirm }: CardActionModalProps) => {
  const titleId = useId();
  // Keep the last copy on screen while the modal fades out.
  const [request, setRequest] = useState(currentRequest);
  const [limitValue, setLimitValue] = useState("");
  if (currentRequest && currentRequest !== request) {
    setRequest(currentRequest);
    setLimitValue("");
  }

  const content = request ? CARD_ACTION_CONTENT[request.action] : null;

  const confirm = () => {
    if (currentRequest) onConfirm(currentRequest, limitValue);
    onClose();
  };

  return (
    <Modal
      open={!!currentRequest}
      onClose={onClose}
      labelledBy={titleId}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span
        className="grid place-items-center size-11 rounded-full mb-4"
        style={{ background: content?.iconBg, color: content?.iconColor }}
      >
        <i className={`${content?.icon ?? ""} text-[18px]`} />
      </span>
      <p id={titleId} className="font-display font-bold text-[15px] mb-1">
        {content?.title ?? "Confirm"}
      </p>
      <p className="text-[12.5px] mb-4 text-tertiary">
        {content && request ? content.message(request.cardHolder, request.cardLast4) : ""}
      </p>
      {content?.showLimitField && (
        <div className="w-full text-start mb-4">
          <label className="text-[11px] font-semibold uppercase tracking-wide text-tertiary">
            New Monthly Limit (ریال)
          </label>
          <div className="relative mt-1.5">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] text-tertiary">ریال</span>
            <AmountInput
              placeholder="5,000"
              className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
              value={limitValue}
              onValueChange={(rawValue) => setLimitValue(rawValue)}
            />
          </div>
        </div>
      )}
      <div className="flex items-center gap-2 w-full">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className={`btn !text-[12.5px] flex-1 ${content?.confirmClassName ?? ""}`}
          onClick={confirm}
        >
          {content?.confirmLabel ?? "Confirm"}
        </button>
      </div>
    </Modal>
  );
};

// ============ Spending Limits Modal ============
export const SpendingLimitsModal = ({ open, onClose }: SimpleModalProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[560px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Spending Limits
        </h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="p-4 rounded-xl mb-4 u-background-surface-sunken">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[12.5px] font-semibold">Monthly Limit</span>
          <span className="text-[12.5px]">$4,280 of $6,000 used</span>
        </div>
        <div className="w-full h-2.5 rounded-full overflow-hidden u-background-surface-base">
          <div className="h-full rounded-full u-width-71_background-color-primary-500" />
        </div>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Limit Configuration
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Monthly Limit (ریال)
          </label>
          <AmountInput defaultValue="$6,000.00" className="w-full field-control" />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Per-Transaction Limit (ریال)
          </label>
          <AmountInput defaultValue="$1,500.00" className="w-full field-control" />
        </div>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Category Limits
      </p>
      <div className="space-y-2 mb-5">
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">سفر</span>
          <AmountInput
            defaultValue="$2,000/mo"
            className="w-28 py-1.5 px-2 rounded-md text-[12px] text-end outline-none u-background-surface-base_border-1px-solid-border-subtle"
          />
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">Software &amp; SaaS</span>
          <AmountInput
            defaultValue="$1,000/mo"
            className="w-28 py-1.5 px-2 rounded-md text-[12px] text-end outline-none u-background-surface-base_border-1px-solid-border-subtle"
          />
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">Meals &amp; Entertainment</span>
          <AmountInput
            defaultValue="$500/mo"
            className="w-28 py-1.5 px-2 rounded-md text-[12px] text-end outline-none u-background-surface-base_border-1px-solid-border-subtle"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onClose}>
          <i className="icon-check text-[13px]" />
          Save Limits
        </button>
      </div>
    </Modal>
  );
};

// ============ Card Timeline Modal ============
export const CardTimelineModal = ({ open, onClose }: SimpleModalProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[500px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Card Timeline
        </h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="timeline-rail">
        <div className="relative ps-4 pb-4">
          <span className="timeline-dot badge-solid-danger" />
          <div className="flex items-center justify-between">
            <p className="text-[12.5px] font-semibold">Delta Airlines — $842.00</p>
            <span className="text-[11px] text-tertiary">Jul 19, 2026</span>
          </div>
        </div>
        <div className="relative ps-4 pb-4">
          <span className="timeline-dot badge-solid-info" />
          <div className="flex items-center justify-between">
            <p className="text-[12.5px] font-semibold">Monthly limit increased to $6,000</p>
            <span className="text-[11px] text-tertiary">Jul 10, 2026</span>
          </div>
          <p className="text-[11.5px] mt-0.5 text-tertiary">Approved by Sofia Reyes</p>
        </div>
        <div className="relative ps-4 pb-4">
          <span className="timeline-dot badge-solid-danger" />
          <div className="flex items-center justify-between">
            <p className="text-[12.5px] font-semibold">Notion Labs — $96.00</p>
            <span className="text-[11px] text-tertiary">Jul 15, 2026</span>
          </div>
        </div>
        <div className="relative ps-4">
          <span className="timeline-dot badge-solid-success" />
          <div className="flex items-center justify-between">
            <p className="text-[12.5px] font-semibold">Card issued and activated</p>
            <span className="text-[11px] text-tertiary">Aug 3, 2023</span>
          </div>
        </div>
      </div>
    </Modal>
  );
};

// ============ Merchant Controls Modal ============
export const MerchantControlsModal = ({ open, onClose }: SimpleModalProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[520px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Merchant Controls
        </h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Allowed Categories
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className="badge-soft badge-success">
          سفر<i className="icon-x text-[9px] ms-1" />
        </span>
        <span className="badge-soft badge-success">
          Software &amp; SaaS <i className="icon-x text-[9px] ms-1" />
        </span>
        <span className="badge-soft badge-success">
          Meals &amp; Entertainment <i className="icon-x text-[9px] ms-1" />
        </span>
        <button type="button" className="header-icon-btn !size-6" aria-label="افزودن">
          <i className="icon-plus text-[11px]" />
        </button>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Blocked Categories
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className="badge-soft badge-danger">
          Gambling <i className="icon-x text-[9px] ms-1" />
        </span>
        <span className="badge-soft badge-danger">
          Crypto Exchanges <i className="icon-x text-[9px] ms-1" />
        </span>
        <span className="badge-soft badge-danger">
          ATM Cash Withdrawal <i className="icon-x text-[9px] ms-1" />
        </span>
        <button type="button" className="header-icon-btn !size-6" aria-label="افزودن">
          <i className="icon-plus text-[11px]" />
        </button>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Geographic Restrictions
      </p>
      <div className="flex items-center justify-between p-3 rounded-lg mb-5 u-background-surface-sunken">
        <span className="text-[12.5px] font-medium">Restrict transactions to United States only</span>
        <label className="toggle-switch">
          <input type="checkbox" defaultChecked />
          <span className="toggle-track" />
          <span className="toggle-thumb" />
        </label>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onClose}>
          <i className="icon-check text-[13px]" />
          Save Controls
        </button>
      </div>
    </Modal>
  );
};

// ============ Freeze Card Modal ============
export const FreezeCardModal = ({ open, onClose }: SimpleModalProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[380px] p-5 text-center">
      <div className="flex items-center justify-between mb-3">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Freeze Card
        </h2>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="rounded-2xl p-5 mx-auto max-w-[260px] u-background-linear-gradient-135deg-1e293b-0f172a_color-fff">
        <div className="flex items-center justify-between">
          <i className="icon-wallet-cards text-[18px] u-opacity-0-8" />
          <span className="text-[10px] font-semibold uppercase tracking-wide u-opacity-0-7">Visa</span>
        </div>
        <p className="text-[14px] font-mono mt-5 tracking-wider">···· ···· ···· 4821</p>
        <p className="text-[11px] font-semibold mt-3">Jordan Blake</p>
      </div>
      <div className="flex items-center justify-center gap-2.5 mt-3 text-[12.5px] font-semibold u-color-color-success-600">
        <span className="size-2 rounded-full u-background-color-success-500" />
        Card is currently active
      </div>
      <p className="text-[12.5px] mt-4 u-color-text-secondary">
        Freezing this card immediately blocks all new transactions. Recurring subscriptions may still be attempted
        and declined.
      </p>
      <button
        type="button"
        className="btn !text-[13px] mt-5 w-full justify-center u-background-color-danger-600_color-fff"
        onClick={onClose}
      >
        <i className="icon-snowflake text-[14px]" />
        Freeze Card
      </button>
    </Modal>
  );
};
