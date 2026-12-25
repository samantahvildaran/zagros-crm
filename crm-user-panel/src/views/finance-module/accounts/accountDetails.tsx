import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import { all_routes } from "../../../routes/all_routes";

type ActivityItem = {
  chip: string;
  icon: string;
  title: string;
  detail?: string;
  by: string;
  byIcon?: string;
  byInitials?: string;
  byClass: string;
  time: string;
};

const ACTIVITY_LOG: { group: string; items: ActivityItem[] }[] = [
  {
    group: "Today",
    items: [
      {
        chip: "is-success",
        icon: "icon-arrow-down-to-line",
        title: "Deposit received",
        detail: "+$12,400.00",
        by: "System",
        byIcon: "icon-cog",
        byClass: "u-background-surface-sunken_color-text-tertiary",
        time: "2h ago",
      },
    ],
  },
  {
    group: "Yesterday",
    items: [
      {
        chip: "is-danger",
        icon: "icon-arrow-up-from-line",
        title: "Wire transfer sent",
        detail: "-$3,150.00",
        by: "Amelia Hart",
        byInitials: "AH",
        byClass: "u-background-color-primary-500",
        time: "4:15 PM",
      },
    ],
  },
  {
    group: "Earlier",
    items: [
      {
        chip: "is-info",
        icon: "icon-settings-2",
        title: "Account nickname updated",
        by: "Marcus Lee",
        byInitials: "ML",
        byClass: "u-background-color-info-500",
        time: "4d ago",
      },
      {
        chip: "is-neutral",
        icon: "icon-sparkle",
        title: "Account opened",
        by: "Amelia Hart",
        byInitials: "AH",
        byClass: "u-background-color-primary-500",
        time: "6d ago",
      },
    ],
  },
];

const AccountDetails = () => {
  const [status, setStatus] = useState<"active" | "frozen">("active");
  const [activityOpen, setActivityOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [freezeOpen, setFreezeOpen] = useState(false);
  const [successNotice, setSuccessNotice] = useState<SuccessNotice | null>(
    null,
  );

  const exportStatement = () =>
    setSuccessNotice({
      title: "Statement exported",
      message: "The latest statement has been generated as a PDF.",
    });

  const freezeAccount = () => {
    setFreezeOpen(false);
    setStatus("frozen");
    setSuccessNotice({
      title: "Account frozen",
      message:
        "Operating Account (****4821) has been frozen. Outgoing transactions are now blocked.",
    });
  };

  return (
    <>
      <Breadcrumb title="Account Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="h-1 u-background-color-primary-500" />
          <div className="p-4 lg:p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <Link
                  to={all_routes.accounts}
                  className="header-icon-btn"
                  aria-label="بازگشت"
                >
                  <i className="icon-arrow-left text-[15px]" />
                </Link>
                <span className="icon-chip is-primary size-10 shrink-0">
                  <i className="icon-landmark text-[17px]" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="font-display font-bold text-[17px] truncate">
                      Operating Account
                    </h1>
                    {status === "frozen" ? (
                      <span className="badge-soft badge-neutral !bg-white/15 !text-white">
                        <i className="icon-snowflake text-[9px]" />
                        مسدود
                      </span>
                    ) : (
                      <span className="badge-soft badge-success">
                        <i className="icon-check text-[9px]" />
                        فعال
                      </span>
                    )}
                    <span className="badge-soft badge-info">
                      <i className="icon-shield-check text-[9px]" />
                      KYC Verified
                    </span>
                  </div>
                  <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                    ****4821 · Checking · Finance Team · Opened Jan 4, 2022
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  className="btn btn-outline !text-[12.5px]"
                  onClick={() => setActivityOpen(true)}
                >
                  <i className="icon-history text-[13px]" />
                  گزارش فعالیت
                </button>
                <div className="hs-dropdown [--placement:bottom-end] relative">
                  <button
                    type="button"
                    className="hs-dropdown-toggle btn btn-outline !text-[12.5px]"
                    aria-haspopup="menu"
                    aria-expanded="false"
                  >
                    عملیات
                    <i className="icon-chevron-down text-[9px] opacity-70" />
                  </button>
                  <div
                    className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <Link
                      to={all_routes.accountEdit}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    >
                      <i className="icon-edit text-[14px] u-color-color-primary-600" />
                      Edit Account
                    </Link>
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                      onClick={() => setSettingsOpen(true)}
                    >
                      <i className="icon-settings-2 text-[14px] u-color-color-primary-600" />
                      تنظیمات
                    </button>
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                      onClick={exportStatement}
                    >
                      <i className="icon-file-text text-[14px] u-color-color-primary-600" />
                      Export Statement
                    </button>
                    <div className="my-1 h-px u-background-border-subtle" />
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                      onClick={() => setFreezeOpen(true)}
                    >
                      <i className="icon-snowflake text-[14px]" />
                      Freeze Account
                    </button>
                  </div>
                </div>
                <Link
                  to={all_routes.accountEdit}
                  className="btn btn-primary !text-[12.5px]"
                >
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t u-border-color-border-subtle">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] bg-sunken">
                <span className="u-color-text-tertiary">Current Balance</span>
                <span className="font-display font-bold">$482,600.00</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] bg-sunken">
                <span className="u-color-text-tertiary">در دسترس</span>
                <span className="font-display font-bold">$470,100.00</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] bg-sunken">
                <span className="u-color-text-tertiary">Monthly Inflow</span>
                <span className="font-display font-bold u-color-color-success-600">
                  $212,400
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] bg-sunken">
                <span className="u-color-text-tertiary">Monthly Outflow</span>
                <span className="font-display font-bold u-color-color-danger-600">
                  $168,950
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] bg-sunken">
                <span className="u-color-text-tertiary">Engagement Score</span>
                <span className="font-display font-bold u-color-color-primary-600">
                  92/100
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Account Information
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-[11px] text-tertiary">Current Balance</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    $482,600.00
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-tertiary">موجودی قابل استفاده</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    $470,100.00
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-tertiary">ارز</p>
                  <p className="text-[14px] font-semibold mt-0.5">ریال</p>
                </div>
                <div>
                  <p className="text-[11px] text-tertiary">Opened</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    Jan 4, 2022
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-tertiary">Routing Number</p>
                  <p className="text-[14px] font-semibold mt-0.5">021000021</p>
                </div>
                <div>
                  <p className="text-[11px] text-tertiary">مالک</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    Finance Team
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-tertiary">IBAN</p>
                  <p className="text-[14px] font-semibold mt-0.5 font-mono">
                    US64 SVBK 1000 0004 821
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-tertiary">SWIFT/BIC</p>
                  <p className="text-[14px] font-semibold mt-0.5 font-mono">
                    SVBKUS6S
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-tertiary">
                    Interest Rate (APY)
                  </p>
                  <p className="text-[14px] font-semibold mt-0.5">0.15%</p>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-1">
                Account Health
              </h2>
              <p className="text-[11.5px] mb-4 u-color-text-tertiary">
                Balance thresholds, reconciliation and compliance posture
              </p>
              <div className="grid grid-cols-2 gap-x-5 gap-y-3">
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold">Liquidity Buffer</span>
                    <span className="u-color-text-tertiary">96%</span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[96%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold">تطبیق حساب‌ها</span>
                    <span className="u-color-text-tertiary">88%</span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[88%] bg-[var(--color-info-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold">مصرف بودجه</span>
                    <span className="u-color-text-tertiary">74%</span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[74%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold">Compliance Score</span>
                    <span className="u-color-text-tertiary">100%</span>
                  </div>
                  <div className="h-1.5 rounded-full u-background-surface-sunken">
                    <div className="h-full rounded-full w-[100%] bg-[var(--color-primary-500)]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-4 pb-0">
                <h2 className="font-display font-bold text-[14px]">
                  تراکنش‌های اخیر
                </h2>
                <Link
                  to={all_routes.transactionsList}
                  className="text-[11.5px] font-semibold text-primary-600"
                >
                  مشاهده همه
                </Link>
              </div>
              <div className="overflow-x-auto scroll-thin p-4">
                <table className="data-table w-full min-w-[560px]">
                  <thead>
                    <tr>
                      <th scope="col">مرجع</th>
                      <th scope="col">توضیحات</th>
                      <th scope="col">مبلغ</th>
                      <th scope="col">وضعیت</th>
                      <th scope="col">تاریخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold">TXN-88231</td>
                      <td>Payment to Nova Components</td>
                      <td className="font-semibold">-$48,200.00</td>
                      <td>
                        <span className="badge-soft badge-success">
                          تکمیل‌شده
                        </span>
                      </td>
                      <td className="text-tertiary">Jul 20</td>
                    </tr>
                    <tr>
                      <td className="font-semibold">TXN-88230</td>
                      <td>Customer payment – Vantage</td>
                      <td className="font-semibold text-success-600">
                        +$42,000.00
                      </td>
                      <td>
                        <span className="badge-soft badge-neutral">
                          در انتظار
                        </span>
                      </td>
                      <td className="text-tertiary">Jul 20</td>
                    </tr>
                    <tr>
                      <td className="font-semibold">TXN-88198</td>
                      <td>Office lease payment</td>
                      <td className="font-semibold">-$12,400.00</td>
                      <td>
                        <span className="badge-soft badge-success">
                          تکمیل‌شده
                        </span>
                      </td>
                      <td className="text-tertiary">Jul 15</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-4 pb-0">
                <h2 className="font-display font-bold text-[14px]">
                  Upcoming Scheduled Payments
                </h2>
                <span className="badge-soft badge-warning">
                  3 due this week
                </span>
              </div>
              <div className="divide-y divide-[var(--border-subtle)] mt-3">
                <div className="flex items-center gap-3 px-4 py-3">
                  <span className="icon-chip is-warning size-9 shrink-0">
                    <i className="icon-building-2 text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Office lease payment
                    </p>
                    <p className="text-[11px] text-tertiary flex items-center gap-1.5">
                      Due Jul 28
                      <span className="badge-soft badge-warning !text-[9.5px] !py-0 !px-1.5">
                        3 days
                      </span>
                    </p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0">
                    -$12,400.00
                  </p>
                </div>
                <div className="flex items-center gap-3 px-4 py-3">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-scale text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Payroll disbursement
                    </p>
                    <p className="text-[11px] text-tertiary flex items-center gap-1.5">
                      Due Jul 30
                      <span className="badge-soft badge-neutral !text-[9.5px] !py-0 !px-1.5">
                        5 days
                      </span>
                    </p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0">
                    -$86,200.00
                  </p>
                </div>
                <div className="flex items-center gap-3 px-4 py-3">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-cloud text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      SaaS subscriptions bundle
                    </p>
                    <p className="text-[11px] text-tertiary flex items-center gap-1.5">
                      Due Aug 1
                      <span className="badge-soft badge-neutral !text-[9.5px] !py-0 !px-1.5">
                        7 days
                      </span>
                    </p>
                  </div>
                  <p className="text-[13px] font-semibold shrink-0">
                    -$4,180.00
                  </p>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Timeline
              </h2>
              <div className="step-rail">
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-primary size-6 shrink-0">
                    <i className="icon-coins text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Large debit processed
                    </p>
                    <p className="text-[11px] text-tertiary">
                      TXN-88231 · Jul 20, 10:24 AM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-arrow-down-to-line text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Deposit received
                    </p>
                    <p className="text-[11px] text-tertiary">
                      +$12,400.00 · Jul 19, 9:02 AM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-info size-6 shrink-0">
                    <i className="icon-edit text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Signatory updated
                    </p>
                    <p className="text-[11px] text-tertiary">
                      By Amelia Hart · Jul 12
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-neutral size-6 shrink-0">
                    <i className="icon-shield-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Annual compliance review passed
                    </p>
                    <p className="text-[11px] text-tertiary">
                      By Compliance Team · Jun 30
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Account opened
                    </p>
                    <p className="text-[11px] text-tertiary">Jan 4, 2022</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                نظرات
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-8 rounded-full shrink-0"
                    alt="Priya Sharma profile photo"
                  />
                  <div className="flex-1">
                    <p className="text-[12.5px]">
                      <span className="font-semibold">Priya Sharma</span>{" "}
                      <span className="text-tertiary">2 days ago</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Flagged for review before the Q3 audit — balance looks
                      correct.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-color-subtle">
                <input
                  type="text"
                  placeholder="Add a comment…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                />
                <button
                  type="button"
                  className="btn btn-primary !text-[12px] !py-2"
                >
                  Post
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">
                  Account Owner
                </h2>
                <Link
                  to={all_routes.team}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  View Team
                </Link>
              </div>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Priya Sharma profile photo"
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Priya Sharma
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    priya.sharma@finomatic.com
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-briefcase text-[12px]" />
                  Head of Finance · Finance Team
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (503) 555-0148
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link
                  to={all_routes.email}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-mail text-[12px]" />
                  ایمیل
                </Link>
                <Link
                  to={all_routes.voiceCall}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-phone text-[12px]" />
                  Call
                </Link>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                Authorized Signatories
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-8 rounded-full object-cover shrink-0"
                    alt="Priya Sharma profile photo"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Priya Sharma
                    </p>
                    <p className="text-[10.5px] text-tertiary">
                      Primary signatory
                    </p>
                  </div>
                  <span className="badge-soft badge-success !text-[9.5px]">
                    فعال
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-8 rounded-full object-cover shrink-0"
                    alt="Amelia Hart profile photo"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Amelia Hart
                    </p>
                    <p className="text-[10.5px] text-tertiary">
                      Secondary signatory
                    </p>
                  </div>
                  <span className="badge-soft badge-success !text-[9.5px]">
                    فعال
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-user text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Marcus Lee
                    </p>
                    <p className="text-[10.5px] text-tertiary">
                      Approver, up to $10,000
                    </p>
                  </div>
                  <span className="badge-soft badge-neutral !text-[9.5px]">
                    Limited
                  </span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                Linked Accounts
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-piggy-bank text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Reserve Savings
                    </p>
                    <p className="text-[10.5px] text-tertiary">
                      ****7734 · $120,000.00
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-globe text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      EUR Multi-Currency
                    </p>
                    <p className="text-[10.5px] text-tertiary">
                      ****2210 · €38,420.00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                اسناد
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Account Opening Agreement.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Signatory Authorization.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                پیوست‌ها
              </h2>
              <div className="flex items-center justify-center p-6 rounded-lg border-2 border-dashed text-center u-border-color-border-default">
                <div>
                  <i className="icon-cloud-upload text-[20px] text-tertiary" />
                  <p className="text-[11.5px] mt-1.5 text-tertiary">
                    Drag files or click to upload
                  </p>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Beneficiaries
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="icon-chip is-neutral size-8">
                    <i className="icon-user text-[13px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Nova Components Ltd
                    </p>
                    <p className="text-[10.5px] text-tertiary">
                      Added Jun 2, 2026
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="icon-chip is-neutral size-8">
                    <i className="icon-user text-[13px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Cedarline Textiles
                    </p>
                    <p className="text-[10.5px] text-tertiary">
                      Added Apr 18, 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Linked Cards
              </h2>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-primary size-8">
                  <i className="icon-wallet-cards text-[13px]" />
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold">
                    Corporate Visa ****9021
                  </p>
                  <p className="text-[10.5px] text-tertiary">Expires 08/28</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Modal
        open={activityOpen}
        onClose={() => setActivityOpen(false)}
        dialogClassName="!max-w-[440px] !p-0 overflow-hidden"
      >
        <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
          <div>
            <h2 className="font-display font-bold text-[15px]">
              Operating Account Activity
            </h2>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">
              4 events · last updated 2 hours ago
            </p>
          </div>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="بستن"
            onClick={() => setActivityOpen(false)}
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="max-h-[420px] overflow-y-auto scroll-thin">
          {ACTIVITY_LOG.map((group) => (
            <div key={group.group}>
              <p className="px-4 pt-3 pb-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                {group.group}
              </p>
              {group.items.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors"
                >
                  <span className={`icon-chip ${item.chip} size-8 shrink-0`}>
                    <i className={`${item.icon} text-[14px]`} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      {item.title}
                      {item.detail && (
                        <span className="font-normal u-color-text-tertiary">
                          {" "}
                          · {item.detail}
                        </span>
                      )}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span
                        className={`grid place-items-center size-4 rounded-full text-[8px] font-bold shrink-0 ${item.byInitials ? "text-white" : ""} ${item.byClass}`}
                      >
                        {item.byInitials ?? (
                          <i className={`${item.byIcon} text-[8px]`} />
                        )}
                      </span>
                      <p className="text-[11px] u-color-text-tertiary">
                        {item.by}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10.5px] shrink-0 u-color-text-tertiary">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Modal>

      <Modal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        dialogClassName="!max-w-[440px] p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-[15px]">
            Account Settings
          </h2>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="بستن"
            onClick={() => setSettingsOpen(false)}
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-[11.5px] font-semibold block mb-1.5">
              Account Nickname
            </label>
            <input
              type="text"
              defaultValue="Operating Account"
              className="w-full px-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12.5px] font-semibold">Low balance alerts</p>
              <p className="text-[11px] u-color-text-tertiary">
                Notify when balance drops below threshold
              </p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12.5px] font-semibold">Auto-reconcile</p>
              <p className="text-[11px] u-color-text-tertiary">
                Match transactions automatically each night
              </p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
          </div>
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] order-last ms-auto"
              onClick={() => setSettingsOpen(false)}
            >
              انصراف
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => setSettingsOpen(false)}
            >
              ذخیره تغییرات
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        open={freezeOpen}
        onClose={() => setFreezeOpen(false)}
        dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
      >
        <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
          <i className="icon-snowflake text-[20px]" />
        </span>
        <p className="font-display font-bold text-[15px]">
          Freeze this account?
        </p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
          This will block all outgoing transactions on Operating Account
          (****4821) until it is manually unfrozen.
        </p>
        <div className="flex items-center gap-2 w-full mt-5">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px] flex-1"
            onClick={() => setFreezeOpen(false)}
          >
            Keep Active
          </button>
          <button
            type="button"
            className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
            onClick={freezeAccount}
          >
            Freeze Account
          </button>
        </div>
      </Modal>

      <SuccessModal
        notice={successNotice}
        onClose={() => setSuccessNotice(null)}
      />
    </>
  );
};

export default AccountDetails;
