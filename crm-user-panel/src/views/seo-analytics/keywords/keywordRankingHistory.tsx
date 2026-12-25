import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const RANGES = ["30D", "90D", "1Y"];
const GRID_LINES = [20, 70, 120, 170];
const TREND_POINTS =
  "0,150 90,140 180,155 270,120 360,100 450,110 540,70 630,55 720,35 810,25 900,15";
const AXIS_LABELS = ["Jun 21", "Jun 28", "Jul 5", "Jul 12", "Jul 21"];

type HistoryRow = {
  date: string;
  rank: string;
  change: string;
  changeClass: string;
  changeIcon: string;
  url: string;
};

const HISTORY: HistoryRow[] = [
  {
    date: "Jul 21, 2026",
    rank: "3",
    change: "+1",
    changeClass: "u-color-color-success-600",
    changeIcon: "icon-trending-up",
    url: "/templates/admin-dashboard",
  },
  {
    date: "Jul 14, 2026",
    rank: "4",
    change: "+3",
    changeClass: "u-color-color-success-600",
    changeIcon: "icon-trending-up",
    url: "/templates/admin-dashboard",
  },
  {
    date: "Jul 7, 2026",
    rank: "7",
    change: "0",
    changeClass: "u-color-text-tertiary",
    changeIcon: "icon-minus",
    url: "/templates/admin-dashboard",
  },
  {
    date: "Jun 30, 2026",
    rank: "7",
    change: "-2",
    changeClass: "u-color-color-danger-600",
    changeIcon: "icon-trending-down",
    url: "/templates/admin-dashboard",
  },
];

const KeywordRankingHistory = () => {
  const [range, setRange] = useState("30D");

  return (
    <>
      <Breadcrumb title="تاریخچهٔ رتبه‌بندی" />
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
              <h1 className="font-display font-bold text-[19px]">تاریخچهٔ رتبه‌بندی</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                admin dashboard template &middot; dreamsadmin.com
              </p>
            </div>
          </div>
          <div className="flex items-center rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
            {RANGES.map((option) => (
              <button
                key={option}
                type="button"
                className={`px-3 py-1.5 text-[12px] font-semibold ${
                  range === option
                    ? "u-background-color-primary-600_color-fff"
                    : "u-color-text-tertiary"
                }`}
                onClick={() => setRange(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="surface-card p-5">
          <svg width="100%" height="220" viewBox="0 0 900 220" preserveAspectRatio="none">
            {GRID_LINES.map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="900"
                y2={y}
                className="[stroke:var(--border-subtle)] [stroke-width:1]"
              />
            ))}
            <polyline
              points={TREND_POINTS}
              className="[stroke:var(--color-primary-500)] [stroke-width:2.5] [fill:none]"
            />
          </svg>
          <div className="flex items-center justify-between text-[11px] mt-1 u-color-text-tertiary">
            {AXIS_LABELS.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[600px]">
              <thead>
                <tr>
                  <th scope="col">تاریخ</th>
                  <th scope="col">رتبه</th>
                  <th scope="col">تغییر</th>
                  <th scope="col">نشانی</th>
                </tr>
              </thead>
              <tbody>
                {HISTORY.map((row) => (
                  <tr key={row.date}>
                    <td className="font-semibold">{row.date}</td>
                    <td>
                      <span className="font-bold">{row.rank}</span>
                    </td>
                    <td>
                      <span
                        className={`inline-flex items-center gap-1 text-[12px] font-semibold ${row.changeClass}`}
                      >
                        <i className={`${row.changeIcon} text-[12px]`} />
                        {row.change}
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{row.url}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
};

export default KeywordRankingHistory;
