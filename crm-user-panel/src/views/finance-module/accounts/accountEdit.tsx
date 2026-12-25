import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const TYPE_OPTIONS = ["Checking", "Savings", "Credit"].map((value) => ({ value, label: value }));
const STATUS_OPTIONS = ["Active", "Frozen", "Closed"].map((value) => ({ value, label: value }));

const AccountEdit = () => {
  return (
    <>
      <Breadcrumb title="Edit Account" />
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.accountDetails} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Edit Account</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">
                <span className="flex items-center gap-1.5">
                  <i className="icon-check text-[11px] text-success-500" />
                  Autosaved 6s ago · Version 4
                </span>
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-lock text-[9px]" />
            Editing · changes tracked
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-4">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">اطلاعات عمومی</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Account Name <span className="text-danger-500">*</span>
                  </label>
                  <input type="text" defaultValue="Operating Account" className="w-full field-control" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Account Type <span className="text-danger-500">*</span>
                  </label>
                  <Select aria-label="Account type" options={TYPE_OPTIONS} defaultValue="Checking" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    وضعیت
                  </label>
                  <Select aria-label="وضعیت" options={STATUS_OPTIONS} defaultValue="Active" />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    مالک
                  </label>
                  <input type="text" defaultValue="Finance Team" className="w-full field-control" />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  توضیحات
                </label>
                <div className="mt-1.5 rounded-lg overflow-hidden border-subtle">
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
                    className="w-full p-3 text-[12.5px] outline-none bg-raised"
                    defaultValue="Primary operating account for day-to-day expenses."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <button type="button" className="btn btn-ghost !text-[12.5px] text-danger-600">
            <i className="icon-archive text-[13px]" />
            Archive Account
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
    </>
  );
};

export default AccountEdit;
