import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

interface AnalyticsEcommerceModalProps {
  decisionOpen: boolean;
  onDecisionClose: () => void;
  reportOpen: boolean;
  onReportClose: () => void;
}

const decisions = [
  {
    title: "Enterprise tier pricing update",
    detail: "Owner: Finance · Due Jul 25, 2026 · Status: In Review",
    tone: "u-background-surface-sunken_border-inline-start-3px-solid-colo",
  },
  {
    title: "Vendor contract renegotiation",
    detail: "Owner: Legal · Due Jul 30, 2026 · Status: In Review",
    tone: "u-background-surface-sunken_border-inline-start-3px-solid-colo",
  },
  {
    title: "Sunset legacy on-prem SKU",
    detail: "Owner: P. Delacroix · Status: Proposed",
    tone: "u-background-surface-sunken_border-inline-start-3px-solid-colo-3",
  },
  {
    title: "Open Singapore regional office",
    detail: "Owner: R. Alden · Status: Proposed",
    tone: "u-background-surface-sunken_border-inline-start-3px-solid-colo-3",
  },
  {
    title: "Reliability team headcount +4",
    detail: "Owner: M. Okoye · Approved Jul 18, 2026",
    tone: "u-background-surface-sunken_border-inline-start-3px-solid-colo-2",
  },
  {
    title: "Q3 marketing budget reallocation",
    detail: "Owner: CMO · Approved Jul 18, 2026",
    tone: "u-background-surface-sunken_border-inline-start-3px-solid-colo-2",
  },
];

const reportFindings = [
  {
    title: "Revenue up 18.6% MoM, led by Electronics",
    detail: "Profit contribution holding at 34.8% of revenue",
    tone: "u-background-surface-sunken_border-inline-start-3px-solid-colo-2",
  },
  {
    title: "14 SKUs approaching stockout",
    detail: "Restock recommended within 2 weeks to protect fulfillment speed",
    tone: "u-background-surface-sunken_border-inline-start-3px-solid-colo",
  },
  {
    title: "Email campaign delivering 1,335% ROI",
    detail: "Best-performing channel this month — consider reallocating budget from Affiliate",
    tone: "bg-[var(--surface-sunken)] [border-inline-start:3px_solid_var(--color-info-500)]",
  },
];

// Overlays for the Business Intelligence dashboard: Decision Tracker and AI Report drawers, scroll-to-top.
const AnalyticsEcommerceModal = ({
  decisionOpen,
  onDecisionClose,
  reportOpen,
  onReportClose,
}: AnalyticsEcommerceModalProps) => {
  return (
    <>
      {/* Decision Tracker Drawer */}
      <Drawer open={decisionOpen} onClose={onDecisionClose} labelledBy="decisionDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b border-color-subtle">
          <h3 id="decisionDrawerTitle" className="font-display font-bold text-[15px]">
            Decision Tracker — Full View
          </h3>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onDecisionClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="p-4 space-y-3">
          {decisions.map((decision) => (
            <div key={decision.title} className={`rounded-lg p-3 ${decision.tone}`}>
              <p className="text-[12.5px] font-semibold">{decision.title}</p>
              <p className="text-[11px] mt-1 text-tertiary">{decision.detail}</p>
            </div>
          ))}
        </div>
      </Drawer>

      {/* AI Report Panel */}
      <Drawer open={reportOpen} onClose={onReportClose} labelledBy="aiReportDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b border-color-subtle">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-8 rounded-lg u-background-linear-gradient-135deg-color-primary-600-color-ac">
              <i className="icon-sparkle text-[14px]" />
            </span>
            <h3 id="aiReportDrawerTitle" className="font-display font-bold text-[15px]">
              AI Business Report
            </h3>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onReportClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <div className="rounded-xl p-3.5 bg-sunken-bordered">
            <p className="text-[12px] leading-relaxed text-secondary">
              Summarized from this period's revenue, marketing, inventory &amp; refund signals.
            </p>
          </div>
          <div className="space-y-2.5">
            {reportFindings.map((finding) => (
              <div key={finding.title} className={`rounded-lg p-3 ${finding.tone}`}>
                <p className="text-[12.5px] font-semibold">{finding.title}</p>
                <p className="text-[11px] mt-1 text-tertiary">{finding.detail}</p>
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-primary w-full !text-[12.5px]">
            <i className="icon-file-down text-[13px]" />
            Download Full Report
          </button>
        </div>
      </Drawer>

      <ScrollToTop />
    </>
  );
};

export default AnalyticsEcommerceModal;
