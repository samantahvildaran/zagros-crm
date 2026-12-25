import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const ReminderCenter = () => {
  return (
    <>
      <Breadcrumb title="Reminder Center" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.invoicesList} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Reminder Center</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Automated dunning schedule for overdue invoices
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-bell-ring text-[13px]" />
            Send Now
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-7">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Reminder Sequence</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="grid place-items-center size-8 rounded-full font-bold text-[11px] u-background-color-primary-100_color-color-primary-700">
                    7d
                  </span>
                  <div className="flex-1">
                    <p className="text-[12.5px] font-semibold">Friendly reminder</p>
                    <p className="text-[11px] u-color-text-tertiary">7 days before due date</p>
                  </div>
                  <span className="badge-soft badge-success">ارسال‌شده</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="grid place-items-center size-8 rounded-full font-bold text-[11px] u-background-color-warning-100_color-color-warning-700">
                    0d
                  </span>
                  <div className="flex-1">
                    <p className="text-[12.5px] font-semibold">Due today notice</p>
                    <p className="text-[11px] u-color-text-tertiary">On due date</p>
                  </div>
                  <span className="badge-soft badge-success">ارسال‌شده</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-color-warning-50_border-1px-solid-color-warning-2">
                  <span className="grid place-items-center size-8 rounded-full font-bold text-[11px] u-background-color-warning-500_color-fff">
                    6d
                  </span>
                  <div className="flex-1">
                    <p className="text-[12.5px] font-semibold">Overdue escalation</p>
                    <p className="text-[11px] u-color-text-tertiary">6 days overdue &middot; sent today</p>
                  </div>
                  <span className="badge-soft badge-success">ارسال‌شده</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-[var(--surface-sunken)] opacity-[0.6]">
                  <span className="grid place-items-center size-8 rounded-full font-bold text-[11px] bg-[var(--surface-base)] text-[var(--text-tertiary)]">
                    14d
                  </span>
                  <div className="flex-1">
                    <p className="text-[12.5px] font-semibold">Final notice</p>
                    <p className="text-[11px] u-color-text-tertiary">Scheduled Jul 29, 2026</p>
                  </div>
                  <span className="badge-soft badge-neutral">زمان‌بندی‌شده</span>
                </div>
              </div>
            </div>
          </div>

          <div className="xl:col-span-5">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Message Preview</h2>
              <div className="rounded-lg p-4 u-background-surface-sunken">
                <p className="text-[12px] font-semibold mb-1.5">
                  Subject: Invoice INV-3421 is now 6 days overdue
                </p>
                <p className="text-[12px] u-color-text-secondary">
                  Hi Northwind Traders team, this is a reminder that invoice INV-3421 for $8,400.00 was due on
                  Jul 15, 2026 and remains unpaid. Please arrange payment at your earliest convenience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ReminderCenter;
