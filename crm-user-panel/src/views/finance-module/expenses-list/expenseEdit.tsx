import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const CATEGORY_OPTIONS = ["Travel", "Meals"].map((value) => ({ value, label: value }));
const STATUS_OPTIONS = ["Pending", "Approved", "Rejected"].map((value) => ({ value, label: value }));

const ExpenseEdit = () => {
  const navigate = useNavigate();
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  return (
    <>
      <Breadcrumb title="Edit Expense" />
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.expenseDetails} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Edit Expense</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <i className="icon-check text-[11px] u-color-color-success-500" />
                  Autosaved just now
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">Expense Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    توضیحات
                  </label>
                  <input type="text" defaultValue="Flight to client site - NYC" className="w-full field-control" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    دسته‌بندی
                  </label>
                  <Select aria-label="دسته‌بندی" options={CATEGORY_OPTIONS} defaultValue="Travel" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    مبلغ (ریال)
                  </label>
                  <AmountInput defaultValue="$482.00" className="w-full field-control" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    وضعیت
                  </label>
                  <Select aria-label="وضعیت" options={STATUS_OPTIONS} defaultValue="Pending" />
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Change History</h2>
              <div className="timeline-rail">
                <div className="relative ps-4 pb-4">
                  <span className="timeline-dot badge-solid-primary" />
                  <p className="text-[12.5px] font-semibold">Amount corrected</p>
                  <p className="text-[11px] u-color-text-tertiary">Aisha Rahman · Jul 20, 2026</p>
                  <button type="button" className="text-[11px] font-semibold mt-1 u-color-color-primary-600">
                    <i className="icon-rotate-ccw text-[10px]" /> Restore this version
                  </button>
                </div>
                <div className="relative ps-4">
                  <span className="timeline-dot badge-solid-neutral" />
                  <p className="text-[12.5px] font-semibold">Expense submitted</p>
                  <p className="text-[11px] u-color-text-tertiary">Jul 19, 2026</p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">ردپای ممیزی</h2>
              <p className="text-[12px]">
                <span className="font-semibold">مبلغ</span> changed from $520.00 to $482.00
              </p>
              <p className="text-[11px] mt-1 u-color-text-tertiary">By Aisha Rahman · Jul 20, 2026</p>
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
                title: "Delete Expense?",
                message: "This will permanently remove this expense entry. This action cannot be undone.",
                onConfirm: () => navigate(all_routes.expensesList),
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

export default ExpenseEdit;
