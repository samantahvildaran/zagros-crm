import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const TransferApproval = () => {
  return (
    <>
      <Breadcrumb title="Transfer Approval Flow" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.transferCenter} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Transfer Approval Flow</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Wire to Northstar Supplies · $6,140.00
            </p>
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <span className="grid place-items-center size-8 rounded-full u-background-color-success-500_color-fff">
                <i className="icon-check text-[13px]" />
              </span>
              <span className="text-[10.5px] font-semibold text-center">ارسال‌شده</span>
            </div>
            <div className="flex-1 h-0.5 mx-2 u-background-color-primary-400" />
            <div className="flex flex-col items-center gap-1.5">
              <span className="grid place-items-center size-8 rounded-full font-bold text-[12px] u-background-color-primary-600_color-fff">
                2
              </span>
              <span className="text-[10.5px] font-semibold text-center">Manager Approval</span>
            </div>
            <div className="flex-1 h-0.5 mx-2 u-background-border-default" />
            <div className="flex flex-col items-center gap-1.5">
              <span className="grid place-items-center size-8 rounded-full font-bold text-[12px] u-background-surface-sunken_color-text-tertiary">
                3
              </span>
              <span className="text-[10.5px] font-semibold text-center u-color-text-tertiary">
                Sent to Bank
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Transfer Details</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Beneficiary</p>
                  <p className="text-[13px] font-semibold mt-0.5">Northstar Supplies</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">مبلغ</p>
                  <p className="text-[13px] font-semibold mt-0.5">$6,140.00</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Requested By</p>
                  <p className="text-[13px] font-semibold mt-0.5">Lena Novak</p>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Decision</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="btn btn-outline !text-[12.5px] flex-1 u-color-color-danger-600_border-color-color-danger-300"
                >
                  رد
                </button>
                <button type="button" className="btn btn-primary !text-[12.5px] flex-1">
                  <i className="icon-check text-[12px]" />
                  تأیید
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default TransferApproval;
