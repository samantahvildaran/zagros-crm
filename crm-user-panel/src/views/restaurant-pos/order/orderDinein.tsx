import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Toast from "../../../components/toast/Toast";
import { useToast } from "../../../hooks/useToast";
import { all_routes } from "../../../routes/all_routes";
import {
  DINEIN_CATEGORIES,
  DINEIN_ORDER,
  DINEIN_TILES,
  formatMoney,
  SERVICE_RATE,
  TAX_RATE,
  type DineInTile,
  type OrderLine,
} from "./orderDineinData";
import { SendToKitchenModal } from "./orderModal";

const OrderDinein = () => {
  const [category, setCategory] = useState("All");
  const [order, setOrder] = useState<OrderLine[]>(DINEIN_ORDER);
  const [sendOpen, setSendOpen] = useState(false);
  const toast = useToast();

  const visibleTiles =
    category === "All"
      ? DINEIN_TILES
      : DINEIN_TILES.filter((tile) => tile.category === category);

  const addItem = (tile: DineInTile) =>
    setOrder((current) =>
      current.some((line) => line.name === tile.name)
        ? current.map((line) =>
            line.name === tile.name ? { ...line, qty: line.qty + 1 } : line,
          )
        : [...current, { name: tile.name, price: tile.price, qty: 1, note: "" }],
    );

  // Stepping the last one off the line removes it, as the template does.
  const stepQty = (name: string, delta: number) =>
    setOrder((current) =>
      current
        .map((line) => (line.name === name ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0),
    );

  const itemCount = order.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = order.reduce((sum, line) => sum + line.price * line.qty, 0);
  const tax = subtotal * TAX_RATE;
  const service = subtotal * SERVICE_RATE;

  return (
    <>
      <Breadcrumb title="Order Dine-in" />
      <main className="p-4 lg:p-6 max-w-full mx-auto space-y-4 w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.orderBoard}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px] flex items-center gap-2">
                Table 8{" "}
                <span className="badge-soft badge-warning !text-[10.5px]">
                  <i className="icon-flame text-[9px]" />
                  در حال آماده‌سازی
                </span>
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                <i className="icon-users-round text-[11px]" /> 4 guests ·
                Server: Maya T. · Opened 12 min ago
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Menu Panel ============ */}
          <div className="xl:col-span-8 space-y-3">
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search menu items…"
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
                <button
                  type="button"
                  className="header-icon-btn"
                  title="Filter"
                  aria-label="فیلترها"
                >
                  <i className="icon-sliders-horizontal text-[14px]" />
                </button>
              </div>
              <div
                id="menuCategoryChips"
                className="flex items-center gap-1.5 overflow-x-auto scroll-thin pt-2.5 mt-2.5 border-t u-border-color-border-subtle"
              >
                {DINEIN_CATEGORIES.map((name) => (
                  <button
                    key={name}
                    type="button"
                    className={`menu-cat-chip shrink-0 px-3.5 py-2 rounded-lg text-[12px] font-semibold ${
                      category === name
                        ? "u-background-color-primary-600_color-fff"
                        : "u-background-surface-sunken_color-text-tertiary"
                    }`}
                    onClick={() => setCategory(name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div
              id="menuItemsGrid"
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {visibleTiles.map((tile) => (
                <button
                  key={tile.name}
                  type="button"
                  className="menu-item-tile group surface-card !p-0 overflow-hidden text-start transition-all hover:shadow-lg hover:-translate-y-0.5"
                  onClick={() => addItem(tile)}
                >
                  <span className="block relative h-28 overflow-hidden">
                    <ImageWithBasePath
                      src={tile.image}
                      alt={tile.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="block absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    {tile.badge && (
                      <span
                        className={`absolute top-2 start-2 badge-soft ${tile.badge.cls} !text-[9px] !bg-white/90`}
                      >
                        <i className={`${tile.badge.icon} text-[8px]`} />
                        {tile.badge.text}
                      </span>
                    )}
                    {tile.prepTime && (
                      <span className="absolute bottom-2 start-2 badge-soft !text-[9px] !bg-white/85 !text-neutral-700">
                        <i className="icon-clock text-[8px]" />
                        {tile.prepTime}
                      </span>
                    )}
                    <span className="absolute bottom-2 end-2 grid place-items-center size-7 rounded-full bg-white shadow-md text-primary-600 transition-transform group-hover:scale-110">
                      <i className="icon-plus text-[13px]" />
                    </span>
                  </span>
                  <span className="block p-3">
                    <span className="block text-[10.5px] u-color-text-tertiary">
                      {tile.category}
                    </span>
                    <span className="block text-[13px] font-semibold truncate mt-0.5">
                      {tile.name}
                    </span>
                    <span className="flex items-center justify-between mt-1.5">
                      <span className="text-[13px] font-bold u-color-color-primary-600">
                        {tile.priceLabel}
                      </span>
                      <span className="flex items-center gap-1 text-[10.5px] u-color-text-tertiary">
                        <i className="icon-star text-[10px] u-color-color-warning-500" />
                        {tile.rating}
                      </span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          {/* ============ Order Summary ============ */}
          <div className="xl:col-span-4">
            <div className="surface-card !p-0 overflow-hidden sticky top-4">
              <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
                <h2 className="font-display font-bold text-[14px]">
                  Current Order
                </h2>
                <span className="badge-soft badge-neutral !text-[10.5px]">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </span>
              </div>
              <div
                id="orderRows"
                className="p-3 space-y-2 max-h-[320px] overflow-y-auto scroll-thin"
              >
                {order.map((line) => (
                  <div
                    key={line.name}
                    className="order-row flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken"
                  >
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        className="header-icon-btn !size-6"
                        onClick={() => stepQty(line.name, -1)}
                        aria-label="حذف"
                      >
                        <i className="icon-minus text-[11px]" />
                      </button>
                      <span className="qty-value text-[12px] font-bold w-4 text-center">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        className="header-icon-btn !size-6"
                        onClick={() => stepQty(line.name, 1)}
                        aria-label="افزودن"
                      >
                        <i className="icon-plus text-[11px]" />
                      </button>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold truncate">
                        {line.name}
                      </p>
                      {line.note && (
                        <p className="text-[10.5px] u-color-text-tertiary">
                          {line.note}
                        </p>
                      )}
                    </div>
                    <span className="line-total text-[12.5px] font-semibold shrink-0">
                      {formatMoney(line.price * line.qty)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t u-border-color-border-subtle">
                <label className="text-[11px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                  Order Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Birthday, allergy alerts…"
                  className="w-full field-control !text-[11.5px]"
                  defaultValue={""}
                />
              </div>
              <div className="p-4 space-y-1.5 border-t text-[12px] u-border-color-border-subtle">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">جمع جزء</span>
                  <span className="font-semibold">{formatMoney(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Tax (8%)</span>
                  <span className="font-semibold">{formatMoney(tax)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    Service Charge (5%)
                  </span>
                  <span className="font-semibold">{formatMoney(service)}</span>
                </div>
              </div>
              <div className="px-4 py-3 border-t flex items-center justify-between font-bold text-[15px] u-border-color-border-subtle">
                <span>مجموع</span>
                <span className="u-color-color-primary-600">
                  {formatMoney(subtotal + tax + service)}
                </span>
              </div>
              <div className="p-4 pt-0">
                <button
                  type="button"
                  className="btn btn-primary !text-[12px] w-full justify-center"
                  onClick={() => setSendOpen(true)}
                >
                  <i className="icon-chef-hat text-[12px]" />
                  Send to Kitchen
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SendToKitchenModal
        open={sendOpen}
        onClose={() => setSendOpen(false)}
        onConfirm={() => {
          setSendOpen(false);
          toast.show("Order sent to kitchen");
        }}
      />
      <Toast message={toast.message} />
    </>
  );
};

export default OrderDinein;
