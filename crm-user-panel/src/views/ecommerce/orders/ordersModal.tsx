import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const INVALID = " !border-danger-500";
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

const ModalHeader = ({ id, title, onClose }: { id: string; title: string; onClose: () => void }) => (
  <div className="flex items-center justify-between mb-4">
    <h2 id={id} className="font-display font-bold text-[15px]">
      {title}
    </h2>
    <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
      <i className="icon-x text-[16px]" />
    </button>
  </div>
);

// ============ Order View ============

export type Shipment = { carrier: string; tracking: string; notify: boolean };

// "Mark as Shipped": carrier, tracking number, notify the customer.
export const ShipOrderModal = ({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: (shipment: Shipment) => void;
}) => {
  const id = useId();
  const [carrier, setCarrier] = useState("UPS");
  const [tracking, setTracking] = useState("");
  const [notify, setNotify] = useState(true);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setCarrier("UPS");
      setTracking("");
      setNotify(true);
    }
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <ModalHeader id={`${id}-title`} title="Mark as Shipped" onClose={onClose} />
      <div className="space-y-3">
        <div>
          <label className={LABEL} htmlFor={`${id}-carrier`}>
            حمل‌کننده
          </label>
          <Select
            inputId={`${id}-carrier`}
            options={options(["UPS", "FedEx", "USPS", "DHL"])}
            value={carrier}
            onChange={(value) => setCarrier(value ?? "UPS")}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-tracking`}>
            Tracking Number
          </label>
          <input
            id={`${id}-tracking`}
            type="text"
            placeholder="e.g. 1Z999AA10123456784"
            className="w-full field-control"
            value={tracking}
            onChange={(event) => setTracking(event.target.value)}
          />
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            className="size-4 rounded u-accent-color-color-primary-600"
            checked={notify}
            onChange={(event) => setNotify(event.target.checked)}
          />
          <span className="text-[12.5px] font-medium">Notify customer by email</span>
        </label>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={() => onConfirm({ carrier, tracking: tracking.trim(), notify })}
        >
          <i className="icon-truck text-[13px]" />
          Confirm Shipment
        </button>
      </div>
    </Modal>
  );
};

// "Issue Refund": up to the order total, with a reason.
export const RefundModal = ({
  open,
  onClose,
  total,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  total: number;
  onConfirm: (amount: number, reason: string) => void;
}) => {
  const id = useId();
  const [amount, setAmount] = useState(total.toFixed(2));
  const [reason, setReason] = useState("Customer requested");
  const [showErrors, setShowErrors] = useState(false);
  const value = Number(amount);

  // Each opening offers the full refundable amount again.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setAmount(total.toFixed(2));
      setReason("Customer requested");
      setShowErrors(false);
    }
  }
  const invalid = !(value > 0 && value <= total);

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <ModalHeader id={`${id}-title`} title="ثبت بازپرداخت" onClose={onClose} />
      <div className="space-y-3">
        <div>
          <label className={LABEL} htmlFor={`${id}-amount`}>
            Refund Amount (ریال)
          </label>
          <div className="relative mt-1.5">
            <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">ریال</span>
            <AmountInput
              id={`${id}-amount`}
              inputMode="decimal"
              className={`w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle${
                showErrors && invalid ? INVALID : ""
              }`}
              aria-invalid={(showErrors && invalid) || undefined}
              value={amount}
              onValueChange={(rawValue) => setAmount(rawValue)}
            />
          </div>
          <p className="text-[11px] mt-1 u-color-text-tertiary">Maximum refundable: ${total.toFixed(2)}</p>
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-reason`}>
            دلیل
          </label>
          <Select
            inputId={`${id}-reason`}
            options={options([
              "Customer requested",
              "Damaged in transit",
              "Wrong item shipped",
              "Duplicate order",
              "Other",
            ])}
            value={reason}
            onChange={(next) => setReason(next ?? "Customer requested")}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={() => {
            if (invalid) {
              setShowErrors(true);
              return;
            }
            onConfirm(value, reason);
          }}
        >
          <i className="icon-rotate-ccw text-[13px]" />
          ثبت بازپرداخت
        </button>
      </div>
    </Modal>
  );
};

// "Cancel this order?".
export const CancelOrderModal = ({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
        <i className="icon-triangle-alert text-[20px]" />
      </span>
      <p id={`${id}-title`} className="font-display font-bold text-[15px]">
        Cancel this order?
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        This will cancel Order #ORD-20481 and refund $315.22 to Priya Sharma. This action cannot be undone.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onClose}>
          Keep Order
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
          onClick={onConfirm}
        >
          Cancel Order
        </button>
      </div>
    </Modal>
  );
};

// ============ Create Order ============

// "Order created"; "Create Another" starts a fresh form.
export const OrderCreatedModal = ({
  order,
  onClose,
  onCreateAnother,
}: {
  // The new order's number and customer; null keeps the modal closed.
  order: { id: string; customer: string } | null;
  onClose: () => void;
  onCreateAnother: () => void;
}) => {
  const id = useId();
  // Keep the last order on screen while the modal fades out.
  const [shown, setShown] = useState(order);
  if (order && order !== shown) setShown(order);

  return (
    <Modal
      open={!!order}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
        <i className="icon-check text-[24px]" />
      </span>
      <p id={`${id}-title`} className="font-display font-bold text-[15px]">
        Order created
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Order <span className="font-semibold">{shown?.id}</span> for {shown?.customer} has been created successfully.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <Link to={all_routes.orders} className="btn btn-outline !text-[12.5px] flex-1 justify-center">
          View Orders
        </Link>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1 justify-center"
          onClick={onCreateAnother}
        >
          Create Another
        </button>
      </div>
    </Modal>
  );
};

export type NewCustomer = { name: string; email: string; phone: string };

// "New Customer": name and email are required.
export const NewCustomerModal = ({
  open,
  onClose,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (customer: NewCustomer) => void;
}) => {
  const id = useId();
  const [values, setValues] = useState<NewCustomer>({ name: "", email: "", phone: "" });
  const [showErrors, setShowErrors] = useState(false);

  // Each opening starts with an empty form.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setValues({ name: "", email: "", phone: "" });
      setShowErrors(false);
    }
  }

  const nameMissing = !values.name.trim();
  const emailMissing = !values.email.trim();
  const invalid = (missing: boolean) => (showErrors && missing ? INVALID : "");
  const set = (field: keyof NewCustomer) => (event: ChangeEvent<HTMLInputElement>) =>
    setValues((current) => ({ ...current, [field]: event.target.value }));

  const save = () => {
    if (nameMissing || emailMissing) {
      setShowErrors(true);
      return;
    }
    onSave({ name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim() });
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      <ModalHeader id={`${id}-title`} title="New Customer" onClose={onClose} />
      <div className="space-y-3">
        <div>
          <label className={LABEL} htmlFor={`${id}-name`}>
            نام و نام خانوادگی<span className="u-color-color-danger-600">*</span>
          </label>
          <input
            id={`${id}-name`}
            type="text"
            placeholder="e.g. Ava Kensington"
            className={`w-full field-control${invalid(nameMissing)}`}
            aria-invalid={(showErrors && nameMissing) || undefined}
            value={values.name}
            onChange={set("name")}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-email`}>
              ایمیل<span className="u-color-color-danger-600">*</span>
            </label>
            <input
              id={`${id}-email`}
              type="email"
              placeholder="name@email.com"
              className={`w-full field-control${invalid(emailMissing)}`}
              aria-invalid={(showErrors && emailMissing) || undefined}
              value={values.email}
              onChange={set("email")}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-phone`}>
              تلفن
            </label>
            <input
              id={`${id}-phone`}
              type="text"
              placeholder="+1 (555) 000-0000"
              className="w-full field-control"
              value={values.phone}
              onChange={set("phone")}
            />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={save}>
          <i className="icon-check text-[13px]" />
          Save Customer
        </button>
      </div>
    </Modal>
  );
};
