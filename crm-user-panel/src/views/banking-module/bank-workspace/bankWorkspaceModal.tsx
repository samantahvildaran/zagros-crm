import { useId } from "react";
import Select from "../../../components/select/Select";
import Modal from "../../../components/modal/Modal";
import { ACCOUNT_STATEMENTS } from "./accountStatementsData";
import { DIRECTORY_ACCOUNTS } from "./accountDirectoryData";

interface FreezeModalProps {
  open: boolean;
  accountName: string;
  accountNumber: string;
  onClose: () => void;
  onConfirm: () => void;
}

export const FreezeModal = ({ open, accountName, accountNumber, onClose, onConfirm }: FreezeModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-info-100_color-color-info-700">
        <i className="icon-snowflake text-[18px]" />
      </span>
      <p id={`${id}-title`} className="font-display font-bold text-[15px]">
        Freeze this account?
      </p>
      <p className="text-[12.5px] mt-1.5 text-tertiary">
        <span className="font-semibold text-primary-c">{accountName}</span> <span>{accountNumber}</span> will be
        temporarily blocked from all outgoing transfers and card charges until unfrozen.
      </p>
      <div className="w-full text-start mt-4">
        <label className="text-[11px] font-semibold uppercase tracking-wide text-tertiary" htmlFor="bankWorkspaceModal_1">Reason (optional)</label>
        <Select
          inputId="bankWorkspaceModal_1"
          options={[
            { value: "Suspected fraud", label: "Suspected fraud" },
            { value: "Lost or stolen card", label: "Lost or stolen card" },
            { value: "Account under review", label: "Account under review" },
            { value: "Other", label: "Other" },
          ]}
          defaultValue="Suspected fraud"
        />
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 u-background-color-info-600_color-fff"
          onClick={onConfirm}
        >
          <i className="icon-snowflake text-[13px]" />
          Freeze Account
        </button>
      </div>
    </Modal>
  );
};

interface FreezeSuccessModalProps {
  open: boolean;
  accountName: string;
  onClose: () => void;
}

export const FreezeSuccessModal = ({ open, accountName, onClose }: FreezeSuccessModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-info-100_color-color-info-700">
        <i className="icon-check text-[18px]" />
      </span>
      <p id={`${id}-title`} className="font-display font-bold text-[15px]">
        Account frozen
      </p>
      <p className="text-[12.5px] mt-1.5 text-tertiary">
        <span className="font-semibold text-primary-c">{accountName}</span> is now frozen. You can unfreeze it
        anytime from this workspace.
      </p>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        انجام‌شده
      </button>
    </Modal>
  );
};

interface AllAccountsModalProps {
  open: boolean;
  onClose: () => void;
}

export const AllAccountsModal = ({ open, onClose }: AllAccountsModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[800px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            All Accounts
          </h2>
          <p className="text-[11.5px] mt-0.5 text-tertiary">6 accounts across 3 banking partners</p>
        </div>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {DIRECTORY_ACCOUNTS.map((account) => (
          <div key={account.id} className={`surface-card p-4 ${account.cardAccentClassName}`}>
            {account.frozen ? (
              <div className="flex items-center justify-between">
                <p className={account.nameClassName}>{account.name}</p>
                <span className="badge-soft badge-neutral">
                  <i className="icon-snowflake text-[9px] me-1" />
                  مسدود
                </span>
              </div>
            ) : (
              <p className={account.nameClassName}>{account.name}</p>
            )}
            <p className={account.descriptionClassName}>
              {account.bank} · {account.numberLabel}
            </p>
            <p className="font-display font-bold text-[19px] mt-3">{account.balanceDisplay}</p>
          </div>
        ))}
      </div>
    </Modal>
  );
};

interface StatementsModalProps {
  open: boolean;
  onClose: () => void;
}

export const StatementsModal = ({ open, onClose }: StatementsModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[560px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            صورتحساب‌ها
          </h2>
          <p className="text-[11.5px] mt-0.5 text-tertiary">Operating Account · ···· 4821</p>
        </div>
        <div className="flex items-center gap-2">
          <Select
            options={[
              { value: "2026", label: "2026" },
              { value: "2025", label: "2025" },
            ]}
            defaultValue="2026"
          />
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
            <i className="icon-x text-[16px]" />
          </button>
        </div>
      </div>
      <div className="surface-card !p-0 overflow-hidden">
        <div className="divide-y divide-[var(--border-subtle)]">
          {ACCOUNT_STATEMENTS.map((statement) => (
            <div key={statement.id} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <span className="icon-chip is-danger size-9">
                  <i className="icon-file-text text-[16px]" />
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold">{statement.title}</p>
                  <p className="text-[11px] text-tertiary">{statement.period}</p>
                </div>
              </div>
              {statement.status === "preview" ? (
                <span className="badge-soft badge-neutral">پیش‌نمایش</span>
              ) : (
                <button type="button" className="header-icon-btn !size-8" aria-label="دانلود">
                  <i className="icon-download text-[13px]" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};
