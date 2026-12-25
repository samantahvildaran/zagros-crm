import { useId, useState } from "react";
import Select from "../../../components/select/Select";
import Modal from "../../../components/modal/Modal";

interface SecurityCenterModalProps {
  open: boolean;
  onClose: () => void;
}

export const SecurityCenterModal = ({ open, onClose }: SecurityCenterModalProps) => {
  const id = useId();

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[30rem] p-5">
      <div className="flex items-center justify-between">
        <h3 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Security Center
        </h3>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[14px]" />
        </button>
      </div>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">وضعیت کلی امنیت خزانه</p>

      <div className="surface-sunken rounded-lg p-5 text-center mt-4">
        <div className="relative size-24 mx-auto grid place-items-center rounded-full u-background-conic-gradient-color-success-500-0-92-surface-sun">
          <span className="grid place-items-center size-16 rounded-full font-bold text-[18px] u-background-surface-base">
            92
          </span>
        </div>
        <p className="text-[13px] font-semibold mt-3">امتیاز امنیتی بالا</p>
      </div>

      <div className="mt-4">
        <h4 className="font-display font-bold text-[13px] mb-2.5">فهرست بررسی امنیتی</h4>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5 text-[12.5px]">
            <i className="icon-check-circle-2 text-[14px] u-color-color-success-600" />
            Multisig enabled (2-of-3)
          </div>
          <div className="flex items-center gap-2.5 text-[12.5px]">
            <i className="icon-check-circle-2 text-[14px] u-color-color-success-600" />
            Hardware key required for signing
          </div>
          <div className="flex items-center gap-2.5 text-[12.5px]">
            <i className="icon-check-circle-2 text-[14px] u-color-color-success-600" />
            Seed phrase backup verified
          </div>
          <div className="flex items-center gap-2.5 text-[12.5px]">
            <i className="icon-x-circle text-[14px] u-color-color-warning-600" />
            Cloud backup not enabled
          </div>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary !text-[12.5px] mt-5 w-full justify-center"
        onClick={onClose}
      >
        بستن
      </button>
    </Modal>
  );
};

interface AddGuardianModalProps {
  open: boolean;
  onClose: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const AddGuardianModal = ({ open, onClose }: AddGuardianModalProps) => {
  const id = useId();
  const [step, setStep] = useState<"form" | "verify">("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setStep("form");
      setName("");
      setEmail("");
      setNameError(false);
      setEmailError(false);
    }
  }

  const submitAddGuardian = () => {
    const trimmedName = name.trim();
    const emailValid = EMAIL_PATTERN.test(email.trim());
    setNameError(!trimmedName);
    setEmailError(!emailValid);
    if (!trimmedName || !emailValid) return;
    setStep("verify");
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      {step === "form" ? (
        <div>
          <div className="flex items-center justify-between mb-1">
            <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
              Add Guardian
            </h2>
            <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
              <i className="icon-x text-[16px]" />
            </button>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex-1 h-1 rounded-full u-background-color-primary-500" />
            <div className="flex-1 h-1 rounded-full u-background-border-subtle" />
            <span className="text-[10.5px] font-semibold shrink-0 u-color-text-tertiary">Step 1 of 2</span>
          </div>
          <div className="space-y-3.5">
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                نام و نام خانوادگی<span className="u-color-color-danger-600">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Alex Kim"
                className="w-full field-control"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              {nameError && (
                <p className="text-[11px] mt-1 u-color-color-danger-600">وارد کردن نام فرد مورد اعتماد الزامی است.</p>
              )}
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Email Address <span className="u-color-color-danger-600">*</span>
              </label>
              <input
                type="email"
                placeholder="alex@example.com"
                className="w-full field-control"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              {emailError && (
                <p className="text-[11px] mt-1 u-color-color-danger-600">یک نشانی ایمیل معتبر وارد کنید.</p>
              )}
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="secureWalletModal_1">
                نسبت
              </label>
              <Select
                inputId="secureWalletModal_1"
                options={[
                  { value: "Family member", label: "Family member" },
                  { value: "Close friend", label: "Close friend" },
                  { value: "Co-founder / colleague", label: "Co-founder / colleague" },
                  { value: "Hardware key (self)", label: "Hardware key (self)" },
                ]}
                defaultValue="Family member"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-5">
            <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
              انصراف
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={submitAddGuardian}>
              ادامه
              <i className="icon-arrow-right text-[13px]" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center">
          <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-primary-100_color-color-primary-700">
            <i className="icon-mail-check text-[18px]" />
          </span>
          <p className="font-display font-bold text-[15px]">درخواست تأیید ارسال شد</p>
          <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
            We&rsquo;ve emailed <span className="font-semibold u-color-text-primary">{email}</span> a confirmation
            link. The guardian becomes active once they accept.
          </p>
          <button
            type="button"
            className="btn btn-primary w-full justify-center !text-[12.5px] mt-5"
            onClick={onClose}
          >
            انجام‌شده
          </button>
        </div>
      )}
    </Modal>
  );
};

export type GuardianActionType = "edit" | "resend" | "remove" | "start-recovery";

export interface GuardianAction {
  type: GuardianActionType;
  name?: string;
  email?: string;
}

interface GuardianActionConfig {
  title: string;
  icon: string;
  bg: string;
  color: string;
  confirmBg: string;
  confirmLabel: string;
  message?: (name?: string) => string;
  showFields?: boolean;
}

const GUARDIAN_ACTIONS: Record<GuardianActionType, GuardianActionConfig> = {
  edit: {
    title: "Edit guardian",
    icon: "icon-edit",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "Save Changes",
    showFields: true,
  },
  remove: {
    title: "Remove guardian?",
    icon: "icon-trash-2",
    bg: "var(--color-danger-100)",
    color: "var(--color-danger-700)",
    confirmBg: "var(--color-danger-600)",
    confirmLabel: "Remove",
    message: (name) =>
      `${name} will lose guardian access. This may lower your recovery threshold below the required minimum.`,
  },
  resend: {
    title: "Resend invite?",
    icon: "icon-send",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "Resend",
    message: (name) => `A new verification email will be sent to ${name}.`,
  },
  "start-recovery": {
    title: "Start recovery request?",
    icon: "icon-shield-alert",
    bg: "var(--color-warning-100)",
    color: "var(--color-warning-700)",
    confirmBg: "var(--color-warning-600)",
    confirmLabel: "Start Request",
    message: () =>
      "All active guardians will be notified and asked to approve this request. You'll need 3 of 5 approvals within 72 hours.",
  },
};

interface GuardianActionModalProps {
  action: GuardianAction | null;
  onClose: () => void;
}

export const GuardianActionModal = ({ action, onClose }: GuardianActionModalProps) => {
  const id = useId();
  const cfg = action ? GUARDIAN_ACTIONS[action.type] : null;
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [prevAction, setPrevAction] = useState(action);

  if (action !== prevAction) {
    setPrevAction(action);
    if (action) {
      setEditName(action.name ?? "");
      setEditEmail(action.email ?? "");
    }
  }

  return (
    <Modal
      open={!!action}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span
        className="grid place-items-center size-11 rounded-full mb-4"
        style={{ background: cfg?.bg, color: cfg?.color }}
      >
        <i className={`${cfg?.icon ?? ""} text-[18px]`} />
      </span>
      <p id={`${id}-title`} className="font-display font-bold text-[15px] mb-1">
        {cfg?.title ?? "Confirm"}
      </p>
      {!cfg?.showFields && (
        <p className="text-[12.5px] mb-4 u-color-text-tertiary">{cfg?.message?.(action?.name)}</p>
      )}
      {cfg?.showFields && (
        <div className="w-full text-start space-y-3 mb-4">
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
              نام و نام خانوادگی
            </label>
            <input
              type="text"
              className="w-full field-control"
              value={editName}
              onChange={(event) => setEditName(event.target.value)}
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
              Email Address
            </label>
            <input
              type="email"
              className="w-full field-control"
              value={editEmail}
              onChange={(event) => setEditEmail(event.target.value)}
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
          className="btn !text-[12.5px] flex-1"
          style={{ background: cfg?.confirmBg, color: "#fff" }}
          onClick={onClose}
        >
          {cfg?.confirmLabel ?? "Confirm"}
        </button>
      </div>
    </Modal>
  );
};
