import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import { all_routes } from "../../../routes/all_routes";

const LINE_ITEMS = [
  {
    chip: "is-info",
    icon: "icon-layers",
    name: "Cloud Infrastructure",
    detail: "AWS · GCP · Datadog",
    spent: "$142,600",
    total: "$180,000",
    pct: "79% used",
    barClass: "u-background-color-warning-500",
    barWidth: "w-[79%]",
  },
  {
    chip: "is-accent",
    icon: "icon-users",
    name: "Contractor Fees",
    detail: "4 active contractors",
    spent: "$128,800",
    total: "$220,000",
    pct: "59% used",
    barClass: "u-background-color-success-500",
    barWidth: "w-[58%]",
  },
  {
    chip: "is-primary",
    icon: "icon-wallet",
    name: "Tooling & Licenses",
    detail: "SaaS subscriptions · dev tools",
    spent: "$41,000",
    total: "$80,000",
    pct: "51% used",
    barClass: "u-background-color-primary-500",
    barWidth: "w-[50%]",
  },
  {
    chip: "is-danger",
    icon: "icon-plane",
    name: "Travel & Offsites",
    detail: "Team offsite · conferences",
    spent: "$18,600",
    total: "$20,000",
    pct: "93% used",
    barClass: "u-background-color-danger-500",
    barWidth: "w-[92%]",
  },
  {
    chip: "is-neutral",
    icon: "icon-graduation-cap",
    name: "Training & Certifications",
    detail: "Team upskilling budget",
    spent: "$9,400",
    total: "$15,000",
    pct: "63% used",
    barClass: "u-background-color-success-500",
    barWidth: "w-[62%]",
  },
  {
    chip: "is-warning",
    icon: "icon-shield",
    name: "Contingency Reserve",
    detail: "Unallocated buffer",
    spent: "$0",
    total: "$10,000",
    pct: "0% used",
    barClass: "u-background-color-primary-500",
    barWidth: "w-[0%]",
  },
];

const ACTIVITY_LOG = [
  {
    group: "This week",
    items: [
      {
        chip: "is-success",
        icon: "icon-badge-check",
        title: "Budget approved",
        by: "Amelia Hart",
        byInitials: "AH",
        byClass: "u-background-color-primary-500",
        time: "1d ago",
      },
      {
        chip: "is-accent",
        icon: "icon-git-branch-plus",
        title: "Revision submitted",
        detail: "v2",
        by: "Marcus Lee",
        byInitials: "ML",
        byClass: "u-background-color-accent-500",
        time: "2d ago",
      },
    ],
  },
  {
    group: "Earlier",
    items: [
      {
        chip: "is-info",
        icon: "icon-dollar-sign",
        title: "Allocation increased",
        detail: "$180,000 → $210,000",
        by: "Priya Nair",
        byInitials: "PN",
        byClass: "u-background-color-info-500",
        time: "5d ago",
      },
      {
        chip: "is-neutral",
        icon: "icon-sparkle",
        title: "Budget created",
        by: "Amelia Hart",
        byInitials: "AH",
        byClass: "u-background-color-primary-500",
        time: "9d ago",
      },
    ],
  },
];

const BudgetDetails = () => {
  const [frozen, setFrozen] = useState(false);
  const [activityOpen, setActivityOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [addLineItemOpen, setAddLineItemOpen] = useState(false);
  const [reviseOpen, setReviseOpen] = useState(false);
  const [freezeOpen, setFreezeOpen] = useState(false);
  const [note, setNote] = useState("");
  const [successNotice, setSuccessNotice] = useState<SuccessNotice | null>(
    null,
  );

  const addNote = () => {
    if (!note.trim()) return;
    setSuccessNotice({
      title: "Note added",
      message: "Your note has been added to this budget.",
    });
    setNote("");
  };

  const addLineItem = () => {
    setAddLineItemOpen(false);
    setSuccessNotice({
      title: "Line item added",
      message: "The new category has been added to this budget.",
    });
  };

  const submitRevise = () => {
    setReviseOpen(false);
    setSuccessNotice({
      title: "Revision submitted",
      message: "Your revision request has been sent for finance approval.",
    });
  };

  const freezeBudget = () => {
    setFreezeOpen(false);
    setFrozen(true);
    setSuccessNotice({
      title: "Budget frozen",
      message:
        "Q3 Engineering Budget is now frozen. No new spend can be committed.",
    });
  };

  return (
    <>
      <Breadcrumb title="Q3 Engineering Budget" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-3.5">
              <Link
                to={all_routes.budgets}
                className="header-icon-btn"
                aria-label="بازگشت"
              >
                <i className="icon-arrow-left text-[16px]" />
              </Link>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display font-bold text-[20px]">
                    Q3 Engineering Budget
                  </h1>
                  {frozen ? (
                    <span className="badge-soft badge-danger !bg-white/15 !text-white">
                      <i className="icon-shield-off text-[9px]" />
                      مسدود
                    </span>
                  ) : (
                    <span className="badge-soft badge-success">
                      <i className="icon-badge-check text-[9px]" />
                      تأییدشده
                    </span>
                  )}
                  <span className="badge-soft badge-warning">
                    <i className="icon-trending-up text-[9px]" />
                    Trending Over
                  </span>
                </div>
                <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                  Engineering · FY2026 · Jul 1 – Sep 30, 2026 · Owner: Aisha
                  Rahman
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12.5px]"
                onClick={() => window.print()}
              >
                <i className="icon-printer text-[13px]" />
                خروجی
              </button>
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
                  className="hs-dropdown-toggle btn btn-primary !text-[12.5px]"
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
                    to={all_routes.budgetAdd}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                  >
                    <i className="icon-edit text-[14px] u-color-color-primary-600" />
                    Edit Budget
                  </Link>
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    onClick={() => setReviseOpen(true)}
                  >
                    <i className="icon-git-branch-plus text-[14px] u-color-color-primary-600" />
                    Submit Revision
                  </button>
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    onClick={() => setSettingsOpen(true)}
                  >
                    <i className="icon-settings-2 text-[14px] u-color-color-primary-600" />
                    Alert Settings
                  </button>
                  <div className="my-1 h-px u-background-border-subtle" />
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                    onClick={() => setFreezeOpen(true)}
                  >
                    <i className="icon-shield-off text-[14px]" />
                    Freeze Budget
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 pt-5 u-border-top-1px-solid-border-subtle">
            <div className="relative grid place-items-center size-24 shrink-0">
              <svg className="-rotate-90 size-24" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="var(--border-subtle)"
                  strokeWidth="3"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="var(--color-primary-600)"
                  strokeWidth="3"
                  strokeDasharray="65 100"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <span className="text-[17px] font-display font-bold u-color-color-primary-600">
                  65%
                </span>
              </div>
            </div>
            <div className="flex-1 min-w-[220px]">
              <p className="text-[11px] u-color-text-tertiary">
                Budget Utilization
              </p>
              <p className="text-[13px] font-semibold mt-0.5">
                $312,400 of $480,000 spent
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-3">
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">
                  Total Budget
                </p>
                <p className="text-[15px] font-display font-bold mt-0.5">
                  $480,000
                </p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Committed</p>
                <p className="text-[15px] font-display font-bold mt-0.5">
                  $54,200
                </p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">باقی‌مانده</p>
                <p className="text-[15px] font-display font-bold mt-0.5 u-color-color-success-600">
                  $113,400
                </p>
              </div>
              <div>
                <p className="text-[10.5px] u-color-text-tertiary">Spent</p>
                <p className="text-[15px] font-display font-bold mt-0.5">
                  $312,400
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Budget Utilization
                </h2>
                <span className="text-[11.5px] u-color-text-tertiary">
                  Period ends in 61 days
                </span>
              </div>
              <div className="h-3 rounded-full overflow-hidden bg-sunken flex">
                <div
                  className="h-full u-background-color-success-500 w-[65%]"
                  title="Spent 65%"
                />
                <div
                  className="h-full u-background-color-warning-500 w-[11%]"
                  title="Committed 11%"
                />
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-3 text-[11.5px]">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-success-500" />
                  Spent · $312,400
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-warning-500" />
                  Committed · $54,200
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-sunken" />
                  Remaining · $113,400
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                <div className="p-3 rounded-lg u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary flex items-center gap-1">
                    <i className="icon-target text-[11px]" />
                    Forecast at Close
                  </p>
                  <p className="text-[14px] font-bold mt-1">$498,600</p>
                </div>
                <div className="p-3 rounded-lg u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary flex items-center gap-1">
                    <i className="icon-trending-up text-[11px]" />
                    Projected Variance
                  </p>
                  <p className="text-[14px] font-bold mt-1 u-color-color-danger-600">
                    +$18,600
                  </p>
                </div>
                <div className="p-3 rounded-lg u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary flex items-center gap-1">
                    <i className="icon-calendar-check text-[11px]" />
                    Burn Rate
                  </p>
                  <p className="text-[14px] font-bold mt-1">$3,470/day</p>
                </div>
                <div className="p-3 rounded-lg u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary flex items-center gap-1">
                    <i className="icon-shield-check text-[11px]" />
                    Approval Cycle
                  </p>
                  <p className="text-[14px] font-bold mt-1">2 revisions</p>
                </div>
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Budget Line Items{" "}
                  <span className="font-normal u-color-text-tertiary">
                    (6 categories)
                  </span>
                </h2>
                <button
                  type="button"
                  className="btn btn-outline !text-[11.5px]"
                  onClick={() => setAddLineItemOpen(true)}
                >
                  <i className="icon-plus text-[12px]" />
                  Add Line Item
                </button>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {LINE_ITEMS.map((item) => (
                  <div key={item.name} className="px-5 py-3.5">
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`icon-chip ${item.chip} size-8 shrink-0`}
                        >
                          <i className={`${item.icon} text-[14px]`} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13px] font-semibold truncate">
                            {item.name}
                          </span>
                          <span className="block text-[10.5px] u-color-text-tertiary">
                            {item.detail}
                          </span>
                        </span>
                      </div>
                      <div className="text-end shrink-0">
                        <p className="text-[13px] font-semibold">
                          {item.spent}{" "}
                          <span className="font-normal u-color-text-tertiary">
                            / {item.total}
                          </span>
                        </p>
                        <p className="text-[10.5px] u-color-text-tertiary">
                          {item.pct}
                        </p>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                      <div
                        className={`h-full rounded-full ${item.barClass} ${item.barWidth}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-5 pt-3 space-y-2 text-[12.5px] u-border-top-1px-solid-border-subtle">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Allocated Total</span>
                  <span className="font-semibold">$525,000</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    Approved Budget Cap
                  </span>
                  <span className="font-semibold">$480,000</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[14px] font-bold u-border-color-border-subtle">
                  <span>Spent + Committed</span>
                  <span>$366,600</span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Monthly Spend Trend
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-14 shrink-0 text-[11.5px] font-semibold u-color-text-tertiary">
                    Jul
                  </span>
                  <div className="flex-1 h-2.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full u-background-color-primary-500 w-[88%]" />
                  </div>
                  <span className="w-24 shrink-0 text-[11.5px] font-semibold text-end">
                    $140,200
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-14 shrink-0 text-[11.5px] font-semibold u-color-text-tertiary">
                    Aug
                  </span>
                  <div className="flex-1 h-2.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full u-background-color-primary-500 w-[76%]" />
                  </div>
                  <span className="w-24 shrink-0 text-[11.5px] font-semibold text-end">
                    $121,800
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-14 shrink-0 text-[11.5px] font-semibold u-color-text-tertiary">
                    Sep
                  </span>
                  <div className="flex-1 h-2.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full u-background-color-warning-500 w-[32%]" />
                  </div>
                  <span className="w-24 shrink-0 text-[11.5px] font-semibold text-end">
                    $50,400{" "}
                    <span className="u-color-text-tertiary font-normal">
                      so far
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-3 opacity-60">
                  <span className="w-14 shrink-0 text-[11.5px] font-semibold u-color-text-tertiary">
                    Forecast
                  </span>
                  <div className="flex-1 h-2.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full u-background-color-danger-500 w-[100%]" />
                  </div>
                  <span className="w-24 shrink-0 text-[11.5px] font-semibold text-end">
                    $498,600
                  </span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Revision History
              </h2>
              <div className="step-rail">
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Approved by Amelia Hart
                    </p>
                    <p className="text-[11px] text-tertiary">Jul 2, 2026</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-info size-6 shrink-0">
                    <i className="icon-git-branch-plus text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Revised: +$40,000 for cloud costs
                    </p>
                    <p className="text-[11px] text-tertiary">Jun 28, 2026</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="icon-chip is-neutral size-6 shrink-0">
                    <i className="icon-sparkle text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Budget drafted from FY2025 baseline
                    </p>
                    <p className="text-[11px] text-tertiary">Jun 20, 2026</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Notes &amp; Comments
              </h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Amelia Hart profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Amelia Hart</span>{" "}
                      <span className="u-color-text-tertiary">· 1 day ago</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Cloud spend trending high due to Q3 load testing — monitor
                      closely in August.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Aisha Rahman profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Aisha Rahman</span>{" "}
                      <span className="u-color-text-tertiary">
                        · 3 days ago
                      </span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Requesting a revision for additional QA tooling next
                      sprint.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add a note…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-primary !text-[12px]"
                  onClick={addNote}
                >
                  افزودن
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Budget Owner
              </h2>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Aisha Rahman, VP Engineering, photo"
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Aisha Rahman
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    VP Engineering
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-mail text-[12px]" />
                  aisha.rahman@company.com
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (415) 555-0132
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-building-2 text-[12px]" />
                  Engineering Department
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
              <h2 className="font-display font-bold text-[13px] mb-3">
                Stakeholders
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-05.jpg"
                    className="size-8 rounded-full object-cover shrink-0"
                    alt="Amelia Hart profile photo"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">
                      Amelia Hart
                    </span>
                    <span className="block text-[10.5px] u-color-text-tertiary">
                      Finance Director · Approver
                    </span>
                  </span>
                  <span className="badge-soft badge-success">تأییدشده</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-08.jpg"
                    className="size-8 rounded-full object-cover shrink-0"
                    alt="Marcus Lee profile photo"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">
                      Marcus Lee
                    </span>
                    <span className="block text-[10.5px] u-color-text-tertiary">
                      Engineering Lead · Contributor
                    </span>
                  </span>
                  <span className="badge-soft badge-info">بازبین</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-10.jpg"
                    className="size-8 rounded-full object-cover shrink-0"
                    alt="Priya Nair profile photo"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold truncate">
                      Priya Nair
                    </span>
                    <span className="block text-[10.5px] u-color-text-tertiary">
                      FP&amp;A Analyst · Watcher
                    </span>
                  </span>
                  <span className="badge-soft badge-neutral">Watching</span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Budget Details
              </h2>
              <div className="space-y-2 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Budget Code</span>
                  <span className="font-semibold font-mono">
                    BUD-ENG-2026-Q3
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Fiscal Year</span>
                  <span className="font-semibold">FY2026</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Cost Center</span>
                  <span className="font-semibold">CC-4021</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">ارز</span>
                  <span className="font-semibold">ریال</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Approved By</span>
                  <span className="font-semibold">Amelia Hart</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Last Revised</span>
                  <span className="font-semibold">Jun 28, 2026</span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                اسناد
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] text-tertiary" />
                  <span className="text-[12.5px] flex-1 truncate">
                    Budget_Approval_Q3.pdf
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
                  <i className="icon-file-spreadsheet text-[15px] text-tertiary" />
                  <span className="text-[12.5px] flex-1 truncate">
                    Line_Item_Breakdown.xlsx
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
                  <span className="text-[12.5px] flex-1 truncate">
                    Revision_Memo_v2.pdf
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
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] w-full justify-center mt-3"
                onClick={() => setAddLineItemOpen(true)}
              >
                <i className="icon-paperclip text-[12px]" />
                Attach Document
              </button>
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
              Q3 Engineering Budget Activity
            </h2>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">
              4 events · last updated 1 day ago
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
                        className={`grid place-items-center size-4 rounded-full text-[8px] font-bold text-white shrink-0 ${item.byClass}`}
                      >
                        {item.byInitials}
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
            Budget Alert Settings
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
            <label className="text-[11.5px] font-semibold block mb-1.5" htmlFor="budgetDetails_1">
              Overspend Alert Threshold
            </label>
            <Select
              inputId="budgetDetails_1"
              options={[
                { value: "75% of budget", label: "75% of budget" },
                { value: "90% of budget", label: "90% of budget" },
                { value: "100% of budget", label: "100% of budget" },
              ]}
              defaultValue="90% of budget"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12.5px] font-semibold">Notify on overspend</p>
              <p className="text-[11px] u-color-text-tertiary">
                Email the budget owner when threshold is hit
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
              <p className="text-[12.5px] font-semibold">
                Roll over unused funds
              </p>
              <p className="text-[11px] u-color-text-tertiary">
                Carry remaining balance into next period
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
        open={addLineItemOpen}
        onClose={() => setAddLineItemOpen(false)}
        dialogClassName="!max-w-[420px] p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-[15px]">Add Line Item</h2>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="بستن"
            onClick={() => setAddLineItemOpen(false)}
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              Category Name
            </label>
            <input
              type="text"
              placeholder="e.g. Security Audits"
              className="w-full field-control"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              Allocated Amount (ریال)
            </label>
            <div className="relative mt-1.5">
              <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                ریال
              </span>
              <AmountInput
                placeholder="0.00"
                className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="budgetDetails_2">
              مالک
            </label>
            <Select
              inputId="budgetDetails_2"
              options={[
                { value: "Aisha Rahman", label: "Aisha Rahman" },
                { value: "Marcus Lee", label: "Marcus Lee" },
                { value: "Priya Nair", label: "Priya Nair" },
              ]}
              defaultValue="Aisha Rahman"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 w-full mt-5">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
            onClick={() => setAddLineItemOpen(false)}
          >
            انصراف
          </button>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px] flex-1"
            onClick={addLineItem}
          >
            <i className="icon-plus text-[13px]" />
            افزودن مورد
          </button>
        </div>
      </Modal>

      <Modal
        open={reviseOpen}
        onClose={() => setReviseOpen(false)}
        dialogClassName="!max-w-[400px] p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-[15px]">
            Submit Revision
          </h2>
          <button
            type="button"
            className="header-icon-btn"
            aria-label="بستن"
            onClick={() => setReviseOpen(false)}
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              Adjustment Amount (ریال)
            </label>
            <div className="relative mt-1.5">
              <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                ریال
              </span>
              <AmountInput
                placeholder="e.g. 15000"
                className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              Justification
            </label>
            <textarea
              rows={3}
              placeholder="Explain the reason for this revision…"
              className="w-full field-control"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 w-full mt-5">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
            onClick={() => setReviseOpen(false)}
          >
            انصراف
          </button>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px] flex-1"
            onClick={submitRevise}
          >
            <i className="icon-git-branch-plus text-[13px]" />
            Submit
          </button>
        </div>
      </Modal>

      <Modal
        open={freezeOpen}
        onClose={() => setFreezeOpen(false)}
        dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
      >
        <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
          <i className="icon-triangle-alert text-[20px]" />
        </span>
        <p className="font-display font-bold text-[15px]">
          Freeze this budget?
        </p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
          This will block any new spend against Q3 Engineering Budget until it
          is unfrozen. Existing commitments are unaffected.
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
            onClick={freezeBudget}
          >
            Freeze Budget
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

export default BudgetDetails;
