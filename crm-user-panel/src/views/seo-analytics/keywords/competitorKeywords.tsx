import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const COMPETITOR_OPTIONS = ["vs. wrapbootstrap.com", "vs. themeforest.net"].map(
  (value) => ({ value, label: value }),
);

const STATS = [
  {
    icon: "icon-swords",
    chip: "u-background-color-primary-50_color-color-primary-600",
    value: "146",
    label: "Shared keywords",
  },
  {
    icon: "icon-crown",
    chip: "u-background-color-danger-50_color-color-danger-600",
    value: "62",
    label: "Competitor leads",
  },
  {
    icon: "icon-target",
    chip: "u-background-color-success-50_color-color-success-600",
    value: "38",
    label: "Gap opportunities",
  },
];

type CompetitorRow = {
  keyword: string;
  // Either a badge ("Not ranked") or a rank ("#18").
  yourRank: { badge: string } | { rank: string; className?: string };
  theirRank: string;
  volume: string;
  gap: string;
  gapBadge: string;
  tracking: boolean;
};

const ROWS: CompetitorRow[] = [
  {
    keyword: "bootstrap admin panel free",
    yourRank: { badge: "Not ranked" },
    theirRank: "#2",
    volume: "6,200/mo",
    gap: "High",
    gapBadge: "badge-danger",
    tracking: false,
  },
  {
    keyword: "saas dashboard ui kit",
    yourRank: { rank: "#18" },
    theirRank: "#4",
    volume: "4,100/mo",
    gap: "Medium",
    gapBadge: "badge-warning",
    tracking: false,
  },
  {
    keyword: "admin dashboard template",
    yourRank: { rank: "#3", className: "u-color-color-success-600" },
    theirRank: "#1",
    volume: "8,400/mo",
    gap: "Low",
    gapBadge: "badge-neutral",
    tracking: true,
  },
];

const CompetitorKeywords = () => (
  <>
    <Breadcrumb title="رتبه کلمات کلیدی" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.keywordDetails}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Competitor Keywords
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Keywords your competitors rank for that you don&apos;t
            </p>
          </div>
        </div>
        <Select
          aria-label="رقیب"
          options={COMPETITOR_OPTIONS}
          defaultValue="vs. wrapbootstrap.com"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="surface-card p-4 text-center">
            <span
              className={`grid place-items-center size-11 rounded-xl mx-auto ${stat.chip}`}
            >
              <i className={`${stat.icon} text-[18px]`} />
            </span>
            <p className="text-[20px] font-bold mt-3">{stat.value}</p>
            <p className="text-[11.5px] u-color-text-tertiary">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="surface-card !p-0 overflow-hidden">
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[900px]">
            <thead>
              <tr>
                <th scope="col">کلمه کلیدی</th>
                <th scope="col">Your Rank</th>
                <th scope="col">wrapbootstrap.com</th>
                <th scope="col">Search Volume</th>
                <th scope="col">Gap</th>
                <th className="w-10" scope="col" />
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.keyword}>
                  <td className="font-semibold">{row.keyword}</td>
                  <td>
                    {"badge" in row.yourRank ? (
                      <span className="badge-soft badge-danger">
                        {row.yourRank.badge}
                      </span>
                    ) : (
                      <span className={`font-bold ${row.yourRank.className ?? ""}`}>
                        {row.yourRank.rank}
                      </span>
                    )}
                  </td>
                  <td>
                    <span className="font-bold">{row.theirRank}</span>
                  </td>
                  <td className="u-color-text-tertiary">{row.volume}</td>
                  <td>
                    <span className={`badge-soft ${row.gapBadge}`}>{row.gap}</span>
                  </td>
                  <td>
                    {row.tracking ? (
                      <span className="text-[11px] u-color-text-tertiary">
                        Tracking
                      </span>
                    ) : (
                      <button type="button" className="btn btn-ghost !text-[12px] !py-1">
                        <i className="icon-plus text-[12px]" />
                        پیگیری
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </>
);

export default CompetitorKeywords;
