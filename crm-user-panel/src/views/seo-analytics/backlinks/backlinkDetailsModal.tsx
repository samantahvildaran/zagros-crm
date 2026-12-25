import Modal from "../../../components/modal/Modal";

export const AddTagModal = ({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[380px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Add Tag</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <input
      type="text"
      placeholder="e.g. guest-post, competitor-mention"
      className="w-full field-control"
      aria-label="Tag"
    />
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] flex-1"
        onClick={onConfirm}
      >
        <i className="icon-tag text-[13px]" />
        Add Tag
      </button>
    </div>
  </Modal>
);

export const DisavowLinkModal = ({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
  >
    <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
      <i className="icon-shield-off text-[20px]" />
    </span>
    <p className="font-display font-bold text-[15px]">Disavow this link?</p>
    <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
      techcrunch.com has a healthy toxicity score of 2/100. Disavowing
      high-quality links can reduce their SEO value. Proceed only if you&rsquo;re
      certain.
    </p>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
        onClick={onConfirm}
      >
        Disavow
      </button>
    </div>
  </Modal>
);
