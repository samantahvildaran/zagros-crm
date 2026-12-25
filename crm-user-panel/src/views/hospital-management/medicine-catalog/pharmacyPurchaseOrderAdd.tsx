import { useId, useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";

interface PoItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

const emptyItems = (): PoItem[] => [{ id: 1, name: "Amoxicillin 500mg", price: 0.18, qty: 2000 }];

const emptyForm = () => ({
  supplier: "",
  expectedDelivery: "",
  priority: "Standard",
  notes: "",
  status: "Draft",
});

const formatMoney = (value: number) => `$${value.toFixed(2)}`;

const PharmacyPurchaseOrderAdd = () => {
  const successTitleId = useId();
  const errorTitleId = useId();

  const [form, setForm] = useState(emptyForm());
  const [items, setItems] = useState<PoItem[]>(emptyItems());
  const [nextItemId, setNextItemId] = useState(2);
  const [draftOpen, setDraftOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [validationOpen, setValidationOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const set = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const itemCount = items.length;
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const addItem = () => {
    setItems((current) => [...current, { id: nextItemId, name: "Insulin Glargine", price: 0.05, qty: 100 }]);
    setNextItemId((current) => current + 1);
  };

  const removeItem = (id: number) => setItems((current) => current.filter((item) => item.id !== id));

  const updateQty = (id: number, qty: number) =>
    setItems((current) => current.map((item) => (item.id === id ? { ...item, qty } : item)));

  const submitPo = () => {
    if (!form.supplier) {
      setValidationOpen(true);
      return;
    }
    setSuccessMessage(`The purchase order to ${form.supplier} has been created.`);
  };

  const createAnother = () => {
    setSuccessMessage(null);
    setForm(emptyForm());
    setItems(emptyItems());
    setNextItemId(2);
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="New Purchase Order" />
      <main key={formKey} className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.pharmacyPurchaseOrders} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                New Purchase Order
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Order restock inventory from a pharmacy supplier
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-file-edit text-[10px]" />
            ذخیره‌نشده
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">تأمین‌کننده</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="poSupplier">
                    تأمین‌کننده<span className="u-color-color-danger-600">*</span>
                  </label>
                  <Select
                    inputId="poSupplier"
                    options={[
                      { value: "MedSource Distributors", label: "MedSource Distributors" },
                      { value: "Pharma Direct Inc.", label: "Pharma Direct Inc." },
                    ]}
                    placeholder="Select supplier…"
                    value={form.supplier}
                    onChange={(value) => set("supplier", (value ?? ""))}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Expected Delivery
                  </label>
                  <DatePicker
                    value={form.expectedDelivery}
                    onChange={(_dates, dateStr) => set("expectedDelivery", dateStr)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="pharmacyPurchaseOrderAdd_2">
                    اولویت
                  </label>
                  <Select
                    inputId="pharmacyPurchaseOrderAdd_2"
                    options={[
                      { value: "Standard", label: "Standard" },
                      { value: "Urgent", label: "Urgent" },
                    ]}
                    value={form.priority}
                    onChange={(value) => set("priority", (value ?? ""))}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">کالاهای سفارش</h2>
                <button
                  type="button"
                  className="btn btn-outline !text-[12px]"
                  id="addPoItemBtn"
                  onClick={addItem}
                >
                  <i className="icon-plus text-[12px]" />
                  Add Medicine
                </button>
              </div>
              <div id="poItemsList" className="space-y-2.5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="po-item flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken"
                    data-price={item.price}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-semibold truncate">
                        {item.name}
                      </span>
                      <span className="block text-[11px] u-color-text-tertiary">
                        {formatMoney(item.price)} per unit
                      </span>
                    </span>
                    <input
                      type="number"
                      className="po-qty w-20 text-center text-[12.5px] font-semibold rounded-lg py-1.5 outline-none u-background-surface-base_border-1px-solid-border-subtle"
                      value={item.qty}
                      onChange={(event) => updateQty(item.id, Number(event.target.value) || 0)}
                    />
                    <span className="po-line-total text-[12.5px] font-semibold w-20 text-end shrink-0">
                      {formatMoney(item.price * item.qty)}
                    </span>
                    <button
                      type="button"
                      className="header-icon-btn !size-7 shrink-0"
                      aria-label="حذف"
                      onClick={() => removeItem(item.id)}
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
                placeholder="Delivery instructions or notes to the supplier…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={form.notes}
                onChange={(event) => set("notes", event.target.value)}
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
                  <span className="u-color-text-tertiary">Line items</span>
                  <span id="poItemCount" className="font-semibold">
                    {itemCount}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[14px] font-bold u-border-color-border-subtle">
                  <span>مجموع</span>
                  <span id="poTotal">{formatMoney(total)}</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="poStatusR"
                    className="u-accent-color-color-primary-600"
                    checked={form.status === "Draft"}
                    onChange={() => set("status", "Draft")}
                  />
                  <span className="text-[12.5px] font-medium">پیش‌نویس</span>
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="poStatusR"
                    className="u-accent-color-color-primary-600"
                    checked={form.status === "Send to supplier"}
                    onChange={() => set("status", "Send to supplier")}
                  />
                  <span className="text-[12.5px] font-medium">
                    Send to supplier
                  </span>
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Amoxicillin 500mg is projected to run out in 9 days at current
                dispensing rate — this order covers roughly 45 days of supply.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.pharmacyPurchaseOrders} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              id="savePoDraftBtn"
              onClick={() => setDraftOpen(true)}
            >
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              id="submitPoBtn"
              onClick={submitPo}
            >
              <i className="icon-check text-[13px]" />
              Create Purchase Order
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="This purchase order has been saved as a draft."
        goLabel="Go to Purchase Orders"
        goTo={all_routes.pharmacyPurchaseOrders}
      />

      <Modal
        open={!!successMessage}
        onClose={() => setSuccessMessage(null)}
        labelledBy={successTitleId}
        dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
      >
        <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
          <i className="icon-check text-[24px]" />
        </span>
        <p id={successTitleId} className="font-display font-bold text-[15px]">
          Purchase order created
        </p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{successMessage}</p>
        <div className="flex items-center gap-2 w-full mt-5">
          <Link
            to={all_routes.pharmacyPurchaseOrders}
            className="btn btn-outline !text-[12.5px] flex-1 justify-center"
          >
            View Orders
          </Link>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px] flex-1 justify-center"
            onClick={createAnother}
          >
            Create Another
          </button>
        </div>
      </Modal>

      <Modal
        open={validationOpen}
        onClose={() => setValidationOpen(false)}
        labelledBy={errorTitleId}
        dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
      >
        <span className="grid place-items-center size-11 rounded-full mb-4 badge-solid-danger">
          <i className="icon-alert-triangle text-[18px]" />
        </span>
        <p id={errorTitleId} className="font-display font-bold text-[15px]">
          Missing required field
        </p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
          Please select a supplier before creating this purchase order.
        </p>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] w-full mt-5"
          onClick={() => setValidationOpen(false)}
        >
          متوجه شدم
        </button>
      </Modal>
    </>
  );
};

export default PharmacyPurchaseOrderAdd;
