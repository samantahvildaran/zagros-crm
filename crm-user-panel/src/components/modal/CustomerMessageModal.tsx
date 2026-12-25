import { useEffect, useId, useState, type FormEvent } from "react";
import { apiPost } from "../../core/api/apiClient";
import Modal from "./Modal";

export const normalizeCustomerMobile = (value: string | null | undefined) => {
  const digits = String(value || "")
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632))
    .replace(/[^\d+]/g, "");
  if (digits.startsWith("+98")) return `0${digits.slice(3)}`;
  if (digits.startsWith("0098")) return `0${digits.slice(4)}`;
  if (digits.startsWith("98") && digits.length === 12) return `0${digits.slice(2)}`;
  if (digits.startsWith("9") && digits.length === 10) return `0${digits}`;
  return digits;
};

type CustomerMessageModalProps = {
  open: boolean;
  onClose: () => void;
  onSent?: () => void;
  customerId?: string | null;
  customerName: string;
  phone?: string | null;
  initialMessage?: string;
};

/** Shared customer-message form for customer profiles and sales-document details. */
export default function CustomerMessageModal({
  open, onClose, onSent, customerId, customerName, phone, initialMessage = "",
}: CustomerMessageModalProps) {
  const uid = useId();
  const titleId = `${uid}-title`;
  const fieldId = `${uid}-text`;
  const errorId = `${uid}-error`;
  const [messageText, setMessageText] = useState("");
  const [messageError, setMessageError] = useState("");
  const [sending, setSending] = useState(false);
  const phoneNumber = String(phone || "");

  useEffect(() => {
    if (!open) return;
    setMessageText(initialMessage.slice(0, 500));
    setMessageError("");
  }, [open, customerId, initialMessage]);

  const close = () => {
    if (sending) return;
    setMessageError("");
    onClose();
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const message = messageText.trim();
    if (!message) {
      setMessageError("متن پیام را وارد کنید.");
      return;
    }
    if (message.length > 500) {
      setMessageError("متن پیام نباید بیشتر از ۵۰۰ نویسه باشد.");
      return;
    }
    if (!customerId) {
      setMessageError("شناسه مشتری برای ارسال پیام مشخص نیست.");
      return;
    }
    if (!/^09\d{9}$/.test(normalizeCustomerMobile(phoneNumber))) {
      setMessageError("شماره موبایل معتبری برای این مشتری ثبت نشده است.");
      return;
    }

    setSending(true);
    setMessageError("");
    try {
      const response = await apiPost<{ success?: boolean }>(
        `/messaging/customers/${encodeURIComponent(customerId)}/send-message`,
        { message },
      );
      if (response?.success === false) throw new Error("ارسال پیام ناموفق بود.");
      setMessageText("");
      onSent?.();
      onClose();
    } catch (reason) {
      setMessageError(reason instanceof Error ? reason.message : "ارسال پیام ناموفق بود.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal open={open} onClose={close} dialogClassName="!max-w-[460px] p-5" labelledBy={titleId}>
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h2 id={titleId} className="font-display font-bold text-[15px]">ارسال پیام به مشتری</h2>
          <p className="text-[12px] mt-1 u-color-text-tertiary">{customerName}</p>
        </div>
        <button type="button" className="header-icon-btn" onClick={close} disabled={sending} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <form onSubmit={(event) => void submit(event)} noValidate>
        <div className="mb-4 rounded-lg u-background-surface-sunken p-3">
          <span className="block text-[11px] u-color-text-tertiary mb-1">شماره گیرنده</span>
          <span dir="ltr" className="block text-[13px] font-semibold">{phoneNumber}</span>
        </div>
        <label htmlFor={fieldId} className="block text-[12px] font-semibold mb-1.5">
          متن پیام <span className="u-color-color-danger-600">*</span>
        </label>
        <textarea
          id={fieldId}
          value={messageText}
          onChange={(event) => { setMessageText(event.target.value); if (messageError) setMessageError(""); }}
          rows={5}
          maxLength={500}
          className="field-control w-full min-h-[110px] resize-y py-2.5"
          placeholder="متن پیام خود را وارد کنید..."
          aria-invalid={Boolean(messageError)}
          aria-describedby={messageError ? errorId : undefined}
          disabled={sending}
          autoFocus
        />
        {messageError ? (
          <p id={errorId} role="alert" className="text-[11.5px] mt-1.5 u-color-color-danger-600">{messageError}</p>
        ) : null}
        <div className="flex items-center justify-end gap-2 mt-5">
          <button type="submit" className="btn btn-primary !text-[12.5px]" disabled={sending}>
            {sending ? <i className="icon-loader-circle animate-spin text-[14px]" aria-hidden="true" /> : <i className="icon-send text-[13px]" aria-hidden="true" />}
            {sending ? "در حال ارسال..." : "ارسال"}
          </button>
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={close} disabled={sending}>انصراف</button>
        </div>
      </form>
    </Modal>
  );
}
