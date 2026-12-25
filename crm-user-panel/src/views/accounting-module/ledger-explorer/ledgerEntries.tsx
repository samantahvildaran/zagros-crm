import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { LedgerAuditTrailModal } from "./ledgerExplorerModal";

const LedgerEntries = () => {
  const [auditTrailOpen, setAuditTrailOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Ledger Entries" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.ledgerExplorer}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <span className="icon-chip is-primary size-11">
              <i className="icon-book-open text-[18px]" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-[19px]">JE-08421</h1>
                <span className="badge-soft badge-success">Posted</span>
              </div>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                4010 · Sales Revenue · Posted Jul 21, 2026 by Lena Novak
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setAuditTrailOpen(true)}
            >
              <i className="icon-shield-check text-[13px]" />
              ردپای ممیزی
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-check text-[13px]" />
              تأیید
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
                <h2 className="font-display font-bold text-[14px]">ردیف‌های دفتر</h2>
                <span className="text-[11px] inline-flex items-center gap-1 u-color-text-tertiary">
                  <i className="icon-mouse-pointer-click text-[11px]" />
                  Click any cell to edit inline
                </span>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[700px]">
                  <thead>
                    <tr>
                      <th scope="col">حساب کاربری</th>
                      <th scope="col">Memo</th>
                      <th scope="col">بدهکار</th>
                      <th scope="col">بستانکار</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold">4010 · Sales Revenue</td>
                      <td
                        className="cursor-text u-color-text-tertiary"
                        contentEditable="true"
                      >
                        July SaaS subscription batch
                      </td>
                      <td className="u-color-text-tertiary">—</td>
                      <td
                        className="font-semibold cursor-text"
                        contentEditable="true"
                      >
                        $48,200.00
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">1010 · Operating Cash</td>
                      <td
                        className="cursor-text u-color-text-tertiary"
                        contentEditable="true"
                      >
                        Received in checking
                      </td>
                      <td
                        className="font-semibold cursor-text"
                        contentEditable="true"
                      >
                        $48,200.00
                      </td>
                      <td className="u-color-text-tertiary">—</td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr className="[border-top:2px_solid_var(--border-default)]">
                      <td colSpan={2} className="text-end font-bold">
                        Totals
                      </td>
                      <td className="font-bold">$48,200.00</td>
                      <td className="font-bold">$48,200.00</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="font-display font-bold text-[14px]">نظرات</h2>
                <span className="badge-soft badge-neutral">3</span>
              </div>
              <div className="space-y-3.5">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-20.jpg"
                    className="size-7 rounded-full shrink-0"
                    alt="Lena Novak avatar"
                  />
                  <div className="flex-1 rounded-lg p-2.5 u-background-surface-sunken">
                    <p className="text-[12px] font-semibold">Lena Novak</p>
                    <p className="text-[12.5px] mt-0.5">
                      Confirmed against Stripe payout report — matches exactly.{" "}
                      <span className="font-semibold u-color-color-primary-600">
                        @sofia.reyes
                      </span>{" "}
                      please close the review flag.
                    </p>
                    <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                      2 hours ago
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-7 rounded-full shrink-0"
                  alt="Sofia Reyes avatar"
                />
                <input
                  type="text"
                  placeholder="Add a comment… use @ to mention"
                  className="flex-1 py-2 px-3 rounded-full text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                پیوست‌ها
              </h2>
              <div className="flex items-center gap-2.5">
                <i className="icon-paperclip text-[13px] u-color-text-tertiary" />
                <span className="text-[12.5px] flex-1">Stripe_Payout_Jul21.pdf</span>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label="دانلود"
                >
                  <i className="icon-download text-[12px]" />
                </button>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Collaborators
              </h2>
              <div className="flex items-center -space-x-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-20.jpg"
                  className="size-8 rounded-full border-2 u-border-color-surface-base"
                  alt="Lena Novak avatar"
                />
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-8 rounded-full border-2 u-border-color-surface-base"
                  alt="Sofia Reyes avatar"
                />
                <span className="grid place-items-center size-8 rounded-full border-2 text-[10px] font-semibold border-[var(--surface-base)] bg-[var(--surface-sunken)] text-[var(--text-tertiary)]">
                  +2
                </span>
              </div>
              <p className="text-[11px] mt-2 inline-flex items-center gap-1.5 u-color-text-tertiary">
                <span className="size-1.5 rounded-full u-background-color-success-500" />
                Sofia Reyes is viewing this entry
              </p>
            </div>
          </div>
        </div>
      </main>

      <LedgerAuditTrailModal open={auditTrailOpen} onClose={() => setAuditTrailOpen(false)} />
    </>
  );
};

export default LedgerEntries;
