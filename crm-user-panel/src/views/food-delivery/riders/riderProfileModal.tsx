import RiderEarningsTrendChartModal from "./riderEarningsTrendChart";
import Modal from "../../../components/modal/Modal";

interface DialogProps {
  open: boolean;
  onClose: () => void;
}

export const WalletModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Wallet</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="p-4 rounded-xl mb-4 u-background-linear-gradient-135deg-color-primary-600-color-pr-2">
      <p className="text-[11px] opacity-80">موجودی قابل استفاده</p>
      <p className="font-display font-bold text-[24px] mt-1">$284.60</p>
    </div>
    <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
      تراکنش‌های اخیر
    </p>
    <div className="space-y-2 mb-4">
      <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
        <span className="text-[12.5px]">Delivery payout · Today</span>
        <span className="text-[12.5px] font-semibold u-color-color-success-600">
          +$36.10
        </span>
      </div>
      <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
        <span className="text-[12.5px]">Weekly cashout · Jul 19</span>
        <span className="text-[12.5px] font-semibold">–$412.80</span>
      </div>
      <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
        <span className="text-[12.5px]">Peak-hour bonus · Jul 18</span>
        <span className="text-[12.5px] font-semibold u-color-color-success-600">
          +$14.00
        </span>
      </div>
    </div>
    <button
      type="button"
      className="btn btn-primary w-full justify-center !text-[12.5px]"
    >
      <i className="icon-arrow-down-to-line text-[13px]" />
      Cash Out
    </button>
  </Modal>
);

export const DocumentsModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">اسناد</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="space-y-2.5">
      <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
        <span className="icon-chip is-success size-9 shrink-0">
          <i className="icon-id-card text-[15px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[12.5px] font-semibold">Driver's License</p>
          <p className="text-[11px] u-color-text-tertiary">
            Verified · Expires Jan 2028
          </p>
        </div>
        <button
          type="button"
          className="header-icon-btn !size-7"
          aria-label="مشاهده"
        >
          <i className="icon-eye text-[12px]" />
        </button>
      </div>
      <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
        <span className="icon-chip is-success size-9 shrink-0">
          <i className="icon-shield-check text-[15px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[12.5px] font-semibold">Vehicle Insurance</p>
          <p className="text-[11px] u-color-text-tertiary">
            Verified · Expires Sep 2026
          </p>
        </div>
        <button
          type="button"
          className="header-icon-btn !size-7"
          aria-label="مشاهده"
        >
          <i className="icon-eye text-[12px]" />
        </button>
      </div>
      <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
        <span className="icon-chip is-warning size-9 shrink-0">
          <i className="icon-file-text text-[15px]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[12.5px] font-semibold">Background Check</p>
          <p className="text-[11px] u-color-text-tertiary">
            Renewal due in 12 days
          </p>
        </div>
        <button
          type="button"
          className="header-icon-btn !size-7"
          aria-label="مشاهده"
        >
          <i className="icon-eye text-[12px]" />
        </button>
      </div>
    </div>
    <button
      type="button"
      className="btn btn-outline w-full justify-center !text-[12.5px] mt-4"
    >
      <i className="icon-upload text-[13px]" />
      Upload New Document
    </button>
  </Modal>
);

export const EarningsModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[480px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Earnings</h2>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">
          This week · Jul 20–26, 2026
        </p>
      </div>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
      Earnings Trend
    </p>
    <div className="mb-4">
      <RiderEarningsTrendChartModal/>
    </div>
    <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
      Breakdown
    </p>
    <div className="space-y-2">
      <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
        <span className="text-[12.5px] flex items-center gap-2">
          <i className="icon-truck text-[13px] u-color-text-tertiary" />
          Deliveries · 86
        </span>
        <span className="text-[12.5px] font-semibold">$696.40</span>
      </div>
      <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
        <span className="text-[12.5px] flex items-center gap-2">
          <i className="icon-hand-coins text-[13px] u-color-text-tertiary" />
          Tips
        </span>
        <span className="text-[12.5px] font-semibold">$146.20</span>
      </div>
      <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
        <span className="text-[12.5px] flex items-center gap-2">
          <i className="icon-zap text-[13px] u-color-text-tertiary" />
          Peak-hour bonus
        </span>
        <span className="text-[12.5px] font-semibold u-color-color-success-600">
          +$28.00
        </span>
      </div>
    </div>
    <div className="flex items-center justify-between pt-3 mt-3 border-t u-border-color-border-subtle">
      <span className="text-[13px] font-bold">Total Earned</span>
      <span className="text-[15px] font-bold">$842.60</span>
    </div>
  </Modal>
);

export const RatingsModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[480px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Ratings</h2>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">
          4.9 average · 842 ratings
        </p>
      </div>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="flex items-center gap-4 p-3 rounded-lg mb-4 u-background-surface-sunken">
      <div className="text-center shrink-0">
        <p className="font-display font-bold text-[26px] leading-none">
          4.9
        </p>
        <div className="flex items-center gap-0.5 mt-1.5">
          <i className="icon-star text-[11px] u-color-color-warning-500" />
          <i className="icon-star text-[11px] u-color-color-warning-500" />
          <i className="icon-star text-[11px] u-color-color-warning-500" />
          <i className="icon-star text-[11px] u-color-color-warning-500" />
          <i className="icon-star text-[11px] u-color-color-warning-500" />
        </div>
        <p className="text-[10.5px] mt-1 u-color-text-tertiary">
          842 ratings
        </p>
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2 text-[11px]">
          <span className="u-color-text-tertiary">5</span>
          <div className="flex-1 h-1.5 rounded-full overflow-hidden u-background-color-neutral-200">
            <div className="h-full rounded-full u-width-88_background-color-warning-500" />
          </div>
          <span className="u-color-text-tertiary">88%</span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <span className="u-color-text-tertiary">4</span>
          <div className="flex-1 h-1.5 rounded-full overflow-hidden u-background-color-neutral-200">
            <div className="h-full rounded-full w-[9%] bg-[var(--color-warning-500)]" />
          </div>
          <span className="u-color-text-tertiary">9%</span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <span className="u-color-text-tertiary">3</span>
          <div className="flex-1 h-1.5 rounded-full overflow-hidden u-background-color-neutral-200">
            <div className="h-full rounded-full w-[2%] bg-[var(--color-warning-500)]" />
          </div>
          <span className="u-color-text-tertiary">2%</span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <span className="u-color-text-tertiary">2</span>
          <div className="flex-1 h-1.5 rounded-full overflow-hidden u-background-color-neutral-200">
            <div className="h-full rounded-full u-width-1_background-color-warning-500" />
          </div>
          <span className="u-color-text-tertiary">1%</span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <span className="u-color-text-tertiary">1</span>
          <div className="flex-1 h-1.5 rounded-full overflow-hidden u-background-color-neutral-200">
            <div className="h-full rounded-full w-[0%] bg-[var(--color-warning-500)]" />
          </div>
          <span className="u-color-text-tertiary">0%</span>
        </div>
      </div>
    </div>
    <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
      Recent Reviews
    </p>
    <div className="space-y-2.5 max-h-[220px] overflow-y-auto scroll-thin pe-1">
      <div className="p-2.5 rounded-lg u-background-surface-sunken">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
          </div>
          <span className="text-[10.5px] u-color-text-tertiary">
            Jul 20, 2026
          </span>
        </div>
        <p className="text-[12px] mt-1.5">
          "Super fast delivery, order was still hot!"
        </p>
        <p className="text-[10.5px] mt-1 u-color-text-tertiary">
          Renee Foster
        </p>
      </div>
      <div className="p-2.5 rounded-lg u-background-surface-sunken">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-text-tertiary" />
          </div>
          <span className="text-[10.5px] u-color-text-tertiary">
            Jul 18, 2026
          </span>
        </div>
        <p className="text-[12px] mt-1.5">
          "Friendly and quick, kept me updated the whole time."
        </p>
        <p className="text-[10.5px] mt-1 u-color-text-tertiary">
          Marcus Lee
        </p>
      </div>
      <div className="p-2.5 rounded-lg u-background-surface-sunken">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
            <i className="icon-star text-[11px] u-color-color-warning-500" />
          </div>
          <span className="text-[10.5px] u-color-text-tertiary">
            Jul 15, 2026
          </span>
        </div>
        <p className="text-[12px] mt-1.5">
          "Careful with packaging, nothing spilled. Great job!"
        </p>
        <p className="text-[10.5px] mt-1 u-color-text-tertiary">
          Ava Chen
        </p>
      </div>
    </div>
  </Modal>
);
