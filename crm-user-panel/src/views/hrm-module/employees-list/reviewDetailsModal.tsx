import Modal from "../../../components/modal/Modal";

interface DialogProps {
  open: boolean;
  onClose: () => void;
}

export const ReviewGoalsModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[560px] p-5">
  <div className="flex items-center justify-between mb-4">
  <div>
  <h2 className="font-display font-bold text-[15px]">
  Goals & OKRs
  </h2>
  <p className="text-[12px] mt-0.5 u-color-text-tertiary">
  Jordan Blake · 2026 Mid-Year Cycle
  </p>
  </div>
  <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
  <i className="icon-x text-[16px]" />
  </button>
  </div>
  <div className="space-y-3">
  <div className="surface-card p-4">
  <div className="flex items-center justify-between">
  <p className="text-[13px] font-semibold">
  Lead design system migration to completion
  </p>
  <span className="badge-soft badge-success">
  طبق برنامه
  </span>
  </div>
  <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 u-background-surface-sunken">
  <div className="h-full rounded-full u-width-82_background-color-success-500" />
  </div>
  <p className="text-[11px] mt-1.5 u-color-text-tertiary">
  82% complete · Due Aug 30, 2026
  </p>
  </div>
  <div className="surface-card p-4">
  <div className="flex items-center justify-between">
  <p className="text-[13px] font-semibold">
  Mentor 2 junior engineers
  </p>
  <span className="badge-soft badge-warning">
  در معرض خطر
  </span>
  </div>
  <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 u-background-surface-sunken">
  <div className="h-full rounded-full u-width-40_background-color-warning-500" />
  </div>
  <p className="text-[11px] mt-1.5 u-color-text-tertiary">
  40% complete · Due Sep 15, 2026
  </p>
  </div>
  <div className="surface-card p-4">
  <div className="flex items-center justify-between">
  <p className="text-[13px] font-semibold">
  Reduce frontend bundle size by 20%
  </p>
  <span className="badge-soft badge-success">
  تکمیل‌شده
  </span>
  </div>
  <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 u-background-surface-sunken">
  <div className="h-full rounded-full u-width-100_background-color-success-500" />
  </div>
  <p className="text-[11px] mt-1.5 u-color-text-tertiary">
  100% complete · Completed Jun 18, 2026
  </p>
  </div>
  </div>
  </Modal>
);

export const ReviewHistoryModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[640px] p-5">
  <div className="flex items-center justify-between mb-4">
  <div>
  <h2 className="font-display font-bold text-[15px]">
  Review History
  </h2>
  <p className="text-[12px] mt-0.5 u-color-text-tertiary">
  Jordan Blake · Rating trend over time
  </p>
  </div>
  <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
  <i className="icon-x text-[16px]" />
  </button>
  </div>
  <div className="surface-card p-5 mb-4">
  <svg width="100%" height="140" viewBox="0 0 700 140" preserveAspectRatio="none">
  <line x1="0" y1="20" x2="700" y2="20" className="stroke-[var(--border-subtle)] [stroke-width:1]" />
  <line x1="0" y1="70" x2="700" y2="70" className="stroke-[var(--border-subtle)] [stroke-width:1]" />
  <line x1="0" y1="120" x2="700" y2="120" className="stroke-[var(--border-subtle)] [stroke-width:1]" />
  <polyline points="0,100 175,90 350,60 525,45 700,20" className="stroke-[var(--color-success-500)] [stroke-width:2.5] fill-none" />
  <circle cx="0" cy="100" r="4" className="fill-[var(--color-success-500)]" />
  <circle cx="175" cy="90" r="4" className="fill-[var(--color-success-500)]" />
  <circle cx="350" cy="60" r="4" className="fill-[var(--color-success-500)]" />
  <circle cx="525" cy="45" r="4" className="fill-[var(--color-success-500)]" />
  <circle cx="700" cy="20" r="4" className="fill-[var(--color-success-500)]" />
  </svg>
  <div className="flex items-center justify-between text-[11px] mt-1 u-color-text-tertiary">
  <span>
  2024 H1
  </span>
  <span>
  2024 H2
  </span>
  <span>
  2025 H1
  </span>
  <span>
  2025 H2
  </span>
  <span>
  2026 H1
  </span>
  </div>
  </div>
  <div className="surface-card !p-0 overflow-hidden">
  <div className="overflow-x-auto scroll-thin">
  <table className="data-table w-full min-w-[500px]">
  <thead>
  <tr>
  <th scope="col">
  Cycle
  </th>
  <th scope="col">
  بازبین
  </th>
  <th scope="col">
  امتیاز
  </th>
  <th scope="col">
  Outcome
  </th>
  </tr>
  </thead>
  <tbody>
  <tr>
  <td className="font-semibold">
  2026 Mid-Year
  </td>
  <td className="u-color-text-tertiary">
  Alex Turner
  </td>
  <td>
  <span className="inline-flex items-center gap-1 font-semibold">
  <i className="icon-star text-[12px] u-color-color-warning-500" />
  4.6
  </span>
  </td>
  <td className="u-color-text-tertiary">
  8.4% raise
  </td>
  </tr>
  <tr>
  <td className="font-semibold">
  2025 Annual
  </td>
  <td className="u-color-text-tertiary">
  Alex Turner
  </td>
  <td>
  <span className="inline-flex items-center gap-1 font-semibold">
  <i className="icon-star text-[12px] u-color-color-warning-500" />
  4.3
  </span>
  </td>
  <td className="u-color-text-tertiary">
  5.6% raise
  </td>
  </tr>
  </tbody>
  </table>
  </div>
  </div>
  </Modal>
);

export const ReviewEditModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[560px] p-5">
  <div className="flex items-center justify-between mb-4">
  <div>
  <h2 className="font-display font-bold text-[15px]">
  Edit Review
  </h2>
  <p className="text-[12px] mt-0.5 u-color-text-tertiary">
  Jordan Blake · 2026 Mid-Year Cycle
  </p>
  </div>
  <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
  <i className="icon-x text-[16px]" />
  </button>
  </div>
  <div className="space-y-4">
  <div className="surface-card p-4">
  <div>
  <label className="text-[12.5px] font-semibold">
  Technical Skills
  </label>
  <div className="flex items-center gap-1 mt-1.5">
  <i className="icon-star text-[18px] u-color-color-warning-500" />
  {" "}
  <i className="icon-star text-[18px] u-color-color-warning-500" />
  {" "}
  <i className="icon-star text-[18px] u-color-color-warning-500" />
  {" "}
  <i className="icon-star text-[18px] u-color-color-warning-500" />
  {" "}
  <i className="icon-star text-[18px] u-color-border-default" />
  </div>
  </div>
  </div>
  <div>
  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
  Manager Feedback
  </label>
  {" "}
  <textarea rows={4} placeholder="Summarize performance, strengths, and areas for growth…" className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle" defaultValue="Jordan has consistently shipped high-quality frontend work this cycle, notably leading the migration to the new design system ahead of schedule." />
  </div>
  </div>
  <div className="flex items-center gap-2 mt-5">
  <button type="button" className="btn btn-outline !text-[12.5px] flex-1 justify-center order-last ms-auto" onClick={onClose}>
  انصراف
  </button>
  {" "}
  <button type="button" className="btn btn-primary !text-[12.5px] flex-1 justify-center" onClick={onClose}>
  <i className="icon-check text-[13px]" />
  ذخیره تغییرات
  </button>
  </div>
  </Modal>
);
