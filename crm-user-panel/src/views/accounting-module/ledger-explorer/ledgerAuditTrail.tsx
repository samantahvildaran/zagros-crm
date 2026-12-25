import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { AUDIT_TRAIL_ENTRIES } from "./ledgerExplorerData";

const LedgerAuditTrail = () => {
  return (
    <>
      <Breadcrumb title="ردپای ممیزی" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.ledgerEntries}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">ردپای ممیزی</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                JE-08421 · Field-level change history
              </p>
            </div>
          </div>
        </div>
        {AUDIT_TRAIL_ENTRIES.map((entry) => (
          <div key={entry.id} className="surface-card p-5">
            <div className="flex items-center gap-2.5 mb-4">
              <ImageWithBasePath
                src={entry.avatarSrc}
                className="size-7 rounded-full"
                alt={entry.avatarAlt}
              />
              <p className="text-[12.5px]">
                <span className="font-semibold">{entry.actor}</span> {entry.action} ·{" "}
                <span className="u-color-text-tertiary">{entry.timestamp}</span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg p-3.5 u-background-color-danger-50_border-1px-solid-color-danger-200">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-color-danger-600">
                  قبل
                </p>
                {entry.change.type === "amount" ? (
                  <p className="text-[13px] font-mono line-through u-color-color-danger-700">
                    {entry.change.before}
                  </p>
                ) : (
                  <span className={entry.change.beforeBadgeClass}>{entry.change.before}</span>
                )}
              </div>
              <div className="rounded-lg p-3.5 u-background-color-success-50_border-1px-solid-color-success-2">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-color-success-600">
                  بعد
                </p>
                {entry.change.type === "amount" ? (
                  <p className="text-[13px] font-mono font-semibold u-color-color-success-700">
                    {entry.change.after}
                  </p>
                ) : (
                  <span className={entry.change.afterBadgeClass}>{entry.change.after}</span>
                )}
              </div>
            </div>
            {entry.showRestore && (
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] !py-1.5 mt-3.5"
              >
                <i className="icon-rotate-cw text-[11px]" />
                Restore Previous Value
              </button>
            )}
          </div>
        ))}
      </main>
    </>
  );
};

export default LedgerAuditTrail;
