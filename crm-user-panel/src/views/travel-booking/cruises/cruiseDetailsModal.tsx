import Modal from "../../../components/modal/Modal";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

const CABIN_FIELDS = [
  { id: "cabinInterior", label: "Interior Cabins", value: 520 },
  { id: "cabinOceanView", label: "Ocean View Cabins", value: 610 },
  { id: "cabinBalcony", label: "Balcony Cabins", value: 890 },
  { id: "cabinSuite", label: "Suite Cabins", value: 160 },
];

export const AdjustCabinMixModal = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Adjust Cabin Mix</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="space-y-3">
      {CABIN_FIELDS.map((field) => (
        <div key={field.id}>
          <label className={LABEL} htmlFor={field.id}>
            {field.label}
          </label>
          <input
            type="text"
            id={field.id}
            defaultValue={field.value}
            className="w-full field-control"
          />
        </div>
      ))}
    </div>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button type="button" className="btn btn-primary !text-[12.5px] flex-1">
        <i className="icon-check text-[13px]" />
        ذخیره تغییرات
      </button>
    </div>
  </Modal>
);
