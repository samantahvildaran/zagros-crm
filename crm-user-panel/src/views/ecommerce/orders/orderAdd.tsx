import { useState, type KeyboardEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import { NewCustomerModal, OrderCreatedModal, type NewCustomer } from "./ordersModal";

type Product = { name: string; image: string; sku: string; price: number };
type Line = Product & { qty: number };
type Customer = { name: string; email: string; detail: string; avatar?: string };

// Products the item search and "Add Product" pick from.
const CATALOG: Product[] = [
  { name: "Wireless Noise-Cancelling Headphones", image: "card-01", sku: "WH-2024-BLK", price: 79 },
  { name: "Leather Backpack", image: "card-02", sku: "LB-2024-BRN", price: 24 },
  { name: "Ceramic Pour-Over Set", image: "card-03", sku: "CP-2024-WHT", price: 34 },
  { name: "Leather Backpack Strap", image: "card-04", sku: "LS-2024-BRN", price: 14 },
  { name: "Smart Watch Ultra", image: "card-05", sku: "SW-2024-SLV", price: 249 },
  { name: "Halo Smart Lamp", image: "card-06", sku: "HL-2024-WHT", price: 59 },
];

const CUSTOMERS: Customer[] = [
  { name: "Ava Kensington", email: "ava.kensington@gmail.com", detail: "42 previous orders", avatar: "avatar-08" },
  { name: "Priya Sharma", email: "priya.sharma@gmail.com", detail: "42 previous orders", avatar: "avatar-03" },
  { name: "Marco Diaz", email: "marco.diaz@outlook.com", detail: "17 previous orders", avatar: "avatar-12" },
  { name: "Wei Chen", email: "wei.chen@gmail.com", detail: "9 previous orders", avatar: "avatar-16" },
  { name: "Emily Watson", email: "emily.watson@yahoo.com", detail: "23 previous orders", avatar: "avatar-05" },
  { name: "Liam O'Connor", email: "liam.oconnor@gmail.com", detail: "3 previous orders", avatar: "avatar-09" },
];

const SHIPPING = [
  { label: "Standard (3-5 days)", cost: 8.5 },
  { label: "Express (1-2 days)", cost: 19 },
  { label: "Local Pickup", cost: 0 },
];

const INITIAL_LINES: Line[] = [
  { ...CATALOG[0], qty: 2 },
  { ...CATALOG[1], qty: 1 },
];

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const SEARCH_INPUT =
  "w-full py-2 ps-8 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";
const SUGGESTION =
  "w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-start hover:bg-[var(--surface-sunken)] focus:bg-[var(--surface-sunken)] outline-none";
const money = (value: number) => `$${value.toFixed(2)}`;
const matches = (query: string, ...fields: string[]) => {
  const q = query.trim().toLowerCase();
  return !!q && fields.some((field) => field.toLowerCase().includes(q));
};
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// A search field with a suggestion list under it (Escape or a pick closes it).
const SearchWithSuggestions = ({
  id,
  placeholder,
  query,
  onQuery,
  suggestions,
  wrapperClass,
  ariaLabel,
}: {
  id?: string;
  placeholder: string;
  query: string;
  onQuery: (value: string) => void;
  suggestions: ReactNode[];
  wrapperClass: string;
  ariaLabel?: string;
}) => {
  const [open, setOpen] = useState(false);
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") setOpen(false);
  };
  return (
    <div
      className={wrapperClass}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
    >
      <i className="icon-search absolute top-1/2 -translate-y-1/2 start-2.5 text-[13px] u-color-text-tertiary" />
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoComplete="off"
        className={SEARCH_INPUT}
        value={query}
        onChange={(event) => {
          onQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
      />
      {open && query.trim() && (
        <div className="absolute start-0 end-0 top-full mt-1 z-30 surface-card !p-1.5 max-h-64 overflow-y-auto scroll-thin">
          {suggestions.length ? (
            suggestions
          ) : (
            <p className="px-2.5 py-1.5 text-[12px] u-color-text-tertiary">No matches</p>
          )}
        </div>
      )}
    </div>
  );
};

const OrderAdd = () => {
  const [customer, setCustomer] = useState<Customer>(CUSTOMERS[0]);
  const [customerQuery, setCustomerQuery] = useState("");
  const [productQuery, setProductQuery] = useState("");
  const [lines, setLines] = useState<Line[]>(INITIAL_LINES);
  const [shipping, setShipping] = useState(SHIPPING[0].label);
  const [itemsError, setItemsError] = useState(false);
  const [dialog, setDialog] = useState<"draft" | "customer" | null>(null);
  const [created, setCreated] = useState<{ id: string; customer: string } | null>(null);
  const [orderNumber, setOrderNumber] = useState(8931);
  // Remounts the form fields for "Create Another".
  const [formKey, setFormKey] = useState(0);

  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const shippingCost = SHIPPING.find((option) => option.label === shipping)?.cost ?? 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const addProduct = (product: Product) => {
    setItemsError(false);
    setLines((current) =>
      current.some((line) => line.sku === product.sku)
        ? current.map((line) => (line.sku === product.sku ? { ...line, qty: line.qty + 1 } : line))
        : [...current, { ...product, qty: 1 }],
    );
  };
  const addNextProduct = () =>
    addProduct(CATALOG.find((product) => !lines.some((line) => line.sku === product.sku)) ?? CATALOG[0]);
  const step = (sku: string, delta: number) =>
    setLines((current) =>
      current.map((line) => (line.sku === sku ? { ...line, qty: Math.max(1, line.qty + delta) } : line)),
    );
  const remove = (sku: string) => setLines((current) => current.filter((line) => line.sku !== sku));

  const saveCustomer = (next: NewCustomer) => {
    setCustomer({ name: next.name, email: next.email, detail: "New customer" });
    setDialog(null);
  };

  const createOrder = () => {
    if (!lines.length) {
      setItemsError(true);
      return;
    }
    setCreated({ id: `ORD-${orderNumber}`, customer: customer.name });
  };

  const createAnother = () => {
    setCreated(null);
    setOrderNumber((current) => current + 1);
    setCustomer(CUSTOMERS[0]);
    setLines(INITIAL_LINES);
    setShipping(SHIPPING[0].label);
    setCustomerQuery("");
    setProductQuery("");
    setItemsError(false);
    setFormKey((current) => current + 1);
  };

  const customerSuggestions = CUSTOMERS.filter((c) => matches(customerQuery, c.name, c.email)).map((c) => (
    <button
      key={c.email}
      type="button"
      className={SUGGESTION}
      onClick={() => {
        setCustomer(c);
        setCustomerQuery("");
      }}
    >
      <ImageWithBasePath
        src={`assets/img/avatar/${c.avatar}.jpg`}
        className="size-7 rounded-full object-cover shrink-0"
        alt=""
      />
      <span className="min-w-0">
        <span className="block text-[12.5px] font-semibold truncate">{c.name}</span>
        <span className="block text-[11px] truncate u-color-text-tertiary">{c.email}</span>
      </span>
    </button>
  ));

  const productSuggestions = CATALOG.filter((p) => matches(productQuery, p.name, p.sku)).map((p) => (
    <button
      key={p.sku}
      type="button"
      className={SUGGESTION}
      onClick={() => {
        addProduct(p);
        setProductQuery("");
      }}
    >
      <ImageWithBasePath
        src={`assets/img/card/${p.image}.jpg`}
        className="size-8 rounded-md object-cover shrink-0"
        alt=""
      />
      <span className="min-w-0 flex-1">
        <span className="block text-[12.5px] font-semibold truncate">{p.name}</span>
        <span className="block text-[11px] u-color-text-tertiary">SKU: {p.sku}</span>
      </span>
      <span className="text-[12px] font-semibold shrink-0">{money(p.price)}</span>
    </button>
  ));

  return (
    <>
      <Breadcrumb title="Create Order" />
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.orders} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Create Order</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Manually create a new order on behalf of a customer
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-file-edit text-[10px]" />
            ذخیره‌نشده
          </span>
        </div>

        <div key={formKey} className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">مشتری</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="orderCustomerSearch">
                    Search Customer <span className="u-color-color-danger-600">*</span>
                  </label>
                  <SearchWithSuggestions
                    id="orderCustomerSearch"
                    wrapperClass="relative mt-1.5"
                    placeholder="Search by name, email, or phone…"
                    query={customerQuery}
                    onQuery={setCustomerQuery}
                    suggestions={customerSuggestions}
                  />
                </div>
                <div className="sm:col-span-2 flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  {customer.avatar ? (
                    <ImageWithBasePath
                      src={`assets/img/avatar/${customer.avatar}.jpg`}
                      className="size-9 rounded-full object-cover shrink-0"
                      alt={`${customer.name} profile photo`}
                    />
                  ) : (
                    <span className="grid place-items-center size-9 rounded-full shrink-0 text-[12px] font-bold bg-[var(--color-primary-100)] text-[var(--color-primary-700)]">
                      {initials(customer.name)}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold truncate">{customer.name}</span>
                    <span className="block text-[11.5px] truncate u-color-text-tertiary">
                      {customer.email} · {customer.detail}
                    </span>
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline !text-[11.5px] shrink-0"
                    onClick={() => setDialog("customer")}
                  >
                    <i className="icon-user-plus text-[12px]" />
                    New Customer
                  </button>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Order Items</h2>
                <button type="button" className="btn btn-outline !text-[12px]" onClick={addNextProduct}>
                  <i className="icon-plus text-[12px]" />
                  Add Product
                </button>
              </div>
              <SearchWithSuggestions
                wrapperClass="relative mb-3"
                placeholder="Search products by name or SKU…"
                ariaLabel="Search products"
                query={productQuery}
                onQuery={setProductQuery}
                suggestions={productSuggestions}
              />
              <div className="space-y-2.5">
                {lines.map((line) => (
                  <div
                    key={line.sku}
                    className="order-item flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken"
                  >
                    <ImageWithBasePath
                      src={`assets/img/card/${line.image}.jpg`}
                      className="size-11 rounded-lg object-cover shrink-0"
                      alt={`${line.name} product photo`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-semibold truncate">{line.name}</span>
                      <span className="block text-[11px] u-color-text-tertiary">
                        SKU: {line.sku} · {money(line.price)} each
                      </span>
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        className="header-icon-btn !size-7"
                        aria-label={`Decrease ${line.name} quantity`}
                        onClick={() => step(line.sku, -1)}
                      >
                        <i className="icon-minus text-[11px]" />
                      </button>
                      <input
                        type="text"
                        className="oi-qty w-9 text-center text-[12.5px] font-semibold bg-transparent outline-none"
                        aria-label={`${line.name} quantity`}
                        value={line.qty}
                        readOnly
                      />
                      <button
                        type="button"
                        className="header-icon-btn !size-7"
                        aria-label={`Increase ${line.name} quantity`}
                        onClick={() => step(line.sku, 1)}
                      >
                        <i className="icon-plus text-[11px]" />
                      </button>
                    </div>
                    <span className="oi-line-total text-[12.5px] font-semibold w-16 text-end shrink-0">
                      {money(line.price * line.qty)}
                    </span>
                    <button
                      type="button"
                      className="header-icon-btn !size-7 shrink-0"
                      aria-label={`Remove ${line.name}`}
                      onClick={() => remove(line.sku)}
                    >
                      <i className="icon-trash-2 text-[12px] u-color-color-danger-600" />
                    </button>
                  </div>
                ))}
                {!lines.length && (
                  <p
                    className={`p-3 rounded-lg text-[12px] text-center u-background-surface-sunken ${
                      itemsError ? "u-color-color-danger-600 font-semibold" : "u-color-text-tertiary"
                    }`}
                    role={itemsError ? "alert" : undefined}
                  >
                    {itemsError ? "Add at least one product to create the order." : "No products added yet."}
                  </p>
                )}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="orderAddress1">
                    Address Line 1
                  </label>
                  <input
                    id="orderAddress1"
                    type="text"
                    defaultValue="248 Harborview Lane"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="orderCity">
                    شهر
                  </label>
                  <input id="orderCity" type="text" defaultValue="Portland" className="w-full field-control" />
                </div>
                <div>
                  <label className={LABEL} htmlFor="orderState">
                    State / Zip
                  </label>
                  <div className="flex items-center gap-2 mt-1.5">
                    <input id="orderState" type="text" defaultValue="OR" className="w-full field-control" />
                    <input type="text" defaultValue="97205" aria-label="Zip code" className="w-full field-control" />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="orderCountry">
                    کشور
                  </label>
                  <Select
                    inputId="orderCountry"
                    options={["United States", "Canada", "United Kingdom", "Australia"].map((value) => ({
                      value,
                      label: value,
                    }))}
                    defaultValue="United States"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2.5 mt-4 cursor-pointer">
                <input type="checkbox" defaultChecked className="size-4 rounded u-accent-color-color-primary-600" />
                <span className="text-[12.5px] font-medium">Billing address same as shipping</span>
              </label>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Order Notes</h2>
              <textarea
                rows={3}
                aria-label="Order notes"
                placeholder="Internal notes about this order (not visible to the customer)…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
          </div>

          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">خلاصه سفارش</h2>
              <div className="space-y-2 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">جمع جزء</span>
                  <span className="font-semibold">{money(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Shipping</span>
                  <span className="font-semibold">{shippingCost ? money(shippingCost) : "Free"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Tax (8%)</span>
                  <span className="font-semibold">{money(tax)}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[14px] font-bold u-border-color-border-subtle">
                  <span>مجموع</span>
                  <span>{money(total)}</span>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Shipping Method</h2>
              <div className="space-y-2">
                {SHIPPING.map((option) => (
                  <label
                    key={option.label}
                    className="radio-option flex items-center justify-between p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="oShip"
                        className="u-accent-color-color-primary-600"
                        checked={shipping === option.label}
                        onChange={() => setShipping(option.label)}
                      />
                      <span className="text-[12.5px] font-medium">{option.label}</span>
                    </span>
                    <span className="text-[12px] font-semibold">{option.cost ? money(option.cost) : "Free"}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">پرداخت</h2>
              <Select
                aria-label="پرداخت"
                options={[
                  "Send payment invoice to customer",
                  "Charge saved card on file",
                  "Mark as paid manually (cash / bank transfer)",
                ].map((value) => ({ value, label: value }))}
                defaultValue="Send payment invoice to customer"
              />
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Ava Kensington often orders matching accessories — consider suggesting the Leather Backpack Strap
                ($14.00).
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.orders} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDialog("draft")}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={createOrder}>
              <i className="icon-check text-[13px]" />
              Create Order
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={dialog === "draft"}
        onClose={() => setDialog(null)}
        message="This order has been saved as a draft. You can come back and finish it anytime from Orders."
        goLabel="Go to Orders"
        goTo={all_routes.orders}
      />
      <NewCustomerModal open={dialog === "customer"} onClose={() => setDialog(null)} onSave={saveCustomer} />
      <OrderCreatedModal order={created} onClose={() => setCreated(null)} onCreateAnother={createAnother} />
    </>
  );
};

export default OrderAdd;
