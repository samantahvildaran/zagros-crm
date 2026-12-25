import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, {
  type PublishResult,
} from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const PAYMENT_OPTIONS = [
  "Pay at pickup",
  "Charge card on file",
  "Already paid online",
].map((value) => ({ value, label: value }));

const PICKUP_OPTIONS = ["As soon as possible", "Scheduled time"];

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

type TakeawayItem = { id: string; name: string; price: number; qty: number };

const INITIAL_ITEMS: TakeawayItem[] = [
  { id: "TI-1", name: "Chicken Wrap Combo", price: 14.0, qty: 2 },
];

// "Add Item" appends this row, as the template's addTakeawayItem() does.
const EXTRA_ITEM = { name: "Garden Salad", price: 9.0 };

const TAX_RATE = 0.08;
const money = (value: number) => `$${value.toFixed(2)}`;

const OrderTakeawayAdd = () => {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState(PICKUP_OPTIONS[0]);
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * TAX_RATE;

  const stepQty = (id: string, delta: number) =>
    setItems((current) =>
      current
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );

  const placeOrder = () =>
    setResult(
      name.trim() && phone.trim()
        ? { published: true, name: name.trim() }
        : { published: false, errors: [] },
    );

  const newOrder = () => {
    setResult(null);
    setItems(INITIAL_ITEMS);
    setName("");
    setPhone("");
    setPickup(PICKUP_OPTIONS[0]);
  };

  return (
    <>
      <Breadcrumb title="سفارش‌ها" />
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.orderTakeaway}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                New Takeaway Order
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Ring up a walk-in or phone order for pickup
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-file-edit text-[10px]" />
            ذخیره‌نشده
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">مشتری</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL} htmlFor="toName">
                    نام<span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="toName"
                    placeholder="e.g. Diane W."
                    className="w-full field-control"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="toPhone">
                    تلفن<span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="toPhone"
                    placeholder="+1 (555) 000-0000"
                    className="w-full field-control"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Order Items</h2>
                <button
                  type="button"
                  className="btn btn-outline !text-[12px]"
                  onClick={() =>
                    setItems((current) => [
                      ...current,
                      { ...EXTRA_ITEM, id: `TI-${Date.now()}`, qty: 1 },
                    ])
                  }
                >
                  <i className="icon-plus text-[12px]" />
                  افزودن مورد
                </button>
              </div>
              <div className="space-y-2.5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="to-item flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-semibold truncate">
                        {item.name}
                      </span>
                      <span className="block text-[11px] u-color-text-tertiary">
                        {money(item.price)} each
                      </span>
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        className="header-icon-btn !size-7"
                        onClick={() => stepQty(item.id, -1)}
                        aria-label="حذف"
                      >
                        <i className="icon-minus text-[11px]" />
                      </button>
                      <input
                        type="text"
                        className="to-qty w-9 text-center text-[12.5px] font-semibold bg-transparent outline-none"
                        value={item.qty}
                        readOnly
                      />
                      <button
                        type="button"
                        className="header-icon-btn !size-7"
                        onClick={() => stepQty(item.id, 1)}
                        aria-label="افزودن"
                      >
                        <i className="icon-plus text-[11px]" />
                      </button>
                    </div>
                    <span className="to-line-total text-[12.5px] font-semibold w-16 text-end shrink-0">
                      {money(item.price * item.qty)}
                    </span>
                    <button
                      type="button"
                      className="header-icon-btn !size-7 shrink-0"
                      onClick={() =>
                        setItems((current) =>
                          current.filter((entry) => entry.id !== item.id),
                        )
                      }
                      aria-label="حذف"
                    >
                      <i className="icon-trash-2 text-[12px] u-color-color-danger-600" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">یادداشت‌ها</h2>
              <textarea
                rows={2}
                placeholder="Special instructions (allergies, extra sauce, etc.)…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
          </div>

          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                خلاصه سفارش
              </h2>
              <div className="space-y-2 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">جمع جزء</span>
                  <span className="font-semibold">{money(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Tax (8%)</span>
                  <span className="font-semibold">{money(tax)}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[14px] font-bold u-border-color-border-subtle">
                  <span>مجموع</span>
                  <span>{money(subtotal + tax)}</span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Pickup Time
              </h2>
              <div className="space-y-2">
                {PICKUP_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <input
                      type="radio"
                      name="toPickup"
                      className="u-accent-color-color-primary-600"
                      checked={pickup === option}
                      onChange={() => setPickup(option)}
                    />
                    <span className="text-[12.5px] font-medium">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">پرداخت</h2>
              <Select
                aria-label="پرداخت"
                options={PAYMENT_OPTIONS}
                defaultValue="Pay at pickup"
              />
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Kitchen load is currently light &mdash; this order can be ready in
                about 12 minutes.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.orderTakeaway}
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDraftOpen(true)}
            >
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={placeOrder}
            >
              <i className="icon-check text-[13px]" />
              Place Order
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this order anytime."
        goLabel="Go to Takeaway"
        goTo={all_routes.orderTakeaway}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={newOrder}
        successTitle="Order placed"
        successMessage={(customer) =>
          `The takeaway order for ${customer} has been sent to the kitchen.`
        }
        failTitle="Missing required fields"
        failMessage="Please enter the customer's name and phone number before placing this order."
        viewLabel="View Takeaway"
        viewTo={all_routes.orderTakeaway}
        addAnotherLabel="New Order"
      />
    </>
  );
};

export default OrderTakeawayAdd;
