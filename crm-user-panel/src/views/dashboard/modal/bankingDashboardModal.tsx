import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";
import Select from "../../../components/select/Select";

export type BankTransaction = {
  id: string;
  merchant: string;
  icon: string;
  iconClass: string;
  date: string;
  kind: string;
  amount: string;
  amountClass: string;
  // Drawer details
  time: string;
  category: string;
  methodLabel: string;
  method: string;
  status: string;
  statusClass: string;
};

interface BankingDashboardModalProps {
  transaction: BankTransaction | null;
  onTransactionClose: () => void;
  transferOpen: boolean;
  onTransferClose: () => void;
}

const fieldClass = "w-full py-2.5 px-3 rounded-lg text-[12.5px] outline-none bg-sunken-bordered";
const labelClass = "text-[11px] font-semibold block mb-1.5 text-tertiary";

const fromAccountOptions = ["Everyday Checking · •••• 2290", "Business Operating · •••• 0043"].map((account) => ({
  value: account,
  label: account,
}));
const beneficiaryOptions = [
  "Jordan Mills · Chase •••• 8821",
  "Priya Sharma · HSBC •••• 4402",
  "Rosa Castillo · Internal",
].map((beneficiary) => ({ value: beneficiary, label: beneficiary }));

// Overlays for the Banking dashboard: the New Transfer drawer (opened by "Send New Transfer"),
// the transaction detail drawer (opened from Recent Transactions) and scroll-to-top.
const BankingDashboardModal = ({
  transaction: selectedTransaction,
  onTransactionClose,
  transferOpen,
  onTransferClose,
}: BankingDashboardModalProps) => {
  // Keep showing the last transaction while the drawer slides out after closing.
  const [transaction, setTransaction] = useState(selectedTransaction);
  if (selectedTransaction && selectedTransaction !== transaction) setTransaction(selectedTransaction);

  return (
    <>
      {/* ============ New Transfer Panel ============ */}
      <Drawer open={transferOpen} onClose={onTransferClose} labelledBy="newTransferDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle_backdrop-filter-blur-8px_backgrou">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-8 rounded-lg bg-[linear-gradient(135deg,#7c5cff,#38bdf8)] text-[#fff]">
              <i className="icon-send text-[14px]" />
            </span>
            <h3 id="newTransferDrawerTitle" className="font-display font-bold text-[15px]">
              New Transfer
            </h3>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onTransferClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <div>
            <label htmlFor="transferFromAccount" className={labelClass}>
              From account
            </label>
            <Select
              inputId="transferFromAccount"
              options={fromAccountOptions}
              defaultValue={fromAccountOptions[0].value}
            />
          </div>
          <div>
            <label htmlFor="transferBeneficiary" className={labelClass}>
              To beneficiary
            </label>
            <Select
              inputId="transferBeneficiary"
              options={beneficiaryOptions}
              defaultValue={beneficiaryOptions[0].value}
            />
          </div>
          <div>
            <label htmlFor="transferAmount" className={labelClass}>
              مبلغ (ریال)
            </label>
            <AmountInput id="transferAmount" inputMode="decimal" placeholder="$0.00" className={fieldClass} />
          </div>
          <div className="rounded-xl p-3 bg-sunken-bordered">
            <p className="text-[11px] leading-relaxed text-secondary">
              Transfers under $2,500 to saved beneficiaries are typically completed within minutes.
            </p>
          </div>
        </div>
        <div className="p-4 border-t mt-auto border-color-subtle">
          <button type="button" className="btn btn-primary w-full !text-[12.5px]">
            Review &amp; Send
          </button>
        </div>
      </Drawer>

      {/* ============ Transaction Detail Panel ============ */}
      <Drawer open={!!selectedTransaction} onClose={onTransactionClose} labelledBy="txnDetailDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle_backdrop-filter-blur-8px_backgrou">
          <h3 id="txnDetailDrawerTitle" className="font-display font-bold text-[15px]">
            Transaction Detail
          </h3>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onTransactionClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        {transaction && (
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className={`grid place-items-center size-11 rounded-xl shrink-0 ${transaction.iconClass}`}>
                <i className={`${transaction.icon} text-[17px]`} />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold truncate">{transaction.merchant}</p>
                <p className="text-[11px] text-tertiary">{transaction.time}</p>
              </div>
            </div>
            <ul className="space-y-2 text-[12px]">
              <li className="flex items-center justify-between">
                <span className="text-tertiary">مبلغ</span>
                <span className={`font-semibold ${transaction.amountClass}`}>{transaction.amount}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-tertiary">دسته‌بندی</span>
                <span className="font-semibold">{transaction.category}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-tertiary">{transaction.methodLabel}</span>
                <span className="font-semibold">{transaction.method}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-tertiary">وضعیت</span>
                <span className={`badge-soft ${transaction.statusClass}`}>{transaction.status}</span>
              </li>
            </ul>
          </div>
        )}
      </Drawer>

      <ScrollToTop />
    </>
  );
};

export default BankingDashboardModal;
