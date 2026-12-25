import { useState, type ReactNode } from "react";
import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";
import Select from "../../../components/select/Select";

export type PosOrder = {
  id: string;
  // "T-12" or "Online"
  location: string;
  // Card timer badge: elapsed time ("6:52") or a state ("Ready", "Served")
  timer: string;
  timerClass: string;
  // "2× Margherita, 1× Caesar Salad"
  items: string;
  className: string;
  content: ReactNode;
};

export type PosOrderStage = "new" | "preparing" | "ready" | "served";

interface RestaurantPosModalProps {
  order: { order: PosOrder; stage: PosOrderStage } | null;
  onOrderClose: () => void;
  copilotOpen: boolean;
  onCopilotClose: () => void;
}

// Menu prices for the orders on the board.
const menuPrices: Record<string, number> = {
  Margherita: 16,
  "Caesar Salad": 12,
  "Ribeye 12oz": 42,
  Mash: 6,
  "Pad Thai": 17,
  "Spring Rolls": 8,
  "Heirloom Tomato Burrata": 15,
  "Sparkling Water": 4,
  "Grilled Salmon": 28,
  "Iced Tea": 4,
  "Lamb Chops": 25.5,
  Risotto: 22,
  "Truffle Pasta": 24,
  Bruschetta: 10,
  Cheeseburger: 15,
  Fries: 5,
  "Butter Chicken": 19,
  Naan: 3.5,
  "Cobb Salad": 14,
  "Poke Bowl": 18,
  Lemonade: 5,
  Espresso: 3.5,
  Tiramisu: 9,
  Malbec: 14,
};

const rial = new Intl.NumberFormat("fa-IR", { style: "currency", currency: "IRR" });
const fieldClass =
  "w-full px-3 py-2.5 rounded-lg text-[13px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";
const toOptions = (labels: string[]) => labels.map((label) => ({ value: label, label }));
const stationOptions = toOptions(["Grill", "Fry", "Salad", "Dessert"]);
const serverOptions = toOptions(["Rina K.", "Maya S."]);
const priorityOptions = toOptions(["Rush", "Normal"]);

const orderLines = (items: string) =>
  items.split(", ").map((item) => {
    const [, quantity, name] = item.match(/^(\d+)× (.+)$/) ?? [item, "1", item];
    return { label: item, total: Number(quantity) * (menuPrices[name] ?? 0) };
  });

const orderTitle = (order: PosOrder) =>
  `Order #${order.id} · ${order.location.startsWith("T-") ? `Table ${order.location.slice(2)}` : order.location}`;

// The status badge follows the column the card is in now.
const orderStatus = (order: PosOrder, stage: PosOrderStage) => {
  const elapsed = /^\d+:\d{2}$/.test(order.timer) ? ` · ${order.timer} elapsed` : "";
  if (stage === "preparing" && order.timerClass === "badge-danger")
    return { className: "badge-danger", icon: "icon-flame", label: `Running late${elapsed}` };
  if (stage === "preparing") return { className: "badge-warning", icon: "icon-clock", label: `Preparing${elapsed}` };
  if (stage === "ready") return { className: "badge-success", icon: "icon-check", label: "Ready for pickup" };
  if (stage === "served") return { className: "badge-primary", icon: "icon-check-check", label: "Served" };
  return { className: "badge-neutral", icon: "icon-circle", label: `New order${elapsed}` };
};

// Overlays for the Restaurant POS dashboard: the order detail drawer (opened from any card on the Live Orders
// board), the AI Copilot drawer and scroll-to-top.
const RestaurantPosModal = ({
  order: selectedOrder,
  onOrderClose,
  copilotOpen,
  onCopilotClose,
}: RestaurantPosModalProps) => {
  // Keep showing the last order while the drawer slides out after closing.
  const [current, setCurrent] = useState(selectedOrder);
  if (selectedOrder && selectedOrder !== current) setCurrent(selectedOrder);

  const lines = current ? orderLines(current.order.items) : [];
  const status = current ? orderStatus(current.order, current.stage) : null;

  return (
    <>
      {/* ============ Order Detail Drawer ============ */}
      <Drawer open={!!selectedOrder} onClose={onOrderClose} labelledBy="orderDetailDrawerTitle">
        <div className="flex items-center justify-between px-5 py-4 border-b u-border-color-border-subtle">
          <div>
            <h2 id="orderDetailDrawerTitle" className="font-display font-bold text-[15px]">
              {current && orderTitle(current.order)}
            </h2>
            {status && (
              <span className={`badge-soft ${status.className} !text-[10px] mt-1 inline-flex`}>
                <i className={`${status.icon} text-[9px]`} />
                {status.label}
              </span>
            )}
          </div>
          <button
            type="button"
            className="grid place-items-center size-8 rounded-lg hover:bg-[var(--surface-sunken)]"
            aria-label="بستن"
            onClick={onOrderClose}
          >
            <i className="icon-x text-[14px]" />
          </button>
        </div>
        {current && (
          // Keyed by order so the form fields reset for each order.
          <div key={current.order.id} className="p-5 space-y-4 overflow-y-auto scroll-thin">
            <div>
              <p className="block text-[11.5px] font-semibold mb-1.5">موارد</p>
              <ul className="space-y-2">
                {lines.map((line) => (
                  <li
                    key={line.label}
                    className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken"
                  >
                    <span className="text-[12.5px] font-medium">{line.label}</span>
                    <span className="text-[12px] font-semibold">{rial.format(line.total)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <label htmlFor="orderStation" className="block text-[11.5px] font-semibold mb-1.5">
                Station
              </label>
              <Select inputId="orderStation" options={stationOptions} defaultValue={stationOptions[0].value} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="orderServer" className="block text-[11.5px] font-semibold mb-1.5">
                  Server
                </label>
                <Select inputId="orderServer" options={serverOptions} defaultValue={serverOptions[0].value} />
              </div>
              <div>
                <label htmlFor="orderPriority" className="block text-[11.5px] font-semibold mb-1.5">
                  اولویت
                </label>
                <Select
                  inputId="orderPriority"
                  options={priorityOptions}
                  defaultValue={status?.className === "badge-danger" ? "Rush" : "Normal"}
                />
              </div>
            </div>
            <div>
              <label htmlFor="orderKitchenNote" className="block text-[11.5px] font-semibold mb-1.5">
                Kitchen note
              </label>
              <textarea
                id="orderKitchenNote"
                rows={3}
                placeholder="e.g. Allergy - no dairy in risotto"
                className={`${fieldClass} resize-none`}
              />
            </div>
            <div className="flex items-center justify-between text-[13px] font-bold pt-2 border-t u-border-color-border-subtle">
              <span>مجموع</span>
              <span>{rial.format(lines.reduce((sum, line) => sum + line.total, 0))}</span>
            </div>
          </div>
        )}
        <div className="flex items-center gap-2 px-5 py-4 border-t u-border-color-border-subtle">
          <button type="button" className="btn btn-primary flex-1 !text-[12.5px]">
            <i className="icon-bell-ring text-[12px]" />
            Flag Expo
          </button>
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={onOrderClose}>
            بستن
          </button>
        </div>
      </Drawer>

      {/* ============ AI Copilot Slide-over Drawer ============ */}
      <Drawer open={copilotOpen} onClose={onCopilotClose} labelledBy="posCopilotDrawerTitle">
        <div className="flex items-center justify-between px-5 py-4 border-b u-border-color-border-subtle">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-9 rounded-xl badge-solid-accent">
              <i className="icon-sparkles text-[16px]" />
            </span>
            <div>
              <h2 id="posCopilotDrawerTitle" className="font-display font-bold text-[15px]">
                دستیار هوش مصنوعی
              </h2>
              <p className="text-[10.5px] u-color-text-tertiary">Kitchen &amp; floor operations assistant</p>
            </div>
          </div>
          <button
            type="button"
            className="grid place-items-center size-8 rounded-lg hover:bg-[var(--surface-sunken)]"
            aria-label="بستن"
            onClick={onCopilotClose}
          >
            <i className="icon-x text-[14px]" />
          </button>
        </div>
        <div className="p-5 space-y-4 overflow-y-auto scroll-thin">
          {[
            {
              text: "Grill station is running 3.4 min over target. Suggest re-routing 2 upcoming lamb chop tickets to a second grill hand, or 86 the item after the current queue clears.",
              action: "Apply",
            },
            {
              text: "Table T-08 has been seated 52 minutes — above your 45 min average turn. Consider a gentle check-in for dessert or bill.",
              action: "Notify server",
            },
            {
              text: "Salmon fillet stock is down to 4 lbs (critical). At current burn rate you’ll 86 Miso Glazed Cod in ~35 minutes unless restocked.",
              action: "Reorder now",
            },
          ].map((suggestion) => (
            <div key={suggestion.action} className="ai-callout rounded-xl p-3.5">
              <p className="text-[12px] leading-relaxed font-medium">{suggestion.text}</p>
              <div className="flex gap-2 mt-2.5">
                <button type="button" className="btn btn-outline !text-[11px] !py-1.5">
                  {suggestion.action}
                </button>
                <button type="button" className="btn btn-outline !text-[11px] !py-1.5">
                  Dismiss
                </button>
              </div>
            </div>
          ))}
          <div>
            <label htmlFor="posCopilotQuestion" className="block text-[11.5px] font-semibold mb-1.5">
              Ask Copilot
            </label>
            <div className="flex items-center gap-2">
              <input
                id="posCopilotQuestion"
                type="text"
                placeholder="e.g. Which tables need attention?"
                className={fieldClass}
              />
              <button
                type="button"
                className="grid place-items-center size-10 rounded-lg shrink-0 badge-solid-primary"
                aria-label="ارسال پیام"
              >
                <i className="icon-arrow-up text-[14px]" />
              </button>
            </div>
          </div>
        </div>
      </Drawer>

      <ScrollToTop />
    </>
  );
};

export default RestaurantPosModal;
