import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

interface FoodDeliveryModalProps {
  copilotOpen: boolean;
  onCopilotClose: () => void;
}

// Overlays for the Food Delivery dashboard: the AI Marketplace Copilot drawer (opened by
// "Ask Copilot") and scroll-to-top.
const FoodDeliveryModal = ({ copilotOpen, onCopilotClose }: FoodDeliveryModalProps) => {
  return (
    <>
      {/* ============ AI Copilot Drawer ============ */}
      <Drawer
        open={copilotOpen}
        onClose={onCopilotClose}
        className="!max-w-sm p-5 overflow-y-auto scroll-thin"
        labelledBy="aiCopilotDrawerTitle"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 id="aiCopilotDrawerTitle" className="font-display font-bold text-[15px] flex items-center gap-1.5">
            <i className="icon-sparkles text-[14px] u-color-color-accent-500" />
            AI Marketplace Copilot
          </h2>
          <button type="button" className="header-icon-btn" onClick={onCopilotClose} aria-label="بستن">
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <p className="text-[12px] mb-4 u-color-text-tertiary">
          Marketplace-wide recommendations based on demand, rider supply, and restaurant performance.
        </p>
        <div className="space-y-3">
          <div className="ai-callout rounded-xl p-3.5">
            <p className="text-[11.5px] font-semibold mb-1">Rebalance rider supply</p>
            <p className="text-[11.5px] leading-snug">
              Harborfront is projected to fall short by 22 riders at the 7 PM peak. Reassign idle riders from Metro
              North.
            </p>
            <button type="button" className="btn btn-primary !text-[11px] mt-2.5 !py-1.5">
              Apply suggestion
            </button>
          </div>
          <div className="ai-callout rounded-xl p-3.5">
            <p className="text-[11.5px] font-semibold mb-1">Boost slow-moving kitchens</p>
            <p className="text-[11.5px] leading-snug">
              Old Port restaurants are underperforming forecast by 18%. Launch a flash promo to drive demand.
            </p>
            <button type="button" className="btn btn-primary !text-[11px] mt-2.5 !py-1.5">
              Apply suggestion
            </button>
          </div>
          <div className="ai-callout rounded-xl p-3.5">
            <p className="text-[11.5px] font-semibold mb-1">Dynamic pricing</p>
            <p className="text-[11.5px] leading-snug">
              Apply a $0.80 surge fee in Uptown Grid during the 7–8 PM peak to rebalance supply and demand.
            </p>
            <button type="button" className="btn btn-primary !text-[11px] mt-2.5 !py-1.5">
              Apply suggestion
            </button>
          </div>
        </div>
        <h3 className="text-[12px] font-bold uppercase tracking-wide mt-6 mb-2 u-color-text-tertiary">پرسش از دستیار</h3>
        <div className="flex items-center gap-2">
          <input
            type="text"
            className="form-input flex-1 !text-[12px]"
            placeholder="e.g. Which zone needs more riders?"
            aria-label="از دستیار بپرس"
          />
          <button type="button" className="btn btn-primary !px-3" aria-label="ارسال">
            <i className="icon-send text-[13px]" />
          </button>
        </div>
      </Drawer>
      <ScrollToTop />
    </>
  );
};

export default FoodDeliveryModal;
