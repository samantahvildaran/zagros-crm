import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

export type RecentOrder = {
  id: string;
  customer: string;
  rep: string;
  region: string;
  amount: string;
  date: string;
  status: "Paid" | "Invoiced" | "Overdue";
  stage: string;
  note: string;
};

interface SalesAnalyticsModalProps {
  deal: RecentOrder | null;
  onDealClose: () => void;
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

// Overlays for the Sales Analytics dashboard: the deal detail drawer and scroll-to-top.
const SalesAnalyticsModal = ({ deal: selectedDeal, onDealClose }: SalesAnalyticsModalProps) => {
  // Keep showing the last deal while the drawer slides out after closing.
  const [deal, setDeal] = useState(selectedDeal);
  if (selectedDeal && selectedDeal !== deal) setDeal(selectedDeal);

  return (
    <>
      <Drawer open={!!selectedDeal} onClose={onDealClose} className="glass-panel" labelledBy="dealDrawerTitle">
        {deal && (
          <>
            <div className="flex items-center justify-between gap-3 p-5 border-b u-border-color-border-subtle">
              <div>
                <p className="text-[11px] u-color-text-tertiary">Order {deal.id}</p>
                <h3 id="dealDrawerTitle" className="font-display font-bold text-[16px] mt-0.5">
                  {deal.customer}
                </h3>
              </div>
              <button
                type="button"
                className="grid place-items-center size-8 rounded-lg hover:bg-[var(--surface-sunken)]"
                aria-label="بستن"
                onClick={onDealClose}
              >
                <i className="icon-x text-[15px]" />
              </button>
            </div>
            <div className="p-5 space-y-4 overflow-y-auto scroll-thin max-h-[calc(100vh-76px)]">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg p-3 u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary">مبلغ</p>
                  <p className="font-display font-bold text-[16px] mt-0.5">{deal.amount}</p>
                </div>
                <div className="rounded-lg p-3 u-background-surface-sunken">
                  <p className="text-[10.5px] u-color-text-tertiary">مرحله</p>
                  <p className="font-display font-bold text-[16px] mt-0.5">{deal.stage}</p>
                </div>
              </div>
              <div>
                <p className="text-[11.5px] font-semibold mb-2">مالک</p>
                <div className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-9 rounded-full shrink-0 font-display font-bold text-[12px] u-background-color-primary-600_color-color-neutral-0">
                    {initials(deal.rep)}
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">{deal.rep}</p>
                    <p className="text-[10.5px] u-color-text-tertiary">{deal.region}</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-[11.5px] font-semibold mb-2">یادداشت‌ها</p>
                <p className="text-[12px] leading-relaxed u-color-text-secondary">{deal.note}</p>
              </div>
              <button type="button" className="btn btn-primary w-full !text-[12.5px]">
                <i className="icon-external-link text-[13px]" />
                Open Full Deal Record
              </button>
            </div>
          </>
        )}
      </Drawer>

      <ScrollToTop />
    </>
  );
};

export default SalesAnalyticsModal;
