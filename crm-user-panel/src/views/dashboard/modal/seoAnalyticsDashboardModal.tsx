import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

export type SeoKeyword = {
  keyword: string;
  url: string;
  volume: string;
  rank: number;
  // Positions gained over 7 days (negative = dropped)
  change: number;
  cpc: string;
};

interface SeoAnalyticsDashboardModalProps {
  copilotOpen: boolean;
  onCopilotClose: () => void;
  keyword: { keyword: SeoKeyword; index: number } | null;
  onKeywordClose: () => void;
}

const copilotActions = [
  {
    badge: "High Impact",
    badgeClass: "badge-success",
    meta: "Est. +8% traffic",
    text: "Add FAQ & HowTo schema markup to /platform to compete for Featured Snippets.",
  },
  {
    badge: "Action Needed",
    badgeClass: "badge-warning",
    meta: "CLS 0.21",
    text: "Resolve layout shift on /platform hero — currently failing Core Web Vitals.",
  },
  {
    badge: "Opportunity",
    badgeClass: "badge-info",
    meta: "Vol. 2,400",
    text: 'Publish a "yourbrand vs competitor-a" comparison page — low competition gap.',
  },
  {
    badge: "Risk",
    badgeClass: "badge-danger",
    meta: "18 links",
    text: "Disavow toxic backlinks flagged from low-quality directory sites.",
  },
];

// Other sites ranking for the keywords, with domain rating.
const serpCompetitors = [
  { domain: "competitor-a.com", rating: 76 },
  { domain: "g2.com", rating: 92 },
  { domain: "capterra.com", rating: 88 },
  { domain: "hubspot.com", rating: 93 },
  { domain: "techradar.com", rating: 91 },
  { domain: "zapier.com", rating: 91 },
  { domain: "gartner.com", rating: 90 },
  { domain: "competitor-b.com", rating: 64 },
];
const OUR_DOMAIN = { domain: "yourbrand.com", rating: 68 };

// Four consecutive SERP positions around ours; competitor names rotate per keyword.
const serpAround = (rank: number, index: number) => {
  const first = Math.max(1, rank - 2);
  let next = (index * 2) % serpCompetitors.length;
  return [0, 1, 2, 3].map((offset) => {
    const position = first + offset;
    if (position === rank) return { position, ...OUR_DOMAIN, ours: true };
    const competitor = serpCompetitors[next];
    next = (next + 1) % serpCompetitors.length;
    return { position, ...competitor, ours: false };
  });
};

// Position trend polyline over 30 days, from (rank + change) to rank; lower positions sit lower.
const TREND_STEPS = [0, 0.077, 0.31, 0.46, 0.69, 1];
const trendPoints = (keyword: SeoKeyword) =>
  TREND_STEPS.map((step, i) => {
    const y = keyword.change === 0 ? 21 : keyword.change > 0 ? 8 + step * 26 : 34 - step * 26;
    return `${i * 20},${Math.round(y)}`;
  }).join(" ");

const changeTone = (change: number) =>
  change > 0 ? "u-color-color-success-600" : change < 0 ? "u-color-color-danger-500" : "u-color-text-tertiary";

// Overlays for the SEO Analytics dashboard: the AI Copilot drawer, the keyword detail drawer
// (opened from Keyword Rankings rows) and scroll-to-top.
const SeoAnalyticsDashboardModal = ({
  copilotOpen,
  onCopilotClose,
  keyword: selectedKeyword,
  onKeywordClose,
}: SeoAnalyticsDashboardModalProps) => {
  // Keep showing the last keyword while the drawer slides out after closing.
  const [current, setCurrent] = useState(selectedKeyword);
  if (selectedKeyword && selectedKeyword !== current) setCurrent(selectedKeyword);

  return (
    <>
      {/* ============ AI Intelligence Slide-over Drawer ============ */}
      <Drawer
        open={copilotOpen}
        onClose={onCopilotClose}
        className="!max-w-sm p-5 overflow-y-auto scroll-thin"
        labelledBy="aiIntelDrawerTitle"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-9 rounded-lg badge-solid-accent">
              <i className="icon-sparkle text-[16px]" />
            </span>
            <div>
              <h2 id="aiIntelDrawerTitle" className="font-display font-bold text-[15px]">
                دستیار هوش مصنوعی
              </h2>
              <p className="text-[10.5px] u-color-text-tertiary">SEO intelligence for yourbrand.com</p>
            </div>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onCopilotClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="ai-callout rounded-xl p-3 mb-4">
          <p className="text-[12px] leading-snug font-medium">
            SEO score is up <strong>+6.3 pts</strong> this month, driven mostly by{" "}
            <strong>62 new Top-10 keywords</strong>. Two technical issues on /platform are holding back further gains.
          </p>
        </div>
        <h3 className="text-[12px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">
          Prioritized Actions
        </h3>
        <ul className="space-y-2.5 mb-5">
          {copilotActions.map((action) => (
            <li key={action.badge} className="rounded-xl p-3 u-background-surface-sunken">
              <div className="flex items-center justify-between mb-1">
                <span className={`badge-soft ${action.badgeClass} !text-[9.5px]`}>{action.badge}</span>
                <span className="text-[10.5px] u-color-text-tertiary">{action.meta}</span>
              </div>
              <p className="text-[12px] font-medium leading-snug">{action.text}</p>
            </li>
          ))}
        </ul>
        <h3 className="text-[12px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">Ask the Copilot</h3>
        <div className="flex items-center gap-2 rounded-xl p-2 bg-[var(--surface-sunken)] border border-[var(--border-default)]">
          <i className="icon-message-circle text-[13px] shrink-0 u-color-text-tertiary" />
          <input
            type="text"
            placeholder="e.g. Why did /platform drop this week?"
            aria-label="از دستیار بپرس"
            className="flex-1 bg-transparent border-0 text-[12px] focus:outline-none"
          />
          <button type="button" className="header-icon-btn shrink-0" aria-label="ارسال">
            <i className="icon-send text-[13px]" />
          </button>
        </div>
      </Drawer>

      {/* ============ Keyword Detail Drawer ============ */}
      <Drawer
        open={!!selectedKeyword}
        onClose={onKeywordClose}
        className="!max-w-sm p-5 overflow-y-auto scroll-thin"
        labelledBy="keywordDrawerTitle"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 id="keywordDrawerTitle" className="font-display font-bold text-[15px]">
            Keyword Detail
          </h2>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onKeywordClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        {current && (
          <>
            <p className="font-display font-bold text-[16px]">{current.keyword.keyword}</p>
            <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Ranking URL: {current.keyword.url}</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="rounded-lg p-3 text-center u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">Current Rank</p>
                <p
                  className={`font-display font-bold text-[20px] mt-0.5 ${
                    current.keyword.rank <= 10 ? "u-color-color-success-600" : "u-color-color-warning-600"
                  }`}
                >
                  #{current.keyword.rank}
                </p>
              </div>
              <div className="rounded-lg p-3 text-center u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">7-Day Change</p>
                <p className={`font-display font-bold text-[20px] mt-0.5 ${changeTone(current.keyword.change)}`}>
                  {current.keyword.change > 0
                    ? `+${current.keyword.change}`
                    : current.keyword.change < 0
                      ? `−${-current.keyword.change}`
                      : "0"}
                </p>
              </div>
              <div className="rounded-lg p-3 text-center u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">حجم</p>
                <p className="font-display font-bold text-[16px] mt-0.5">{current.keyword.volume}</p>
              </div>
              <div className="rounded-lg p-3 text-center u-background-surface-sunken">
                <p className="text-[10.5px] u-color-text-tertiary">CPC</p>
                <p className="font-display font-bold text-[16px] mt-0.5">{current.keyword.cpc}</p>
              </div>
            </div>
            <div className="relative h-20 rounded-lg overflow-hidden mt-4 u-background-surface-sunken">
              <svg
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                <polyline
                  points={trendPoints(current.keyword)}
                  fill="none"
                  stroke={
                    current.keyword.change > 0
                      ? "var(--color-success-500)"
                      : current.keyword.change < 0
                        ? "var(--color-danger-500)"
                        : "var(--color-neutral-400)"
                  }
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="text-[10.5px] mt-1.5 text-center u-color-text-tertiary">
              Position trend, last 30 days (lower = better)
            </p>
            <h3 className="text-[12px] font-bold uppercase tracking-wide mt-5 mb-2 u-color-text-tertiary">
              SERP Competitors at this position
            </h3>
            <ul className="space-y-2 text-[11.5px]">
              {serpAround(current.keyword.rank, current.index).map((result) => (
                <li
                  key={result.position}
                  className={`flex items-center justify-between${result.ours ? " font-semibold" : ""}`}
                >
                  <span>
                    #{result.position} {result.domain}
                  </span>
                  <span className={result.ours ? "u-color-color-success-600" : "u-color-text-tertiary"}>
                    DR {result.rating}
                  </span>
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

export default SeoAnalyticsDashboardModal;
