import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import Modal from "../../../components/modal/Modal";

interface DialogProps {
  open: boolean;
  onClose: () => void;
}

export const PurchaseHistoryModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[640px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          Purchase History
        </h2>
        <p className="text-[12px] mt-0.5 u-color-text-tertiary">
          Diane Whitfield · 42 orders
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
    <div className="surface-card !p-0 overflow-hidden">
      <div className="overflow-x-auto scroll-thin">
        <table className="data-table w-full min-w-[560px]">
          <thead>
            <tr>
              <th scope="col">Order</th>
              <th scope="col">تاریخ</th>
              <th scope="col">موارد</th>
              <th scope="col">مجموع</th>
              <th scope="col">وضعیت</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">#48212</td>
              <td className="u-color-text-tertiary">Jul 18, 2026</td>
              <td className="u-color-text-tertiary">3 items</td>
              <td>$142.00</td>
              <td>
                <span className="badge-soft badge-success">
                  تحویل‌شده
                </span>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">#48108</td>
              <td className="u-color-text-tertiary">Jun 30, 2026</td>
              <td className="u-color-text-tertiary">1 item</td>
              <td>$68.00</td>
              <td>
                <span className="badge-soft badge-success">
                  تحویل‌شده
                </span>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">#47965</td>
              <td className="u-color-text-tertiary">Jun 12, 2026</td>
              <td className="u-color-text-tertiary">2 items</td>
              <td>$96.50</td>
              <td>
                <span className="badge-soft badge-info">ارسال‌شده</span>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">#47810</td>
              <td className="u-color-text-tertiary">May 28, 2026</td>
              <td className="u-color-text-tertiary">4 items</td>
              <td>$211.20</td>
              <td>
                <span className="badge-soft badge-success">
                  تحویل‌شده
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </Modal>
);

export const SupportTicketsModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[560px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          تیکت‌های پشتیبانی
        </h2>
        <p className="text-[12px] mt-0.5 u-color-text-tertiary">
          Diane Whitfield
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
    <div className="surface-card !p-0 overflow-hidden mb-4">
      <div className="divide-y divide-[var(--border-subtle)]">
        <div className="flex items-center justify-between p-4">
          <div>
            <p className="text-[12.5px] font-semibold">
              Wrong item received in order #48108
            </p>
            <p className="text-[11px] u-color-text-tertiary">
              Opened Jul 2, 2026
            </p>
          </div>
          <span className="badge-soft badge-success">حل‌شده</span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <Link
        to={all_routes.supportTicketAdd}
        className="btn btn-primary !text-[12.5px] flex-1 justify-center"
      >
        <i className="icon-plus text-[13px]" />
        New Ticket
      </Link>
      <Link
        to={all_routes.customerSupportTickets}
        className="btn btn-outline !text-[12.5px] flex-1 justify-center"
      >
        View All Tickets
      </Link>
    </div>
  </Modal>
);

export const SendOfferModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[420px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          Send Personalized Offer
        </h2>
        <p className="text-[12px] mt-0.5 u-color-text-tertiary">
          Diane Whitfield · Only 3,760 pts away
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
    <div className="space-y-4">
      <div>
        <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="customers_modal_1">
          Offer Type
        </label>
        <Select
          inputId="customers_modal_1"
          options={[
            { value: "Discount — 15% off next order", label: "Discount — 15% off next order" },
            { value: "Free shipping", label: "Free shipping" },
            { value: "Bonus loyalty points", label: "Bonus loyalty points" },
          ]}
          defaultValue="Discount — 15% off next order"
        />
      </div>
      <div>
        <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
          پیام
        </label>
        <textarea
          rows={3}
          className="w-full field-control !text-[12.5px]"
          placeholder="Add a personal note (optional)"
          defaultValue=""
        />
      </div>
    </div>
    <div className="flex items-center gap-2 mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 justify-center order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] flex-1 justify-center"
        onClick={onClose}
      >
        <i className="icon-gift text-[13px]" />
        Send Offer
      </button>
    </div>
  </Modal>
);

export const RequestReviewModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[420px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          Request Product Review
        </h2>
        <p className="text-[12px] mt-0.5 u-color-text-tertiary">
          Order #48212 · Delivered 10 days ago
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
    <div className="surface-card !p-0 overflow-hidden">
      <div className="p-4">
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
          پیش‌نمایش
        </p>
        <p className="text-[12.5px]">
          Hi Diane, hope you're enjoying your recent order! We'd love to
          hear your thoughts — would you mind leaving a quick review?
        </p>
      </div>
    </div>
    <div className="flex items-center gap-2 mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 justify-center order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] flex-1 justify-center"
        onClick={onClose}
      >
        <i className="icon-send text-[13px]" />
        Send Request
      </button>
    </div>
  </Modal>
);

export const ShareCustomerModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[380px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">
        اشتراک پروفایل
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
    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
      پیوند
    </label>
    <div className="flex items-center gap-2">
      <input
        type="text"
        readOnly
        defaultValue="https://app.meridian.io/customers/diane-whitfield"
        className="w-full field-control !text-[12px]"
      />
      <button
        type="button"
        className="btn btn-outline !text-[12px] shrink-0"
      >
        <i className="icon-copy text-[12px]" />
        Copy
      </button>
    </div>
  </Modal>
);

export const DeleteCustomerModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center">
    <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
      <i className="icon-triangle-alert text-[20px]" />
    </span>
    <p className="font-display font-bold text-[15px]">
      Delete this customer?
    </p>
    <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
      This will permanently remove Diane Whitfield and all associated
      order history. This action cannot be undone.
    </p>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1"
        onClick={onClose}
      >
        Keep Customer
      </button>
      <Link
        to={all_routes.customerExplorer}
        className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
      >
        Delete Customer
      </Link>
    </div>
  </Modal>
);
