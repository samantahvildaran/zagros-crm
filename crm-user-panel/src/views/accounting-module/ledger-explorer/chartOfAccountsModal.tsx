import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState } from "react";
import Select from "../../../components/select/Select";
import Modal from "../../../components/modal/Modal";
import { ACCOUNT_TYPE_OPTIONS, type AccountCategory } from "./chartOfAccountsData";

export type AccountFormRequest = {
  mode: "add" | "edit";
  number: string;
  name: string;
  type: AccountCategory;
  balance: string;
};

interface AccountFormModalProps {
  request: AccountFormRequest | null;
  onClose: () => void;
}

/** Open it by passing a request; pass null to close. */
export const AccountFormModal = ({ request: currentRequest, onClose }: AccountFormModalProps) => {
  const id = useId();
  const [request, setRequest] = useState(currentRequest);
  const [number, setNumber] = useState(currentRequest?.number ?? "");
  const [name, setName] = useState(currentRequest?.name ?? "");
  const [type, setType] = useState<AccountCategory>(currentRequest?.type ?? "Assets");
  const [balance, setBalance] = useState(currentRequest?.balance ?? "");
  const [description, setDescription] = useState("");
  const [showError, setShowError] = useState(false);

  if (currentRequest && currentRequest !== request) {
    setRequest(currentRequest);
    setNumber(currentRequest.number);
    setName(currentRequest.name);
    setType(currentRequest.type);
    setBalance(currentRequest.balance);
    setDescription("");
    setShowError(false);
  }

  const mode = request?.mode ?? "add";

  const submit = () => {
    const valid = !!(name.trim() && number.trim());
    setShowError(!valid);
    if (!valid) return;
    onClose();
  };

  return (
    <Modal open={!!currentRequest} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          {mode === "add" ? "Add Account" : "Edit Account"}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3.5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
              Account Number <span className="text-danger-600">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. 1050"
              className="w-full field-control"
              value={number}
              onChange={(event) => setNumber(event.target.value)}
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="chartOfAccountsModal_1">نوع</label>
            <Select
              inputId="chartOfAccountsModal_1"
              options={[
                ...ACCOUNT_TYPE_OPTIONS.map((option) => ({ value: option, label: option })),
              ]}
              value={type}
              onChange={(value) => setType((value ?? "") as AccountCategory)}
            />
          </div>
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
            Account Name <span className="text-danger-600">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Petty Cash"
            className="w-full field-control"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          {showError && <p className="text-[11px] mt-1 text-danger-600">Account name and number are required.</p>}
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">Opening Balance (ریال)</label>
          <div className="relative mt-1.5">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] text-tertiary">ریال</span>
            <AmountInput
              placeholder="0.00"
              className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
              value={balance}
              onValueChange={(rawValue) => setBalance(rawValue)}
            />
          </div>
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">توضیحات</label>
          <textarea
            rows={2}
            placeholder="Optional notes about this account…"
            className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={submit}>
          {mode === "add" ? "Add Account" : "Save Changes"}
        </button>
      </div>
    </Modal>
  );
};

export type ArchiveRequest = {
  number: string;
  name: string;
  isRestore: boolean;
};

interface ArchiveAccountModalProps {
  request: ArchiveRequest | null;
  onClose: () => void;
}

/** Open it by passing a request; pass null to close. */
export const ArchiveAccountModal = ({ request: currentRequest, onClose }: ArchiveAccountModalProps) => {
  const id = useId();
  const [request, setRequest] = useState(currentRequest);
  if (currentRequest && currentRequest !== request) setRequest(currentRequest);

  const isRestore = request?.isRestore ?? false;

  return (
    <Modal
      open={!!currentRequest}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span
        className="grid place-items-center size-11 rounded-full mb-4"
        style={{
          background: isRestore ? "var(--color-success-100)" : "var(--color-danger-100)",
          color: isRestore ? "var(--color-success-700)" : "var(--color-danger-700)",
        }}
      >
        <i className={`${isRestore ? "icon-rotate-ccw" : "icon-archive"} text-[18px]`} />
      </span>
      <p id={`${id}-title`} className="font-display font-bold text-[15px] mb-1">
        {isRestore ? "Restore account?" : "Archive account?"}
      </p>
      <p className="text-[12.5px] mb-4 text-tertiary">
        {isRestore
          ? `${request?.number} · ${request?.name} will become active again and available for new transactions.`
          : `${request?.number} · ${request?.name} will be hidden from new transactions but its history is preserved.`}
      </p>
      <div className="flex items-center gap-2 w-full">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1"
          style={{ background: isRestore ? "var(--color-success-600)" : "var(--color-danger-600)", color: "#fff" }}
          onClick={onClose}
        >
          {isRestore ? "Restore" : "Archive"}
        </button>
      </div>
    </Modal>
  );
};
