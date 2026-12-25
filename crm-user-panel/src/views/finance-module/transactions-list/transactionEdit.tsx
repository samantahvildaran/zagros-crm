import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const ACCOUNT_OPTIONS = ["Operating Account", "Payroll Reserve"].map((value) => ({ value, label: value }));
const STATUS_OPTIONS = ["Completed", "Pending", "Failed"].map((value) => ({ value, label: value }));

const TransactionEdit = () => {
  const navigate = useNavigate();
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  return (
    <>
      <Breadcrumb title="Edit Transaction" />
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.transactionDetails} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Edit Transaction · TXN-88231</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <i className="icon-check text-[11px] u-color-color-success-500" />
                  Autosaved just now · Version 2
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">Transaction Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    حساب کاربری
                  </label>
                  <Select aria-label="حساب کاربری" options={ACCOUNT_OPTIONS} defaultValue="Operating Account" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    مبلغ (ریال)
                  </label>
                  <AmountInput defaultValue="$48,200.00" className="w-full field-control" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    وضعیت
                  </label>
                  <Select aria-label="وضعیت" options={STATUS_OPTIONS} defaultValue="Completed" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    مرجع
                  </label>
                  <input type="text" defaultValue="PO-8821" className="w-full field-control" />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  توضیحات
                </label>
                <textarea
                  rows={3}
                  className="w-full p-3 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  defaultValue="Final payment for PO-8821. Confirmed with supplier via email."
                />
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">تاریخچه نسخه‌ها</h2>
              <div className="timeline-rail">
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-primary" />
                  <p className="text-[12.5px] font-semibold">Version 2 (current)</p>
                  <p className="text-[11px] u-color-text-tertiary">Marco Diaz · Jul 20, 2026</p>
                </div>
                <div className="relative ps-4">
                  <span className="timeline-dot badge-solid-neutral" />
                  <p className="text-[12.5px] font-semibold">Transaction created</p>
                  <p className="text-[11px] u-color-text-tertiary">Jul 20, 2026, 10:24 AM</p>
                  <button type="button" className="text-[11px] font-semibold mt-1 u-color-color-primary-600">
                    <i className="icon-rotate-ccw text-[10px]" /> Restore this version
                  </button>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">ردپای ممیزی</h2>
              <p className="text-[12px]">
                <span className="font-semibold">وضعیت</span> changed from <em>در انتظار</em> to <em>تکمیل‌شده</em>
              </p>
              <p className="text-[11px] mt-1 u-color-text-tertiary">By Marco Diaz · Jul 20, 2026, 10:26 AM</p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <button
            type="button"
            className="btn btn-ghost !text-[12.5px] u-color-color-danger-600"
            onClick={() =>
              setDeleteRequest({
                title: "Delete transaction?",
                message: "This action cannot be undone. The transaction will be permanently removed.",
                onConfirm: () => navigate(all_routes.transactionsList),
              })
            }
          >
            <i className="icon-trash-2 text-[13px]" />
            حذف
          </button>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-check text-[13px]" />
              ذخیره تغییرات
            </button>
          </div>
        </div>
      </div>

      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
    </>
  );
};

export default TransactionEdit;
