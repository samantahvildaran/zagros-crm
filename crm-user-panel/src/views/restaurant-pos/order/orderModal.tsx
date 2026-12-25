import Modal from "../../../components/modal/Modal";

interface OrderDetailModalProps {
  // The order on screen; null keeps the dialog closed.
  orderId: string | null;
  onClose: () => void;
}

export const OrderDetailModal = ({ orderId, onClose }: OrderDetailModalProps) => (
  <Modal
    open={!!orderId}
    onClose={onClose}
    dialogClassName="!max-w-[420px] !p-0 overflow-hidden"
  >
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">
        Order Details
      </h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div id="orderDetailBody" className="p-4">
      {orderId ? (
        <div className="space-y-4">
          <div>
            <p className="text-[12.5px] u-color-text-tertiary">Order</p>
            <p className="font-display font-bold text-[16px] mt-1">
              #{orderId}
            </p>
          </div>

          <div className="rounded-xl p-3 u-background-surface-sunken">
            <div className="flex items-center justify-between text-[12px]">
              <span className="u-color-text-tertiary">وضعیت</span>
              <span className="badge-soft badge-warning !text-[10px]">
                <i className="icon-clock text-[9px]" />
                در حال آماده‌سازی
              </span>
            </div>

            <div className="flex items-center justify-between mt-3 text-[12px]">
              <span className="u-color-text-tertiary">Guest</span>
              <span className="font-semibold">Wei Chen</span>
            </div>

            <div className="flex items-center justify-between mt-2 text-[12px]">
              <span className="u-color-text-tertiary">موارد</span>
              <span className="font-semibold">2 dishes</span>
            </div>

            <div className="flex items-center justify-between mt-2 text-[12px]">
              <span className="u-color-text-tertiary">مجموع</span>
              <span className="font-semibold">$58.20</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              className="btn btn-outline flex-1 !text-[12.5px]"
              onClick={onClose}
            >
              بستن
            </button>
            <button
              type="button"
              className="btn btn-primary flex-1 !text-[12.5px]"
            >
              Update Status
            </button>
          </div>
        </div>
      ) : (
        <p className="text-[12.5px] u-color-text-tertiary">
          Select an order to view details.
        </p>
      )}
    </div>
  </Modal>
);

export const KitchenStatusModal = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[640px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          Kitchen Status
        </h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
          Live status of all active tickets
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
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div className="surface-card p-4 relative overflow-hidden">
        <span className="absolute top-3 right-3 grid place-items-center size-7 rounded-lg u-background-color-neutral-100_color-color-neutral-500">
          <i className="icon-clock text-[13px]" />
        </span>
        <p className="text-[11px] u-color-text-tertiary">در صف</p>
        <p className="text-[19px] font-bold mt-1">6</p>
      </div>
      <div className="surface-card p-4 relative overflow-hidden">
        <span className="absolute top-3 right-3 icon-chip is-warning size-7">
          <i className="icon-flame text-[13px]" />
        </span>
        <p className="text-[11px] u-color-text-tertiary">در حال آماده‌سازی</p>
        <p className="text-[19px] font-bold mt-1 u-color-color-warning-600">
          8
        </p>
      </div>
      <div className="surface-card p-4 relative overflow-hidden">
        <span className="absolute top-3 right-3 icon-chip is-success size-7">
          <i className="icon-check text-[13px]" />
        </span>
        <p className="text-[11px] u-color-text-tertiary">آماده</p>
        <p className="text-[19px] font-bold mt-1 u-color-color-success-600">
          4
        </p>
      </div>
      <div className="surface-card p-4 relative overflow-hidden">
        <span className="absolute top-3 right-3 icon-chip is-danger size-7">
          <i className="icon-alert-triangle text-[13px]" />
        </span>
        <p className="text-[11px] u-color-text-tertiary">با تأخیر</p>
        <p className="text-[19px] font-bold mt-1 u-color-color-danger-600">
          2
        </p>
      </div>
    </div>
    <div className="mt-4 space-y-2 max-h-[280px] overflow-y-auto scroll-thin pr-1">
      <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
        <div className="flex items-center gap-2.5">
          <span className="badge-soft badge-danger !text-[10px]">
            با تأخیر
          </span>
          <span className="text-[12.5px] font-semibold">
            Table 1 · #ORD-4802
          </span>
        </div>
        <span className="text-[11px] u-color-text-tertiary">24 min</span>
      </div>
      <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
        <div className="flex items-center gap-2.5">
          <span className="badge-soft badge-warning !text-[10px]">
            در حال آماده‌سازی
          </span>
          <span className="text-[12.5px] font-semibold">
            Table 8 · #ORD-4820
          </span>
        </div>
        <span className="text-[11px] u-color-text-tertiary">6 min</span>
      </div>
      <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
        <div className="flex items-center gap-2.5">
          <span className="badge-soft badge-warning !text-[10px]">
            در حال آماده‌سازی
          </span>
          <span className="text-[12.5px] font-semibold">
            Table 3 · #ORD-4818
          </span>
        </div>
        <span className="text-[11px] u-color-text-tertiary">9 min</span>
      </div>
      <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
        <div className="flex items-center gap-2.5">
          <span className="badge-soft badge-success !text-[10px]">
            آماده
          </span>
          <span className="text-[12.5px] font-semibold">
            Takeaway #4821
          </span>
        </div>
        <span className="text-[11px] u-color-text-tertiary">2 min</span>
      </div>
      <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
        <div className="flex items-center gap-2.5">
          <span className="badge-soft badge-info !text-[10px]">New</span>
          <span className="text-[12.5px] font-semibold">
            Online #4819
          </span>
        </div>
        <span className="text-[11px] u-color-text-tertiary">
          Just now
        </span>
      </div>
    </div>
    <div className="flex items-center gap-2 mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1"
        onClick={onClose}
      >
        بستن
      </button>
    </div>
  </Modal>
);

export const SendToKitchenModal = ({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[360px] p-6">
    <div className="size-10 rounded-xl flex items-center justify-center mx-auto u-background-color-success-100">
      <i className="icon-chef-hat text-[18px] u-color-color-success-600" />
    </div>
    <div className="my-5 text-center">
      <p className="font-display font-bold text-[14px] mb-1">
        Send Order to Kitchen?
      </p>
      <p className="text-[12.5px] u-color-text-tertiary">
        This will fire the current items to the kitchen display.
      </p>
    </div>
    <div className="flex flex-col gap-2">
      <button
        type="button"
        className="btn !text-[12.5px] w-full u-background-color-success-600_color-fff"
        onClick={onConfirm}
      >
        <i className="icon-check text-[13px]" />
        Yes, Send Order
      </button>
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] w-full order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
    </div>
  </Modal>
);
