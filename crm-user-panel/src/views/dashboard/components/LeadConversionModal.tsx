import { useId } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";
import { leadContact } from "../../sales-analytics-module/leads/leadPresentation";
import { leadCustomer } from "../../sales-analytics-module/leads/customerClassification";
import type { LeadApiRecord } from "../../sales-analytics-module/leads/leadsModal";

type Props = {
  lead: LeadApiRecord | null;
  busy: boolean;
  error: string;
  onClose: () => void;
  onConfirm: () => void;
};

/** Uses the panel's Modal/buttons and surfaces validation & API errors without native browser dialogs. */
const LeadConversionModal = ({ lead, busy, error, onClose, onConfirm }: Props) => {
  const titleId = useId();
  const contact = leadContact(lead);
  const existingCustomer = leadCustomer(lead);
  const hasCustomer = Boolean(lead?.customerId || existingCustomer);
  const invalidContact = Boolean(lead && !hasCustomer && !contact.complete);
  const displayName = contact.name || lead?.title || "سرنخ";

  return (
    <Modal
      open={Boolean(lead)}
      onClose={() => { if (!busy) onClose(); }}
      labelledBy={titleId}
      dialogClassName="!max-w-[440px] p-5 text-right"
    >
      <div dir="rtl">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="grid place-items-center size-10 rounded-lg badge-solid-primary shrink-0">
              <i className="icon-user-check text-[19px]" />
            </span>
            <div className="min-w-0">
              <h2 id={titleId} className="font-display font-bold text-[15px]">تبدیل سرنخ به مشتری</h2>
              <p className="text-[11px] mt-1 u-color-text-tertiary">تأیید اطلاعات و ایجاد یا اتصال پرونده مشتری</p>
            </div>
          </div>
          <button type="button" className="header-icon-btn shrink-0" aria-label="بستن" onClick={onClose} disabled={busy}>
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="rounded-lg p-3.5 u-background-surface-sunken border u-border-color-border-subtle space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] u-color-text-tertiary">نام سرنخ</span>
            <span className="text-[12px] font-semibold truncate" title={displayName}>{displayName}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] u-color-text-tertiary">شماره تماس</span>
            <span className="text-[12px] font-semibold" dir="ltr">{contact.phone || "ثبت نشده"}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] u-color-text-tertiary">وضعیت بررسی مشتری</span>
            <span className="text-[12px] font-semibold truncate">{hasCustomer ? "پرونده مشتری موجود است" : "بررسی هنگام تبدیل"}</span>
          </div>
        </div>
        <p className="text-[12px] leading-6 u-color-text-tertiary mt-3">
          {lead?.customerId
            ? "این سرنخ قبلاً به مشتری متصل شده است؛ همان پرونده باز می‌شود."
            : hasCustomer
              ? "مشتری با این شماره موبایل قبلاً ثبت شده است؛ مشتری جدید ایجاد نمی‌شود و این سرنخ به همان پرونده متصل خواهد شد."
              : "اگر مشتری با این شماره موبایل وجود نداشته باشد، پرونده جدید ایجاد و سرنخ به آن متصل می‌شود."}
        </p>
        {invalidContact && (
          <div role="alert" className="rounded-lg border p-3 mt-3 border-[var(--color-warning-300)] text-[11.5px]">
            <div className="flex items-start gap-2">
              <i className="icon-triangle-alert text-[15px] u-color-color-warning-600 shrink-0" />
              <span>برای تبدیل سرنخ، نام و شماره همراه معتبر (۱۱ رقم، شروع با ۰۹) لازم است. ابتدا اطلاعات سرنخ را تکمیل کنید.</span>
            </div>
            {lead && <Link to={`${all_routes.leadView}/${lead.id}`} className="btn btn-outline btn-sm !text-[11px] mt-2" onClick={onClose}>تکمیل اطلاعات سرنخ</Link>}
          </div>
        )}
        {error && <p role="alert" className="rounded-lg p-3 mt-3 text-[11.5px] u-color-color-danger-600 u-background-surface-sunken">{error}</p>}
        <div className="flex items-center gap-2 mt-5">
          <button type="button" className="btn btn-primary !text-[12.5px] flex-1 justify-center" onClick={onConfirm} disabled={busy || invalidContact}>
            <i className={`${busy ? "icon-loader-circle animate-spin" : "icon-user-check"} text-[14px]`} />
            {busy ? "در حال تبدیل..." : "تأیید و تبدیل به مشتری"}
          </button>
          <button type="button" className="btn btn-outline !text-[12.5px] flex-1 justify-center" onClick={onClose} disabled={busy}>انصراف</button>
        </div>
      </div>
    </Modal>
  );
};

export default LeadConversionModal;
