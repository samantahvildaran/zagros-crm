import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

export type CrmDeal = {
  name: string;
  initials: string;
  initialsClass: string;
  location: string;
  dealType: string;
  value: string;
  probability: number;
  owner: string;
  ownerAvatar: string;
  industry: string;
  expectedClose: string;
};

interface CrmDashboardModalProps {
  deal: CrmDeal | null;
  onDealClose: () => void;
}

// Pipeline stage implied by the deal type and win probability.
const dealStage = (deal: CrmDeal) => {
  if (deal.dealType === "Closed Won") return { label: "Won", className: "badge-success" };
  if (deal.probability >= 80) return { label: "Negotiation", className: "badge-info" };
  if (deal.probability >= 60) return { label: "Proposal", className: "badge-warning" };
  if (deal.probability >= 40) return { label: "Qualified", className: "badge-primary" };
  return { label: "New", className: "badge-neutral" };
};

const probabilityTone = (probability: number) =>
  probability >= 90
    ? "u-color-color-danger-600"
    : probability >= 60
      ? "u-color-color-warning-600"
      : "u-color-text-secondary";

const dealTags = (deal: CrmDeal) => [
  { label: deal.industry, className: "badge-neutral" },
  deal.probability >= 80
    ? { label: "High Priority", className: "badge-danger" }
    : deal.probability >= 50
      ? { label: "Medium Priority", className: "badge-warning" }
      : { label: "Low Priority", className: "badge-neutral" },
  Number(deal.value.replace(/[^\d]/g, "")) >= 100000
    ? { label: "Enterprise", className: "badge-primary" }
    : { label: "Mid-Market", className: "badge-info" },
];

const stageTimeline: Record<string, { icon: string; text: string }[]> = {
  Negotiation: [
    { icon: "icon-message-circle", text: "Sent renewal pricing options · 2m ago" },
    { icon: "icon-phone", text: "18 min negotiation call · Today" },
    { icon: "icon-file-text", text: "Contract redline viewed 3 times · Yesterday" },
  ],
  Proposal: [
    { icon: "icon-file-text", text: "Proposal opened by the champion · 1h ago" },
    { icon: "icon-calendar", text: "Pricing review scheduled · Tomorrow" },
    { icon: "icon-phone", text: "Discovery call completed · 3d ago" },
  ],
  Qualified: [
    { icon: "icon-mail", text: "Shared a tailored case study · Today" },
    { icon: "icon-users", text: "Stakeholder map updated · Yesterday" },
    { icon: "icon-phone", text: "Qualification call completed · 4d ago" },
  ],
  New: [
    { icon: "icon-mail", text: "Intro email sent · Today" },
    { icon: "icon-user-plus", text: "Lead assigned from inbound form · Yesterday" },
    { icon: "icon-globe", text: "Visited the pricing page twice · 2d ago" },
  ],
  Won: [
    { icon: "icon-badge-check", text: "Contract signed · Today" },
    { icon: "icon-calendar", text: "Kickoff call booked · Next week" },
    { icon: "icon-file-text", text: "Procurement approval received · Yesterday" },
  ],
};

// Overlays for the CRM dashboard: the deal details drawer (opened from the Top Deals cards) and
// scroll-to-top.
const CrmDashboardModal = ({ deal: selectedDeal, onDealClose }: CrmDashboardModalProps) => {
  // Keep showing the last deal while the drawer slides out after closing.
  const [deal, setDeal] = useState(selectedDeal);
  if (selectedDeal && selectedDeal !== deal) setDeal(selectedDeal);
  const stage = deal ? dealStage(deal) : null;

  return (
    <>
      {/* ============ Deal Detail Drawer ============ */}
      <Drawer
        open={!!selectedDeal}
        onClose={onDealClose}
        className="!max-w-sm p-5 overflow-y-auto scroll-thin"
        labelledBy="dealDrawerTitle"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 id="dealDrawerTitle" className="font-display font-bold text-[15px]">
            Deal Details
          </h2>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onDealClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        {deal && stage && (
          <>
            <div className="flex items-center gap-3 mb-5">
              <span
                className={`grid place-items-center size-14 rounded-xl shrink-0 text-[13px] font-bold ${deal.initialsClass}`}
              >
                {deal.initials}
              </span>
              <div className="min-w-0">
                <p className="font-display font-bold text-[15px] truncate">{deal.name}</p>
                <p className="text-[12px] u-color-text-tertiary">
                  {deal.dealType} · {deal.location}
                </p>
                <span className={`badge-soft ${stage.className} !text-[10px] mt-1 inline-flex`}>{stage.label}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-5">
              <a href="tel:+1234567890" className="btn btn-outline !text-[11px] !px-2">
                <i className="icon-phone text-[12px]" />
                Call
              </a>
              <a href="mailto:example@mail.com" className="btn btn-outline !text-[11px] !px-2">
                <i className="icon-mail text-[12px]" />
                ایمیل
              </a>
              <button type="button" className="btn btn-outline !text-[11px] !px-2">
                <i className="icon-calendar-plus text-[12px]" />
                Book
              </button>
            </div>
            <div className="space-y-2 text-[12px] mb-5">
              <div className="flex items-center justify-between">
                <span className="u-color-text-tertiary">Deal value</span>
                <span className="font-semibold">{deal.value}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="u-color-text-tertiary">Win probability</span>
                <span className={`font-semibold ${probabilityTone(deal.probability)}`}>{deal.probability}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="u-color-text-tertiary">Expected close</span>
                <span className="font-semibold">{deal.expectedClose}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="u-color-text-tertiary">Deal owner</span>
                <span className="font-semibold flex items-center gap-1.5">
                  <ImageWithBasePath src={deal.ownerAvatar} className="size-5 rounded-full" alt="" />
                  {deal.owner}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {dealTags(deal).map((tag) => (
                <span key={tag.label} className={`badge-soft ${tag.className} !text-[10px]`}>
                  {tag.label}
                </span>
              ))}
            </div>
            <h3 className="text-[12px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">Deal Timeline</h3>
            <ul className="space-y-2.5 text-[11.5px]">
              {stageTimeline[stage.label].map((event) => (
                <li key={event.text} className="flex items-start gap-2">
                  <i className={`${event.icon} text-[12px] mt-0.5 shrink-0 u-color-text-tertiary`} />
                  <span>{event.text}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Drawer>

      <ScrollToTop />
    </>
  );
};

export default CrmDashboardModal;
