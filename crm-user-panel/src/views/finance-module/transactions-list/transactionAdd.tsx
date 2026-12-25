import AmountInput from "../../../components/amount-input/AmountInput";
import { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const ACCOUNT_OPTIONS = ["Operating Account", "Payroll Reserve", "Marketing Credit Line"].map((value) => ({
  value,
  label: value,
}));
const STEPS = ["Details", "Attachments", "Review"];
const DATE_OPTIONS = { dateFormat: "M j, Y" };

type TxnFile = { id: number; name: string; size: number };

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const TransactionAdd = () => {
  const [step, setStep] = useState(1);
  const [account, setAccount] = useState("Operating Account");
  const [type, setType] = useState<"Debit" | "Credit">("Debit");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<TxnFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);
  const [created, setCreated] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);

  const addFiles = (list: FileList | File[]) => {
    setFiles((current) => [
      ...current,
      ...Array.from(list).map((file, index) => ({ id: Date.now() + index, name: file.name, size: file.size })),
    ]);
  };
  const removeFile = (id: number) => setFiles((current) => current.filter((file) => file.id !== id));

  const dotClass = (index: number) =>
    index + 1 <= step
      ? "grid place-items-center size-7 rounded-full text-[12px] font-bold u-background-color-primary-600_color-fff"
      : "grid place-items-center size-7 rounded-full text-[12px] font-bold u-background-surface-sunken_color-text-tertiary";
  const labelClass = (index: number) => {
    const n = index + 1;
    if (n === step) return "text-[12.5px] font-semibold";
    if (n < step) return "text-[12.5px]";
    return "text-[12.5px] u-color-text-tertiary";
  };

  const continueClick = () => {
    if (step === 3) {
      const value = amount.trim() || "$0.00";
      setCreated(`${type === "Debit" ? "-" : "+"}${value} has been recorded successfully.`);
      return;
    }
    setStep((current) => Math.min(3, current + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const backClick = () => {
    setStep((current) => Math.max(1, current - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const typeButtonStyle = (btnType: "Debit" | "Credit") => {
    const active = type === btnType;
    const activeBg = btnType === "Debit" ? "var(--color-danger-500)" : "var(--color-success-500)";
    return {
      background: active ? activeBg : "var(--surface-sunken)",
      color: active ? "#fff" : "var(--text-secondary)",
    };
  };

  const addAnother = () => {
    setCreated(null);
    setAccount("Operating Account");
    setType("Debit");
    setAmount("");
    setDate("");
    setDescription("");
    setFiles([]);
    setStep(1);
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="Add Transaction" />
      <main key={formKey} className="p-4 lg:p-6 space-y-5 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.transactionsList} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Add Transaction</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-check text-[11px] u-color-color-success-500" />
                Autosaved just now
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center">
          {STEPS.map((label, index) => (
            <Fragment key={label}>
              <button
                type="button"
                className="flex items-center gap-2 wizard-step-nav"
                onClick={() => setStep(index + 1)}
              >
                <span className={dotClass(index)}>
                  {index + 1 < step ? <i className="icon-check text-[11px]" /> : index + 1}
                </span>
                <span className={labelClass(index)}>{label}</span>
              </button>
              {index < STEPS.length - 1 && <div className="flex-1 h-px mx-3 u-background-border-default" />}
            </Fragment>
          ))}
        </div>

        {/* ============ Step 1: Details ============ */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">Transaction Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    حساب کاربری<span className="u-color-color-danger-500">*</span>
                  </label>
                  <Select
                    aria-label="حساب کاربری"
                    options={ACCOUNT_OPTIONS}
                    value={account}
                    onChange={(value) => setAccount(value ?? account)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    نوع<span className="u-color-color-danger-500">*</span>
                  </label>
                  <div className="flex items-center gap-2 mt-1.5">
                    <button
                      type="button"
                      className={`flex-1 py-2 rounded-lg text-[12.5px] font-semibold${type === "Debit" ? " is-active" : ""}`}
                      style={typeButtonStyle("Debit")}
                      aria-pressed={type === "Debit"}
                      onClick={() => setType("Debit")}
                    >
                      بدهکار
                    </button>
                    <button
                      type="button"
                      className={`flex-1 py-2 rounded-lg text-[12.5px] font-semibold${type === "Credit" ? " is-active" : ""}`}
                      style={typeButtonStyle("Credit")}
                      aria-pressed={type === "Credit"}
                      onClick={() => setType("Credit")}
                    >
                      بستانکار
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    مبلغ (ریال)<span className="u-color-color-danger-500">*</span>
                  </label>
                  <AmountInput
                    placeholder="$0.00"
                    className="w-full field-control"
                    value={amount}
                    onValueChange={(rawValue) => setAmount(rawValue)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تاریخ<span className="u-color-color-danger-500">*</span>
                  </label>
                  <FlatpickrInput
                    placeholder="Jul 20, 2026"
                    className="w-full field-control"
                    options={DATE_OPTIONS}
                    value={date || null}
                    valueFormat="M j, Y"
                    onChange={(_dates, dateStr) => setDate(dateStr)}
                  />
                </div>
              </div>

              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  توضیحات
                </label>
                <div className="mt-1.5 rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                  <div className="flex items-center gap-1 p-1.5 border-b u-background-surface-sunken_border-color-border-subtle">
                    <button type="button" className="header-icon-btn !size-7" aria-label="پررنگ">
                      <i className="icon-bold text-[12px]" />
                    </button>
                    <button type="button" className="header-icon-btn !size-7" aria-label="مورب">
                      <i className="icon-italic text-[12px]" />
                    </button>
                    <button type="button" className="header-icon-btn !size-7" aria-label="نمای فهرستی">
                      <i className="icon-list text-[12px]" />
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="What is this transaction for?"
                    className="w-full p-3 text-[12.5px] outline-none u-background-surface-raised"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                  />
                </div>
                <p className="text-[11px] mt-1 u-color-color-danger-600">
                  <i className="icon-alert-triangle text-[10px]" /> Description is required for transactions over
                  $10,000.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ============ Step 2: Attachments ============ */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="surface-card p-5 lg:p-6">
              <h2 className="font-display font-bold text-[14px] mb-4">Receipt / Supporting File</h2>
              <label
                className="flex items-center justify-center p-6 rounded-lg border-2 border-dashed text-center cursor-pointer transition-colors"
                style={{ borderColor: dragging ? "var(--color-primary-500)" : "var(--border-default)" }}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragging(false);
                  if (event.dataTransfer.files.length) addFiles(event.dataTransfer.files);
                }}
              >
                <span className="block">
                  <i className="icon-cloud-upload text-[22px] u-color-text-tertiary" />
                  <span className="block text-[11.5px] mt-1.5 u-color-text-tertiary">
                    Drag a receipt or invoice here, or click to browse
                  </span>
                </span>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*,.pdf"
                  multiple
                  onChange={(event) => event.target.files && addFiles(event.target.files)}
                />
              </label>
              <div className="space-y-2 mt-3">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                    <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                    <span className="flex-1 text-[12.5px] truncate">{file.name}</span>
                    <span className="text-[11px] u-color-text-tertiary">{formatBytes(file.size)}</span>
                    <button
                      type="button"
                      className="header-icon-btn !size-7"
                      aria-label={`Remove ${file.name}`}
                      onClick={() => removeFile(file.id)}
                    >
                      <i className="icon-x text-[12px]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============ Step 3: Review ============ */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="surface-card p-5 lg:p-6 space-y-4">
              <h2 className="font-display font-bold text-[14px]">Review Transaction</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[12.5px]">
                <div>
                  <p className="u-color-text-tertiary">حساب کاربری</p>
                  <p className="font-semibold">{account}</p>
                </div>
                <div>
                  <p className="u-color-text-tertiary">نوع</p>
                  <p className="font-semibold">{type}</p>
                </div>
                <div>
                  <p className="u-color-text-tertiary">مبلغ</p>
                  <p
                    className="font-semibold"
                    style={{ color: type === "Debit" ? "var(--color-danger-600)" : "var(--color-success-600)" }}
                  >
                    {type === "Debit" ? "–" : "+"}
                    {amount.trim() || "$0.00"}
                  </p>
                </div>
                <div>
                  <p className="u-color-text-tertiary">تاریخ</p>
                  <p className="font-semibold">{date.trim() || "—"}</p>
                </div>
              </div>
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  توضیحات
                </p>
                <p className="text-[12.5px] p-3 rounded-lg u-background-surface-sunken">
                  {description.trim() || "No description provided."}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  پیوست‌ها
                </p>
                <div className="text-[12.5px] u-color-text-tertiary">
                  {files.length ? `${files.length} file${files.length > 1 ? "s" : ""} attached` : "No files attached."}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[880px] mx-auto">
          <div className="flex items-center gap-2">
            <Link to={all_routes.transactionsList} className="btn btn-outline !text-[12.5px] order-last ms-auto">
              انصراف
            </Link>
            {step > 1 && (
              <button type="button" className="btn btn-outline !text-[12.5px]" onClick={backClick}>
                <i className="icon-arrow-left text-[13px]" />
                بازگشت
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={continueClick}>
              {step === 3 ? (
                <>
                  <i className="icon-check text-[13px]" />
                  Create Transaction
                </>
              ) : (
                <>
                  ادامه
                  <i className="icon-arrow-right text-[13px]" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your transaction draft has been saved. You can finish it anytime from Transactions."
        goLabel="Go to Transactions"
        goTo={all_routes.transactionsList}
      />

      <Modal
        open={!!created}
        onClose={() => setCreated(null)}
        dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
      >
        <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
          <i className="icon-check text-[24px]" />
        </span>
        <p className="font-display font-bold text-[15px]">Transaction created</p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{created}</p>
        <div className="flex items-center gap-2 w-full mt-5">
          <Link to={all_routes.transactionsList} className="btn btn-outline !text-[12.5px] flex-1 justify-center">
            View Transactions
          </Link>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px] flex-1 justify-center"
            onClick={addAnother}
          >
            افزودن مورد دیگر
          </button>
        </div>
      </Modal>
    </>
  );
};

export default TransactionAdd;
