import { useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { CreateTransferModal, type NewTransfer } from "./stockTransferModal";

type TransferStatus = "In Transit" | "Pending Approval" | "Completed" | "Cancelled";

type Transfer = {
  no: string;
  status: TransferStatus;
  from: string;
  to: string;
  // The progress bar's width and colour classes.
  bar: string;
  initials: string;
  by: string;
  meta: string;
  eta: string;
};

const STATUS_BADGE: Record<TransferStatus, { badge: string; icon: string }> = {
  "In Transit": { badge: "badge-info", icon: "icon-truck" },
  "Pending Approval": { badge: "badge-neutral", icon: "icon-clock" },
  Completed: { badge: "badge-success", icon: "icon-check" },
  Cancelled: { badge: "badge-danger", icon: "icon-x" },
};
// A pending transfer's bar changes colour when it is approved (in transit) or rejected.
const PENDING_BAR = "bg-[var(--color-neutral-400)]";
const DECIDED_BAR: Record<"In Transit" | "Cancelled", string> = {
  "In Transit": "bg-[var(--color-info-500)]",
  Cancelled: "bg-[var(--color-danger-500)]",
};

const TRANSFERS: Transfer[] = [
  {
    no: "TRF-1042",
    status: "In Transit",
    from: "Warehouse A",
    to: "Warehouse C",
    bar: "w-[65%] bg-[var(--color-info-500)]",
    initials: "MC",
    by: "Maya Cole",
    meta: "6 items · 320 units",
    eta: "Jul 21",
  },
  {
    no: "TRF-1041",
    status: "Pending Approval",
    from: "Warehouse B",
    to: "Warehouse A",
    bar: "w-[15%] bg-[var(--color-neutral-400)]",
    initials: "DP",
    by: "Dev Patel",
    meta: "2 items · 84 units",
    eta: "Jul 22",
  },
  {
    no: "TRF-1040",
    status: "Completed",
    from: "Warehouse C",
    to: "Warehouse D",
    bar: "u-width-100_background-color-success-500",
    initials: "SK",
    by: "Sara Kim",
    meta: "9 items · 512 units",
    eta: "Jul 18",
  },
  {
    no: "TRF-1039",
    status: "Cancelled",
    from: "Warehouse A",
    to: "Warehouse B",
    bar: "w-[30%] bg-[var(--color-danger-500)]",
    initials: "MC",
    by: "Maya Cole",
    meta: "4 items · 160 units",
    eta: "—",
  },
  {
    no: "TRF-1038",
    status: "Completed",
    from: "Warehouse D",
    to: "Warehouse B",
    bar: "u-width-100_background-color-success-500",
    initials: "JB",
    by: "Jordan Blake",
    meta: "3 items · 96 units",
    eta: "Jul 15",
  },
  {
    no: "TRF-1037",
    status: "In Transit",
    from: "Warehouse B",
    to: "Warehouse C",
    bar: "u-width-45_background-color-info-500",
    initials: "PS",
    by: "Priya Sharma",
    meta: "7 items · 410 units",
    eta: "Jul 23",
  },
  {
    no: "TRF-1036",
    status: "Completed",
    from: "Warehouse C",
    to: "Warehouse A",
    bar: "u-width-100_background-color-success-500",
    initials: "DP",
    by: "Dev Patel",
    meta: "5 items · 220 units",
    eta: "Jul 13",
  },
  {
    no: "TRF-1035",
    status: "Pending Approval",
    from: "Warehouse A",
    to: "Warehouse D",
    bar: "w-[10%] bg-[var(--color-neutral-400)]",
    initials: "SK",
    by: "Sara Kim",
    meta: "1 item · 40 units",
    eta: "Jul 24",
  },
];

const StockTransfer = () => {
  const [transfers, setTransfers] = useState(TRANSFERS);
  const [createOpen, setCreateOpen] = useState(false);
  const [decision, setDecision] = useState<"Approved" | "Rejected" | null>(null);

  const decide = (approved: boolean) => {
    const status = approved ? "In Transit" : "Cancelled";
    setTransfers((current) =>
      current.map((transfer) =>
        transfer.no === "TRF-1041"
          ? { ...transfer, status, bar: transfer.bar.replace(PENDING_BAR, DECIDED_BAR[status]) }
          : transfer,
      ),
    );
    setDecision(approved ? "Approved" : "Rejected");
  };

  const create = (values: NewTransfer) => {
    setTransfers((current) => {
      const next = Math.max(...current.map((transfer) => Number(transfer.no.replace(/\D/g, "")))) + 1;
      return [
        {
          no: `TRF-${next}`,
          status: "Pending Approval",
          from: values.from,
          to: values.to,
          bar: "w-[10%] bg-[var(--color-neutral-400)]",
          initials: "AH",
          by: "Amelia Hart",
          meta: `1 item · ${values.qty} ${values.qty === 1 ? "unit" : "units"}`,
          eta: "—",
        },
        ...current,
      ];
    });
    setCreateOpen(false);
  };

  return (
    <>
      <Breadcrumb title="انتقال موجودی" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">انتقال موجودی</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">Move inventory between warehouses</p>
          </div>
          <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setCreateOpen(true)}>
            <i className="icon-plus text-[13px]" />
            Create Transfer
          </button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="surface-card p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="icon-chip is-primary size-9">
                <i className="icon-arrow-left-right text-[16px]" />
              </span>
              <span className="badge-soft badge-success !text-[10.5px]">
                <i className="icon-arrow-up-right text-[9px]" />
                6.4%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">18</p>
            <p className="text-[11.5px] mt-1 mb-2 u-color-text-tertiary">Transfers Today</p>
            <svg viewBox="0 0 100 28" className="w-full h-7" preserveAspectRatio="none">
              <polyline
                points="0,20 14,17 28,21 42,12 56,15 70,8 84,11 100,4"
                fill="none"
                stroke="var(--color-primary-500)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="icon-chip is-neutral size-9">
                <i className="icon-clock text-[16px]" />
              </span>
              <span className="badge-soft badge-danger !text-[10.5px]">
                <i className="icon-arrow-down-right text-[9px]" />
                2.1%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">6</p>
            <p className="text-[11.5px] mt-1 mb-2 u-color-text-tertiary">Pending Approval</p>
            <svg viewBox="0 0 100 28" className="w-full h-7" preserveAspectRatio="none">
              <polyline
                points="0,10 14,14 28,9 42,18 56,13 70,20 84,16 100,22"
                fill="none"
                stroke="var(--color-neutral-500)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="icon-chip is-info size-9">
                <i className="icon-truck text-[16px]" />
              </span>
              <span className="badge-soft badge-success !text-[10.5px]">
                <i className="icon-arrow-up-right text-[9px]" />
                11.2%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">9</p>
            <p className="text-[11.5px] mt-1 mb-2 u-color-text-tertiary">در حال حمل</p>
            <svg viewBox="0 0 100 28" className="w-full h-7" preserveAspectRatio="none">
              <polyline
                points="0,22 14,18 28,19 42,13 56,15 70,9 84,10 100,3"
                fill="none"
                stroke="var(--color-info-500)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="icon-chip is-success size-9">
                <i className="icon-check text-[16px]" />
              </span>
              <span className="badge-soft badge-success !text-[10.5px]">
                <i className="icon-arrow-up-right text-[9px]" />
                8.9%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">142</p>
            <p className="text-[11.5px] mt-1 mb-2 u-color-text-tertiary">تکمیل‌شده</p>
            <svg viewBox="0 0 100 28" className="w-full h-7" preserveAspectRatio="none">
              <polyline
                points="0,19 14,20 28,15 42,17 56,10 70,12 84,6 100,8"
                fill="none"
                stroke="var(--color-success-500)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[14px] font-display font-bold">Recent Transfers</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {transfers.map((transfer) => {
                const status = STATUS_BADGE[transfer.status];
                return (
                  <div key={transfer.no} className="surface-card !p-0 overflow-hidden is-interactive">
                    <div className="flex items-center justify-between gap-2 p-4 pb-3">
                      <span className="font-display font-bold text-[13.5px]">{transfer.no}</span>
                      <span className={`badge-soft ${status.badge}`}>
                        <i className={`${status.icon} text-[9px]`} />
                        {transfer.status}
                      </span>
                    </div>
                    <div className="px-4 pb-3">
                      <div className="flex items-center gap-2 text-[12px] font-medium">
                        <span className="flex items-center gap-1.5 px-2 py-1 rounded-md u-background-surface-sunken">
                          <i className="icon-building text-[11px] u-color-text-tertiary" />
                          {transfer.from}
                        </span>
                        <i className="icon-arrow-right text-[11px] u-color-text-tertiary shrink-0" />
                        <span className="flex items-center gap-1.5 px-2 py-1 rounded-md u-background-surface-sunken">
                          <i className="icon-building text-[11px] u-color-text-tertiary" />
                          {transfer.to}
                        </span>
                      </div>
                    </div>
                    <div className="px-4 pb-3">
                      <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                        <div className={`h-full rounded-full ${transfer.bar}`} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between px-4 pb-4 pt-3 border-t u-border-color-border-subtle">
                      <div className="flex items-center gap-2">
                        <span className="grid place-items-center size-7 rounded-full font-semibold text-[10.5px] u-background-color-primary-100_color-color-primary-700">
                          {transfer.initials}
                        </span>
                        <div>
                          <p className="text-[12px] font-semibold leading-tight">{transfer.by}</p>
                          <p className="text-[10.5px] u-color-text-tertiary leading-tight">{transfer.meta}</p>
                        </div>
                      </div>
                      <div className="text-end">
                        <p className="text-[10px] u-color-text-tertiary">زمان تقریبی</p>
                        <p className="text-[11.5px] font-semibold">{transfer.eta}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Approval Workflow · TRF-1041</h2>
              <div className="step-rail">
                <div className="flex items-start gap-3 pb-4">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-check text-[11px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">Transfer requested</p>
                    <p className="text-[11px] u-color-text-tertiary">Dev Patel · 9:12 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  {decision === null ? (
                    <span className="grid place-items-center size-6 rounded-full shrink-0 u-background-surface-sunken_color-text-tertiary">
                      <i className="icon-clock text-[11px]" />
                    </span>
                  ) : (
                    <span
                      className={`icon-chip ${decision === "Approved" ? "is-success" : "is-danger"} size-6 shrink-0`}
                    >
                      <i className={`${decision === "Approved" ? "icon-check" : "icon-x"} text-[11px]`} />
                    </span>
                  )}
                  <div>
                    <p className={`text-[12.5px] font-semibold${decision === null ? " u-color-text-tertiary" : ""}`}>
                      {decision ?? "Awaiting approval"}
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      {decision ? "Amelia Hart · Just now" : "Pending"}
                    </p>
                  </div>
                </div>
              </div>
              {decision === null && (
                <div className="flex items-center gap-2 mt-4">
                  <button
                    type="button"
                    className="btn btn-primary !text-[11.5px] !py-1.5 flex-1"
                    onClick={() => decide(true)}
                  >
                    تأیید
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
                    onClick={() => decide(false)}
                  >
                    رد
                  </button>
                </div>
              )}
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Warehouse Capacity</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px]">Warehouse A</span>
                    <span className="text-[11.5px] font-semibold">82%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-82_background-color-warning-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px]">Warehouse B</span>
                    <span className="text-[11.5px] font-semibold">54%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[54%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px]">Warehouse C</span>
                    <span className="text-[11.5px] font-semibold">91%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[91%] bg-[var(--color-danger-500)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <CreateTransferModal open={createOpen} onClose={() => setCreateOpen(false)} onCreate={create} />
    </>
  );
};

export default StockTransfer;
