import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import { all_routes } from "../../../routes/all_routes";
import { RankAlertModal, RemoveKeywordModal } from "./keywordDetailsModal";

const MENU_ITEM =
  "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start";

const STATS = [
  { chip: "is-primary", icon: "icon-trophy", label: "Current Rank", value: "#3", valueClass: "u-color-color-primary-600" },
  { chip: "is-info", icon: "icon-bar-chart-2", label: "Search Volume", value: "8,400", valueClass: "" },
  { chip: "is-warning", icon: "icon-gauge", label: "Difficulty", value: "62 / 100", valueClass: "" },
  { chip: "is-success", icon: "icon-users", label: "Est. Traffic", value: "1,240", valueClass: "" },
];

const TREND_LINE =
  "0,90 56,84 112,96 168,70 224,58 280,64 336,40 392,32 448,20 504,14 560,10";
const TREND_FILL = `${TREND_LINE} 560,140 0,140`;

const TREND_STATS = [
  { label: "Best Rank", value: "#2", className: "u-color-color-success-600" },
  { label: "30-Day Avg", value: "#4.6", className: "" },
  { label: "Volatility", value: "Low", className: "" },
];

const URL_STATS = [
  { label: "Page Authority", value: "54" },
  { label: "Backlinks", value: "312" },
  { label: "Referring Domains", value: "86" },
  { label: "Last Crawled", value: "Jul 20, 2026" },
];

type SerpRow = {
  rank: string;
  domain: string;
  da: string;
  traffic: string;
  trend: { badge: string; icon?: string; text: string };
  you?: boolean;
};

const SERP: SerpRow[] = [
  { rank: "#1", domain: "wrapbootstrap.com", da: "68", traffic: "3,120", trend: { badge: "badge-neutral", text: "Stable" } },
  { rank: "#2", domain: "themeforest.net", da: "91", traffic: "4,850", trend: { badge: "badge-danger", icon: "icon-arrow-down", text: "-1" } },
  { rank: "#3", domain: "dreamsadmin.com (you)", da: "54", traffic: "1,240", trend: { badge: "badge-success", icon: "icon-arrow-up", text: "+4" }, you: true },
  { rank: "#4", domain: "adminlte.io", da: "62", traffic: "980", trend: { badge: "badge-neutral", text: "Stable" } },
  { rank: "#5", domain: "coreui.io", da: "58", traffic: "760", trend: { badge: "badge-danger", icon: "icon-arrow-down", text: "-2" } },
];

const RELATED = [
  { keyword: "tailwind admin template", rank: "#5", volume: "3,600", difficulty: "58" },
  { keyword: "bootstrap admin dashboard", rank: "#8", volume: "12,100", difficulty: "71" },
  { keyword: "react admin panel template", rank: "#12", volume: "6,200", difficulty: "64" },
  { keyword: "crm dashboard ui kit", rank: "#6", volume: "2,900", difficulty: "49" },
];

const ACTIVITY = [
  {
    chip: "is-success",
    icon: "icon-arrow-up",
    body: (
      <>
        Rank improved from <span className="font-semibold">#5 to #3</span>
      </>
    ),
    meta: "Jul 21, 2026 · Google Desktop",
  },
  {
    chip: "is-info",
    icon: "icon-link",
    body: <>12 new backlinks detected to ranking URL</>,
    meta: "Jul 14, 2026 · Backlink Monitor",
  },
  {
    chip: "is-neutral",
    icon: "icon-search-check",
    body: (
      <>
        Keyword added to tracking &middot;{" "}
        <span className="font-semibold">Template, UI Kit</span>
      </>
    ),
    meta: "Mar 2, 2026 · SEO Team",
  },
];

const KEYWORD_INFO = [
  ["Intent", "Commercial"],
  ["CPC", "$3.20"],
  ["Word Count", "3 words"],
  ["Tags", "Template, UI Kit"],
  ["Added", "Mar 2, 2026"],
];

const SERP_FEATURES = [
  { badge: "badge-info", label: "Sitelinks" },
  { badge: "badge-info", label: "Reviews" },
  { badge: "badge-neutral", label: "People Also Ask" },
  { badge: "badge-neutral", label: "Image Pack" },
  { badge: "badge-warning", label: "Featured Snippet (competitor)" },
];

const INTENT_SPLIT = [
  { label: "Desktop", value: "64%", bar: "w-[64%] bg-[var(--color-primary-500)]" },
  { label: "Mobile", value: "36%", bar: "w-[36%] bg-[var(--color-info-500)]" },
];

const KeywordDetails = () => {
  const [overlay, setOverlay] = useState<"alert" | "remove" | null>(null);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  return (
    <>
      <Breadcrumb title="رتبه کلمات کلیدی" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link
                to={all_routes.keywordsList}
                className="header-icon-btn"
                aria-label="بازگشت"
              >
                <i className="icon-arrow-left text-[16px]" />
              </Link>
              <span className="icon-chip is-primary size-11 shrink-0">
                <i className="icon-search-check text-[18px]" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-display font-bold text-[18px]">
                    admin dashboard template
                  </h1>
                  <span className="badge-soft badge-success">
                    <i className="icon-arrow-up text-[9px]" />
                    Top 3
                  </span>
                </div>
                <p className="text-[12px] mt-1 u-color-text-tertiary">
                  dreamsadmin.com &middot; Google &middot; United States &middot;
                  Desktop + Mobile
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={all_routes.keywordRankingHistory}
                className="btn btn-outline !text-[12.5px]"
              >
                <i className="icon-history text-[13px]" />
                Ranking History
              </Link>
              <div className="hs-dropdown [--placement:bottom-end] relative">
                <button
                  type="button"
                  className="hs-dropdown-toggle btn btn-primary !text-[12.5px]"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  عملیات
                  <i className="icon-chevron-down text-[9px] opacity-70" />
                </button>
                <div
                  className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <Link to={all_routes.competitorKeywords} className={MENU_ITEM}>
                    <i className="icon-swords text-[14px] u-color-color-primary-600" />
                    View Competitors
                  </Link>
                  <button
                    type="button"
                    className={MENU_ITEM}
                    onClick={() => setOverlay("alert")}
                  >
                    <i className="icon-bell text-[14px] u-color-color-primary-600" />
                    Set Rank Alert
                  </button>
                  <Link to={all_routes.keywordEdit} className={MENU_ITEM}>
                    <i className="icon-edit text-[14px] u-color-color-primary-600" />
                    Edit Keyword
                  </Link>
                  <div className="my-1 h-px u-background-border-subtle" />
                  <button
                    type="button"
                    className={`${MENU_ITEM} u-color-color-danger-600`}
                    onClick={() => setOverlay("remove")}
                  >
                    <i className="icon-x text-[14px]" />
                    Remove Keyword
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 p-3.5 rounded-xl u-background-surface-sunken"
              >
                <span className={`icon-chip ${stat.chip} size-10 shrink-0`}>
                  <i className={`${stat.icon} text-[17px]`} />
                </span>
                <div>
                  <p className="text-[10.5px] u-color-text-tertiary">{stat.label}</p>
                  <p
                    className={`text-[16px] font-display font-bold ${stat.valueClass}`}
                  >
                    {stat.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Rank Trend */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Rank Trend &mdash; Last 30 Days
                </h2>
                <span className="badge-soft badge-success">
                  <i className="icon-arrow-up text-[9px]" />
                  Up 4 positions
                </span>
              </div>
              <svg
                width="100%"
                height="140"
                viewBox="0 0 560 140"
                preserveAspectRatio="none"
              >
                <polyline
                  points={TREND_LINE}
                  className="[stroke:var(--color-primary-500)] [stroke-width:2.5] [fill:none]"
                />
                <polyline
                  points={TREND_FILL}
                  className="[fill:var(--color-primary-100)] opacity-[0.4] [stroke:none]"
                />
              </svg>
              <div className="flex items-center justify-between text-[11px] mt-2 u-color-text-tertiary">
                <span>Jun 21</span>
                <span>Jul 21</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 u-border-top-1px-solid-border-subtle">
                {TREND_STATS.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-[11px] u-color-text-tertiary">{stat.label}</p>
                    <p
                      className={`text-[15px] font-display font-bold mt-0.5 ${stat.className}`}
                    >
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ranking URL */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Ranking URL</h2>
              <div className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken">
                <i className="icon-globe text-[14px] u-color-text-tertiary" />
                <span className="text-[12.5px] flex-1 truncate">
                  dreamsadmin.com/templates/admin-dashboard
                </span>
                <span className="badge-soft badge-success">Indexed</span>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label="باز کردن در زبانهٔ جدید"
                >
                  <i className="icon-external-link text-[12px]" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                {URL_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[11px] u-color-text-tertiary">{stat.label}</p>
                    <p className="text-[13px] font-semibold mt-0.5">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Competitors */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Top Competitors (SERP)
                </h2>
                <Link
                  to={all_routes.competitorKeywords}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  مشاهده همه
                </Link>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[520px]">
                  <thead>
                    <tr>
                      <th scope="col">رتبه</th>
                      <th scope="col">دامنه</th>
                      <th scope="col">DA</th>
                      <th scope="col">Est. Traffic</th>
                      <th scope="col">روند</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SERP.map((row) => (
                      <tr
                        key={row.domain}
                        className={
                          row.you
                            ? "u-background-color-primary-50_border-1px-solid-color-primary-2"
                            : undefined
                        }
                      >
                        <td
                          className={
                            row.you
                              ? "font-bold u-color-color-primary-600"
                              : "font-semibold"
                          }
                        >
                          {row.rank}
                        </td>
                        <td className={row.you ? "font-semibold" : undefined}>
                          {row.domain}
                        </td>
                        <td>{row.da}</td>
                        <td>{row.traffic}</td>
                        <td>
                          <span className={`badge-soft ${row.trend.badge}`}>
                            {row.trend.icon && (
                              <i className={`${row.trend.icon} text-[9px]`} />
                            )}
                            {row.trend.text}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Related Keywords */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Related Keywords
                </h2>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[520px]">
                  <thead>
                    <tr>
                      <th scope="col">کلمه کلیدی</th>
                      <th scope="col">رتبه</th>
                      <th scope="col">حجم</th>
                      <th scope="col">سختی</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RELATED.map((row) => (
                      <tr key={row.keyword}>
                        <td className="font-semibold">{row.keyword}</td>
                        <td>{row.rank}</td>
                        <td>{row.volume}</td>
                        <td>{row.difficulty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Ranking Activity */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Ranking Activity
              </h2>
              <div className="space-y-0">
                {ACTIVITY.map((entry, index) => {
                  const last = index === ACTIVITY.length - 1;
                  return (
                    <div key={entry.meta} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <span className={`icon-chip ${entry.chip} size-8 shrink-0`}>
                          <i className={`${entry.icon} text-[13px]`} />
                        </span>
                        {!last && (
                          <span className="w-px flex-1 my-1 u-background-border-subtle" />
                        )}
                      </div>
                      <div className={last ? undefined : "pb-4"}>
                        <p className="text-[12.5px] font-medium">{entry.body}</p>
                        <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                          {entry.meta}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Internal notes */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Internal Notes
              </h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="SEO Team member profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">SEO Team</span>{" "}
                      <span className="u-color-text-tertiary">2 hours ago</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Added 2 new internal links from the blog to boost page
                      authority ahead of Q3 refresh.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="افزودن یادداشت داخلی…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>

          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Keyword Info</h2>
              <div className="space-y-2.5">
                {KEYWORD_INFO.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between text-[12.5px]"
                  >
                    <span className="u-color-text-tertiary">{label}</span>
                    <span className="font-semibold">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Difficulty Score
              </h2>
              <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                <span className="icon-chip is-warning size-9 shrink-0">
                  <i className="icon-gauge text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">62 / 100 &middot; Hard</p>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken mt-1.5">
                    <div className="h-full rounded-full w-[62%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">SERP Features</h2>
              <div className="flex flex-wrap gap-1.5">
                {SERP_FEATURES.map((feature) => (
                  <span key={feature.label} className={`badge-soft ${feature.badge}`}>
                    {feature.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Search Intent Split
              </h2>
              <div className="space-y-2.5">
                {INTENT_SPLIT.map((entry) => (
                  <div key={entry.label}>
                    <div className="flex items-center justify-between text-[12px] mb-1">
                      <span className="u-color-text-tertiary">{entry.label}</span>
                      <span className="font-semibold">{entry.value}</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                      <div className={`h-full rounded-full ${entry.bar}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <RankAlertModal
        open={overlay === "alert"}
        onClose={() => setOverlay(null)}
        onConfirm={() => {
          setOverlay(null);
          setNotice({
            title: "Alert saved",
            message:
              "You will be notified when the rank for this keyword changes.",
          });
        }}
      />
      <RemoveKeywordModal
        open={overlay === "remove"}
        onClose={() => setOverlay(null)}
        onConfirm={() => {
          setOverlay(null);
          setNotice({
            title: "Keyword removed",
            message: "“admin dashboard template” is no longer being tracked.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default KeywordDetails;
