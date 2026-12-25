import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";

interface OverlayProps {
  open: boolean;
  onClose: () => void;
}

export const OrderTimelineModal = ({ open, onClose }: OverlayProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[480px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          Order Timeline
        </h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
          Order #8821 · Renee Foster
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
    <div className="timeline-rail">
      <div className="relative ps-4 pb-4">
        <span className="timeline-dot badge-solid-primary" />
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold">
            Rider en route to customer
          </p>
          <span className="text-[11px] u-color-text-tertiary">
            2 min ago
          </span>
        </div>
      </div>
      <div className="relative ps-4 pb-4">
        <span className="timeline-dot badge-solid-success" />
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold">
            Order picked up from restaurant
          </p>
          <span className="text-[11px] u-color-text-tertiary">
            12 min ago
          </span>
        </div>
      </div>
      <div className="relative ps-4 pb-4">
        <span className="timeline-dot badge-solid-info" />
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold">
            Restaurant confirmed order
          </p>
          <span className="text-[11px] u-color-text-tertiary">
            28 min ago
          </span>
        </div>
      </div>
      <div className="relative ps-4">
        <span className="timeline-dot badge-solid-neutral" />
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-semibold">Order placed</p>
          <span className="text-[11px] u-color-text-tertiary">
            32 min ago
          </span>
        </div>
      </div>
    </div>
  </Modal>
);

export const DeliveryChatModal = ({ open, onClose }: OverlayProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[420px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          Chat with Rider
        </h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
          Carlos M. · Order #8821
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
    <div className="space-y-3 max-h-[280px] overflow-y-auto scroll-thin">
      <div className="flex items-start gap-2.5">
        <ImageWithBasePath
          src="assets/img/avatar/avatar-05.jpg"
          className="size-7 rounded-full shrink-0"
          alt="Carlos M. rider avatar"
        />
        <div className="max-w-[75%] rounded-xl rounded-tl-sm px-3.5 py-2.5 u-background-surface-sunken">
          <p className="text-[12.5px]">
            Hi, I'm outside the building. Which unit?
          </p>
        </div>
      </div>
      <div className="flex items-start gap-2.5 justify-end">
        <div className="max-w-[75%] rounded-xl rounded-tr-sm px-3.5 py-2.5 u-background-color-primary-600_color-fff">
          <p className="text-[12.5px]">Unit 4B, I'll come down!</p>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2 mt-4">
      <input
        type="text"
        placeholder="پیام خود را بنویسید…"
        className="flex-1 py-2 px-3 rounded-full text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
      />
      <button
        type="button"
        className="btn btn-primary !text-[12px] !py-2"
        aria-label="ارسال"
      >
        <i className="icon-send text-[13px]" />
      </button>
    </div>
  </Modal>
);
