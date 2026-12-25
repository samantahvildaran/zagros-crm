import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

interface LogisticsDashboardModalProps {
  copilotOpen: boolean;
  onCopilotClose: () => void;
  shipmentOpen: boolean;
  onShipmentClose: () => void;
}

// Overlays for the Logistics dashboard: the AI Copilot drawer, the shipment drawer (opened by the map's "View
// shipment" button) and scroll-to-top.
const LogisticsDashboardModal = ({
  copilotOpen,
  onCopilotClose,
  shipmentOpen,
  onShipmentClose,
}: LogisticsDashboardModalProps) => {
  return (
    <>
      {/* ============ AI Copilot Drawer ============ */}
      <Drawer open={copilotOpen} onClose={onCopilotClose} labelledBy="copilotDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle_backdrop-filter-blur-8px_backgrou">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-8 rounded-lg u-background-linear-gradient-135deg-color-primary-600-color-ac">
              <i className="icon-sparkles text-[14px]" />
            </span>
            <h3 id="copilotDrawerTitle" className="font-display font-bold text-[15px]">
              دستیار هوش مصنوعی
            </h3>
          </div>
          <button type="button" className="header-icon-btn" onClick={onCopilotClose} aria-label="بستن">
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <div className="rounded-xl p-3.5 u-background-surface-sunken_border-1px-solid-border-subtle">
            <p className="text-[12px] leading-relaxed u-color-text-secondary">
              Ask me about fleet status, delivery risk, warehouse capacity, or route optimization — I have live context
              on the network.
            </p>
          </div>
          <div className="space-y-2.5">
            <div className="ai-callout rounded-xl p-3">
              <p className="text-[11.5px] leading-snug font-medium">
                3 shipments are trending toward missed SLA today. Reroute SHP-88213 via Denver hub to recover 90
                minutes.
              </p>
            </div>
            <div className="ai-callout rounded-xl p-3">
              <p className="text-[11.5px] leading-snug font-medium">
                DC-Memphis is at 94% capacity — recommend diverting inbound restock to DC-Dallas (42% utilized) for the
                next 48h.
              </p>
            </div>
            <div className="ai-callout rounded-xl p-3">
              <p className="text-[11.5px] leading-snug font-medium">
                TRK-4471's reefer unit has drifted 2°C above threshold twice this week — schedule a maintenance check
                before next cold-chain run.
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <button
              type="button"
              className="w-full text-left px-3 py-2.5 rounded-lg text-[12.5px] font-medium hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
            >
              Which shipments are at risk today?
            </button>
            <button
              type="button"
              className="w-full text-left px-3 py-2.5 rounded-lg text-[12.5px] font-medium hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
            >
              Suggest a rebalancing plan for warehouses
            </button>
            <button
              type="button"
              className="w-full text-left px-3 py-2.5 rounded-lg text-[12.5px] font-medium hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
            >
              Summarize fleet maintenance needs
            </button>
          </div>
        </div>
        <div className="p-4 border-t mt-auto u-border-color-border-subtle">
          <div className="relative">
            <input
              type="text"
              placeholder="Message AI Copilot…"
              aria-label="Message AI Copilot"
              className="w-full py-2.5 ps-3.5 pe-10 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            />
            <button
              type="button"
              className="absolute top-1/2 -translate-y-1/2 end-2 grid place-items-center size-7 rounded-md u-background-color-primary-600_color-fff"
              aria-label="ارسال پیام"
            >
              <i className="icon-arrow-up text-[13px]" />
            </button>
          </div>
        </div>
      </Drawer>
      {/* ============ Shipment Detail Drawer ============ */}
      <Drawer open={shipmentOpen} onClose={onShipmentClose} className="!max-w-sm" labelledBy="shipmentDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
          <h3 id="shipmentDrawerTitle" className="font-display font-bold text-[15px]">
            Shipment Details
          </h3>
          <button type="button" className="header-icon-btn" onClick={onShipmentClose} aria-label="بستن">
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="p-4 space-y-4 overflow-y-auto scroll-thin">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display font-bold text-[15px]">SHP-88213</p>
              <p className="text-[11.5px] u-color-text-tertiary">Memphis DC → Denver, CO</p>
            </div>
            <span className="badge-soft badge-warning">با تأخیر</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] u-color-text-tertiary">حمل‌کننده</p>
              <p className="text-[12px] font-semibold mt-0.5">FedEx Freight</p>
            </div>
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] u-color-text-tertiary">Container</p>
              <p className="text-[12px] font-semibold mt-0.5">CNT-90112</p>
            </div>
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] u-color-text-tertiary">وزن</p>
              <p className="text-[12px] font-semibold mt-0.5">14,200 lb</p>
            </div>
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] u-color-text-tertiary">زمان تقریبی</p>
              <p className="text-[12px] font-semibold mt-0.5">Jul 22, 4:30 PM</p>
            </div>
          </div>
          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">Tracking</h4>
            <ol className="relative border-s-2 ps-4 space-y-4 u-border-color-border-subtle">
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full u-background-color-success-500" />
                <p className="text-[11.5px] font-semibold">Picked up · Memphis DC</p>
                <p className="text-[10px] u-color-text-tertiary">Jul 20, 6:12 AM</p>
              </li>
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full u-background-color-warning-500" />
                <p className="text-[11.5px] font-semibold">Delay flagged — weather reroute</p>
                <p className="text-[10px] u-color-text-tertiary">Jul 21, 3:10 PM</p>
              </li>
              <li className="relative">
                <span className="absolute -start-[21px] top-0.5 size-3 rounded-full u-background-surface-sunken_border-2px-solid-border-default" />
                <p className="text-[11.5px] font-semibold u-color-text-tertiary">در حال تحویل</p>
                <p className="text-[10px] u-color-text-tertiary">ETA Jul 22, 4:30 PM</p>
              </li>
            </ol>
          </div>
          <button type="button" className="btn btn-primary w-full !text-[12.5px]">
            Contact Carrier
          </button>
        </div>
      </Drawer>
      <ScrollToTop />
    </>
  );
};

export default LogisticsDashboardModal;
