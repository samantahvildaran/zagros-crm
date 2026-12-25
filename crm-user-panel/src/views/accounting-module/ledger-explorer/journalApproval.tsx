import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const JournalApproval = () => {
  const [note, setNote] = useState("");

  return (
    <>
      <Breadcrumb title="Journal Approval" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.ledgerExplorer} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Journal Approval</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">JE-08422 &middot; AWS invoice &mdash; June usage</p>
          </div>
        </div>

        <div className="surface-card p-5">
          <div className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <span className="grid place-items-center size-8 rounded-full u-background-color-success-500_color-fff">
                <i className="icon-check text-[13px]" />
              </span>
              <span className="text-[10.5px] font-semibold text-center">Drafted</span>
            </div>
            <div className="flex-1 h-0.5 mx-2 u-background-color-success-500" />
            <div className="flex flex-col items-center gap-1.5">
              <span className="grid place-items-center size-8 rounded-full u-background-color-success-500_color-fff">
                <i className="icon-check text-[13px]" />
              </span>
              <span className="text-[10.5px] font-semibold text-center">ارسال‌شده</span>
            </div>
            <div className="flex-1 h-0.5 mx-2 u-background-color-primary-400" />
            <div className="flex flex-col items-center gap-1.5">
              <span className="grid place-items-center size-8 rounded-full font-bold text-[12px] u-background-color-primary-600_color-fff">
                3
              </span>
              <span className="text-[10.5px] font-semibold text-center">Manager Review</span>
            </div>
            <div className="flex-1 h-0.5 mx-2 u-background-border-default" />
            <div className="flex flex-col items-center gap-1.5">
              <span className="grid place-items-center size-8 rounded-full font-bold text-[12px] u-background-surface-sunken_color-text-tertiary">
                4
              </span>
              <span className="text-[10.5px] font-semibold text-center u-color-text-tertiary">Posted</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Entry Summary</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">حساب کاربری</p>
                  <p className="text-[13px] font-semibold mt-0.5">6210 &middot; Cloud Infra</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">مبلغ</p>
                  <p className="text-[13px] font-semibold mt-0.5">$12,480.00</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Submitted By</p>
                  <p className="text-[13px] font-semibold mt-0.5">Jordan Blake</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 p-3 rounded-lg text-[12px] u-background-color-info-50_color-color-info-700">
                <i className="icon-info text-[13px]" />
                Requires approval because amount exceeds the $10,000 auto-post threshold.
              </div>
            </div>
          </div>

          <div className="xl:col-span-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Decision</h2>
              <textarea
                rows={3}
                placeholder="Optional approval note…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none mb-3 u-background-surface-sunken_border-1px-solid-border-subtle"
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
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

export default JournalApproval;
