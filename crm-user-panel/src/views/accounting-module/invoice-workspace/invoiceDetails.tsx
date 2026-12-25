import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { CreditNoteModal } from "./invoicesModal";

const InvoiceDetails = () => {
  const [creditNoteOpen, setCreditNoteOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Invoice Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="animate-rise-in">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
            {/* Identity */}
            <div className="surface-card p-5 lg:p-6 h-full flex flex-col">
              <div className="flex items-start gap-3">
                <Link to={all_routes.invoicesList} className="header-icon-btn shrink-0" aria-label="بازگشت">
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                      Invoice
                    </p>
                    <span className="inv-status-chip">
                      <span className="dot" />
                      Overdue · 6 days
                    </span>
                  </div>
                  <h1 className="inv-hero-id font-mono font-bold text-[26px] mt-1">INV-3421</h1>
                  <p className="text-[12.5px] mt-1.5 u-color-text-secondary">Northwind Traders</p>
                  <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                    Issued Jun 15, 2026 · Due Jul 15, 2026 · Net 30
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-5 border-t u-border-color-border-subtle">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                    PO Number
                  </p>
                  <p className="text-[13px] font-semibold mt-1">PO-88214</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                    روش پرداخت
                  </p>
                  <p className="text-[13px] font-semibold mt-1">Bank Transfer</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                    ارز
                  </p>
                  <p className="text-[13px] font-semibold mt-1">ریال</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                    مالک
                  </p>
                  <p className="text-[13px] font-semibold mt-1">Lena Novak</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-auto pt-5">
                <span className="badge-soft badge-neutral !text-[10.5px]">
                  <i className="icon-repeat text-[9px]" />
                  Recurring
                </span>
                <span className="badge-soft badge-info !text-[10.5px]">
                  <i className="icon-tag text-[9px]" />
                  سازمانی
                </span>
                <span className="badge-soft badge-warning !text-[10.5px]">
                  <i className="icon-clock-alert text-[9px]" />
                  3rd late payer
                </span>
              </div>
            </div>
            {/* Summary / actions */}
            <div className="inv-summary-card p-4">
              <div className="flex items-center gap-1.5 mb-4">
                <button
                  type="button"
                  className="header-icon-btn !size-8"
                  title="چاپ"
                  aria-label="چاپ"
                  onClick={() => window.print()}
                >
                  <i className="icon-printer text-[14px]" />
                </button>
                <button
                  type="button"
                  className="btn btn-outline !text-[11.5px] !py-1.5 flex-1 justify-center"
                  onClick={() => setCreditNoteOpen(true)}
                >
                  <i className="icon-receipt text-[12px]" />
                  Credit Note
                </button>
                <Link to={all_routes.reminderCenter} className="btn !text-[11.5px] !py-1.5 flex-1 justify-center">
                  <i className="icon-bell-ring text-[12px]" />
                  Remind
                </Link>
              </div>
              <p className="text-[10.5px] font-semibold uppercase tracking-wide u-color-color-warning-700">
                Total Due
              </p>
              <p className="text-[30px] font-display font-extrabold font-mono leading-none mt-1 u-color-color-warning-700">
                $8,400.00
              </p>
              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] space-y-1.5">
                <div className="inv-summary-row flex items-center justify-between py-1 text-[12px]">
                  <span className="u-color-text-tertiary">جمع جزء</span>
                  <span className="font-semibold font-mono">$8,400.00</span>
                </div>
                <div className="inv-summary-row flex items-center justify-between py-1 text-[12px]">
                  <span className="u-color-text-tertiary">Tax</span>
                  <span className="font-semibold font-mono">$0.00</span>
                </div>
                <div className="inv-summary-row flex items-center justify-between py-1 text-[12px]">
                  <span className="u-color-text-tertiary">Paid To Date</span>
                  <span className="font-semibold font-mono u-color-color-success-600">$0.00</span>
                </div>
                <div className="inv-summary-row flex items-center justify-between py-1 text-[12px]">
                  <span className="u-color-text-tertiary">Reminders Sent</span>
                  <span className="font-semibold font-mono">2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Payment status */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Payment Progress</h2>
                <span className="text-[11.5px] u-color-text-tertiary">6 days past due</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full u-background-color-warning-500 w-[50%]" />
              </div>
              <div className="flex items-center justify-between mt-2 text-[11.5px] u-color-text-tertiary">
                <span>$4,200.00 collected</span>
                <span>$4,200.00 outstanding</span>
              </div>
            </div>
            {/* Invoice document */}
            <div className="surface-card p-6">
              <div className="flex items-start justify-between pb-5 mb-5 border-b u-border-color-border-subtle">
                <div>
                  <p className="font-display font-bold text-[16px]">Radasoft Inc.</p>
                  <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                    142 Market Street, Suite 400
                    <br />
                    San Francisco, CA 94103
                  </p>
                </div>
                <div className="text-end">
                  <p className="text-[11px] u-color-text-tertiary">Invoice</p>
                  <p className="font-display font-bold text-[20px]">INV-3421</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Bill To</p>
                  <p className="text-[13px] font-semibold mt-0.5">Northwind Traders</p>
                  <p className="text-[11.5px] u-color-text-tertiary">billing@northwindtraders.com</p>
                </div>
                <div className="text-end">
                  <p className="text-[11px] u-color-text-tertiary">سررسید</p>
                  <p className="text-[13px] font-semibold mt-0.5 u-color-color-danger-600">Jul 15, 2026</p>
                </div>
              </div>
              <table className="w-full text-[12.5px]">
                <thead>
                  <tr className="u-border-bottom-1px-solid-border-subtle">
                    <th className="text-start pb-2 font-semibold u-color-text-tertiary" scope="col">
                      توضیحات
                    </th>
                    <th className="text-end pb-2 font-semibold u-color-text-tertiary" scope="col">
                      تعداد
                    </th>
                    <th className="text-end pb-2 font-semibold u-color-text-tertiary" scope="col">
                      نرخ
                    </th>
                    <th className="text-end pb-2 font-semibold u-color-text-tertiary" scope="col">
                      مبلغ
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="u-border-bottom-1px-solid-border-subtle">
                    <td className="py-2.5">Enterprise Plan — Annual</td>
                    <td className="py-2.5 text-end">1</td>
                    <td className="py-2.5 text-end">$7,200.00</td>
                    <td className="py-2.5 text-end">$7,200.00</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">Onboarding &amp; Setup</td>
                    <td className="py-2.5 text-end">1</td>
                    <td className="py-2.5 text-end">$1,200.00</td>
                    <td className="py-2.5 text-end">$1,200.00</td>
                  </tr>
                </tbody>
              </table>
              <div className="flex justify-end mt-4 pt-4 border-t u-border-color-border-subtle">
                <div className="w-56 space-y-1.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">جمع جزء</span>
                    <span>$8,400.00</span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">Tax (0%)</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex items-center justify-between text-[14px] font-bold pt-1.5 border-t u-border-color-border-subtle">
                    <span>مبلغ قابل پرداخت</span>
                    <span>$8,400.00</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Payment history */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">Payment History</h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-file-text text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">INV-3018 · Q1 renewal</p>
                    <p className="text-[11px] u-color-text-tertiary">Paid 4 days late · Bank Transfer</p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0 u-color-color-success-600">$7,200.00</p>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-file-text text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">INV-2764 · Onboarding package</p>
                    <p className="text-[11px] u-color-text-tertiary">Paid on time · Bank Transfer</p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0 u-color-color-success-600">$4,500.00</p>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-file-text text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">INV-2410 · Initial contract</p>
                    <p className="text-[11px] u-color-text-tertiary">Paid 9 days late · Bank Transfer</p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0 u-color-color-success-600">$6,000.00</p>
                </div>
              </div>
              <div className="p-5 pt-3.5 flex items-center justify-between u-border-top-1px-solid-border-subtle">
                <p className="text-[11.5px] u-color-text-tertiary">Lifetime billed to Northwind Traders</p>
                <p className="text-[13px] font-bold">$62,900.00</p>
              </div>
            </div>
            {/* Notes */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">یادداشت‌های داخلی</h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-08.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Lena Novak profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Lena Novak</span>{" "}
                      <span className="u-color-text-tertiary">· 3 days ago</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Northwind's AP contact confirmed the invoice is in their approval queue — expect payment
                      within the week.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="افزودن یادداشت داخلی…"
                  aria-label="Add an internal note"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">مشتری</h2>
                <Link to={all_routes.companyView} className="text-[11px] font-semibold u-color-color-primary-600">
                  View Profile
                </Link>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-10 shrink-0">
                  <i className="icon-building-2 text-[16px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">Northwind Traders</span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    billing@northwindtraders.com
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (415) 555-0132
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-receipt text-[12px]" />9 invoices · $62,900 lifetime
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-calendar text-[12px]" />
                  Client since Aug 2023
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link to={all_routes.email} className="btn btn-outline !text-[11.5px] flex-1">
                  <i className="icon-mail text-[12px]" />
                  ایمیل
                </Link>
                <Link to={all_routes.voiceCall} className="btn btn-outline !text-[11.5px] flex-1">
                  <i className="icon-phone text-[12px]" />
                  Call
                </Link>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">Approval Status</h2>
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-7 rounded-full u-background-color-success-500_color-fff">
                  <i className="icon-check text-[12px]" />
                </span>
                <span className="text-[12.5px] font-medium">Approved by Sofia Reyes · Jun 14, 2026</span>
              </div>
              <Link
                to={all_routes.invoiceApproval}
                className="text-[11.5px] font-semibold mt-2 inline-block u-color-color-primary-600"
              >
                View full approval flow →
              </Link>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">پیوست‌ها</h2>
              <Link to={all_routes.invoiceAttachments} className="flex items-center gap-2.5 hover:underline">
                <i className="icon-paperclip text-[13px] u-color-text-tertiary" />
                <span className="text-[12.5px] flex-1">3 files attached</span>
                <i className="icon-chevron-right text-[12px] u-color-text-tertiary" />
              </Link>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">Digital Signature</h2>
              <Link
                to={all_routes.digitalSignature}
                className="btn btn-outline !text-[12px] !py-1.5 w-full justify-center"
              >
                <i className="icon-signature text-[12px]" />
                View Signed Copy
              </Link>
            </div>
          </div>
        </div>
      </main>

      <CreditNoteModal
        open={creditNoteOpen}
        onClose={() => setCreditNoteOpen(false)}
        invoiceId="INV-3421"
        customer="Northwind Traders"
      />
    </>
  );
};

export default InvoiceDetails;
