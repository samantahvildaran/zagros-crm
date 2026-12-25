import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { apiGet } from "../../../core/api/apiClient";
import type { FollowUpOptions } from "../../../core/api/salesFollowUpsApi";
import { all_routes } from "../../../routes/all_routes";
import { leadContact } from "./leadPresentation";
import { leadCustomer } from "./customerClassification";
import type { LeadApiRecord } from "./leadsModal";

type Props = {
  lead: LeadApiRecord | null;
  busy: boolean;
  error: string;
  onClose: () => void;
  onConfirm: (productId: number) => void;
};

/** Every follow-up requires a product; do not convert until one has been selected. */
export default function LeadToFollowUpModal({ lead, busy, error, onClose, onConfirm }: Props) {
  const titleId = useId();
  const [products, setProducts] = useState<FollowUpOptions["products"]>([]);
  const [productId, setProductId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (!lead) return;
    let live = true;
    setProducts([]);
    setProductId(null);
    setLoadError("");
    setLoading(true);
    void apiGet<FollowUpOptions>("/sales-followups/options")
      .then((result) => { if (live) setProducts(result.products || []); })
      .catch((reason) => {
        if (live) setLoadError(reason instanceof Error ? reason.message : "دریافت محصولات ناموفق بود.");
      })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [lead?.id, retry]);

  const contact = leadContact(lead);
  const customer = leadCustomer(lead);
  const hasCustomer = Boolean(lead?.customerId || customer);
  const invalidContact = Boolean(lead && !hasCustomer && !contact.complete);
  const selectedProductId = Number(productId);
  const validProduct = products.some((product) => product.id === selectedProductId);
  const close = () => { if (!busy) onClose(); };

  return (
    <Modal open={Boolean(lead)} onClose={close} labelledBy={titleId} dialogClassName="!max-w-[470px] p-5 text-right">
      <div dir="rtl" className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="icon-chip is-primary size-10 shrink-0"><i className="icon-arrow-left-right text-[18px]" aria-hidden="true" /></span>
            <div className="min-w-0">
              <h2 id={titleId} className="font-display text-[15px] font-bold">تبدیل سرنخ به پیگیری فروش</h2>
              <p className="mt-1 text-[11px] u-color-text-tertiary">ثبت پیگیری جدید و خروج سرنخ از فهرست فعال</p>
            </div>
          </div>
          <button type="button" className="header-icon-btn shrink-0" aria-label="بستن" disabled={busy} onClick={close}>
            <i className="icon-x text-[16px]" aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-2.5 rounded-lg border border-[var(--border-subtle)] p-3.5 u-background-surface-sunken">
          <div className="flex items-center justify-between gap-3 text-[12px]">
            <span className="u-color-text-tertiary">سرنخ</span>
            <span className="min-w-0 truncate font-semibold">{contact.name || lead?.title || "—"}</span>
          </div>
          <div className="flex items-center justify-between gap-3 text-[12px]">
            <span className="u-color-text-tertiary">شماره تماس</span>
            <span dir="ltr" className="font-semibold">{contact.phone || "—"}</span>
          </div>
        </div>
        <div>
          <label htmlFor="lead-conversion-product" className="mb-2 block text-[12px] font-semibold">
            محصول مورد پیگیری <span className="text-[var(--color-danger-600)]">*</span>
          </label>
          <Select
            inputId="lead-conversion-product"
            aria-label="انتخاب محصول مورد پیگیری"
            options={products.map((product) => ({ value: String(product.id), label: product.name }))}
            value={productId}
            onChange={setProductId}
            placeholder={loading ? "در حال دریافت محصولات…" : "انتخاب محصول"}
            isDisabled={busy || loading || Boolean(loadError)}
            isSearchable
          />
          <p className="mt-2 text-[11px] leading-5 u-color-text-tertiary">
            برای ثبت در فهرست پیگیری فروش، انتخاب محصول الزامی است. در صورت نیاز پرونده مشتری نیز ساخته یا متصل می‌شود.
          </p>
        </div>
        {invalidContact && (
          <div role="alert" className="rounded-lg border border-[var(--color-warning-300)] p-3 text-[11.5px] leading-6">
            برای تبدیل، نام و شماره موبایل معتبر لازم است.
            {lead && <Link className="ms-2 font-semibold underline" to={`${all_routes.leadView}/${lead.id}`} onClick={close}>تکمیل اطلاعات</Link>}
          </div>
        )}
        {loadError && (
          <p role="alert" className="text-[12px] u-color-color-danger-600">
            {loadError} <button type="button" className="underline" onClick={() => setRetry((value) => value + 1)}>تلاش مجدد</button>
          </p>
        )}
        {!loading && !loadError && products.length === 0 && <p role="alert" className="text-[12px] u-color-color-danger-600">محصول فعالی برای پیگیری یافت نشد.</p>}
        {error && <p role="alert" className="rounded-lg p-3 text-[12px] u-background-surface-sunken u-color-color-danger-600">{error}</p>}
        <div className="grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-4">
          <button type="button" className="btn btn-primary btn-sm w-full justify-center !text-[12px]" disabled={busy || invalidContact || !validProduct || loading} onClick={() => onConfirm(selectedProductId)}>
            <i className={busy ? "icon-loader-circle animate-spin" : "icon-arrow-left-right"} aria-hidden="true" />
            {busy ? "در حال انتقال…" : "تأیید و تبدیل"}
          </button>
          <button type="button" className="btn btn-outline btn-sm w-full justify-center !text-[12px]" disabled={busy} onClick={close}>انصراف</button>
        </div>
      </div>
    </Modal>
  );
}
