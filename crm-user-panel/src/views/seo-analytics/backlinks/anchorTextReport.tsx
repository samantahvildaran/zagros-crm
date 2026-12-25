import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import { all_routes } from "../../../routes/all_routes";
import {
  ANCHOR_CLOUD,
  ANCHOR_KPIS,
  ANCHOR_ROWS,
  ANCHOR_TYPE_DISTRIBUTION,
  FASTEST_GROWING_ANCHORS,
} from "./backlinksData";

const AnchorTextReport = () => {
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Anchor Text Report" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.referringDomains}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[21px]">
                Anchor Text Report
              </h1>
              <p className="text-[12.5px] mt-1 text-tertiary">
                Most common anchor text pointing to your site
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ANCHOR_KPIS.map((kpi) => (
            <div key={kpi.caption} className="surface-card is-interactive p-4">
              <div className="flex items-center justify-between mb-2">
                <span className={kpi.chip}>
                  <i className={`${kpi.icon} text-[16px]`} />
                </span>
                <span
                  className={`flex items-center gap-0.5 text-[11px] font-semibold ${kpi.trendClass}`}
                >
                  <i className={`${kpi.trendIcon} text-[12px] leading-none`} />
                  {kpi.trend}
                </span>
              </div>
              <p className="text-[20px] font-display font-bold leading-none">
                {kpi.value}
              </p>
              <p className="text-[11.5px] mt-1 text-tertiary">{kpi.caption}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Anchor Text Cloud
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              {ANCHOR_CLOUD.map((entry) => (
                <span key={entry.text} className={entry.className}>
                  {entry.text}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-solid border-[var(--border-subtle)]">
              <h3 className="font-display font-bold text-[13px] mb-3">
                Fastest-Growing Anchors (30d)
              </h3>
              <div className="divide-y divide-[var(--border-subtle)]">
                {FASTEST_GROWING_ANCHORS.map((entry) => (
                  <div
                    key={entry.text}
                    className="flex items-center justify-between py-2 text-[12.5px]"
                  >
                    <span className="font-medium">{entry.text}</span>
                    <span
                      className={`flex items-center gap-1 font-semibold ${
                        entry.up
                          ? "text-[var(--color-success-600)]"
                          : "text-[var(--color-danger-600)]"
                      }`}
                    >
                      <i
                        className={`${
                          entry.up ? "icon-trending-up" : "icon-trending-down"
                        } text-[12px] leading-none`}
                      />
                      {entry.delta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="surface-card p-5 xl:col-span-5">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[14px]">
                Anchor Type Distribution
              </h2>
              <span className="badge-soft badge-neutral">2,842 total</span>
            </div>
            <p className="text-[11.5px] text-tertiary mb-4">
              Share of backlinks by anchor classification
            </p>

            <div className="divide-y divide-[var(--border-subtle)]">
              {ANCHOR_TYPE_DISTRIBUTION.map((entry) => (
                <div
                  key={entry.label}
                  className="flex items-center justify-between py-3"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`size-2.5 rounded-full shrink-0 ${entry.dot}`}
                    />
                    <span className="text-[13px] font-medium">
                      {entry.label}
                    </span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-[11.5px] text-tertiary">
                      {entry.links}
                    </span>
                    <span className="font-display font-bold text-[13.5px] w-12 text-right">
                      {entry.share}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 flex items-center justify-between border-t border-solid border-[var(--border-subtle)]">
              <span className="text-[11.5px] text-tertiary">
                Anchor Diversity Score
              </span>
              <span className="badge-soft badge-success">
                7.8 / 10 &middot; Good
              </span>
            </div>
          </div>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">
              Anchor Text Breakdown
            </h2>
          </div>
          <div className="overflow-x-auto scroll-thin p-4">
            <table className="data-table w-full min-w-[600px]">
              <thead>
                <tr>
                  <th scope="col">Anchor Text</th>
                  <th scope="col">نوع</th>
                  <th scope="col">بک‌لینک‌ها</th>
                  <th scope="col">% of Total</th>
                </tr>
              </thead>
              <tbody>
                {ANCHOR_ROWS.map((row) => (
                  <tr key={row.anchor}>
                    <td className="font-semibold">{row.anchor}</td>
                    <td>
                      <span className={`badge-soft ${row.typeBadge}`}>
                        {row.type}
                      </span>
                    </td>
                    <td className="text-tertiary">{row.backlinks}</td>
                    <td className="text-tertiary">{row.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Anchor Text Report"
      />
    </>
  );
};

export default AnchorTextReport;
