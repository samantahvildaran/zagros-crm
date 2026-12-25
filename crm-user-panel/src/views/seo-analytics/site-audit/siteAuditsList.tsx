import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  matchesGroup,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { SiteAuditsFilterDrawer } from "./siteAuditsModal";
import {
  AUDIT_DOMAINS,
  SITE_AUDIT_FILTERS,
  HEALTH_CARDS,
  SITE_AUDITS,
  healthBandOf,
  type SiteAudit,
} from "./siteAuditsData";

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const MENU_LINK =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const DOMAIN_OPTIONS = ["All Domains", ...AUDIT_DOMAINS].map((value) => ({
  value,
  label: value,
}));

const matchesDrawer = (audit: SiteAudit, filters: FilterValues | null) =>
  !filters ||
  (matchesGroup(filters.checks.Domain, audit.domain) &&
    matchesGroup(filters.checks["Health Score"], healthBandOf(audit)));

const SiteAuditsList = () => {
  const [audits, setAudits] = useState(SITE_AUDITS);
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("All Domains");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const filters = useFilterDrawer(SITE_AUDIT_FILTERS);

  const query = search.trim().toLowerCase();
  const matchesToolbar = (audit: SiteAudit) =>
    (!query ||
      audit.name.toLowerCase().includes(query) ||
      audit.domain.toLowerCase().includes(query)) &&
    (domain === "All Domains" || audit.domain === domain);
  const visibleAudits = audits.filter(
    (audit) => matchesToolbar(audit) && matchesDrawer(audit, filters.applied),
  );
  const draftCount = audits.filter(
    (audit) => matchesToolbar(audit) && matchesDrawer(audit, filters.values),
  ).length;

  usePrelineDropdowns(visibleAudits.map((audit) => audit.name).join());

  return (
    <>
      <Breadcrumb title="ممیزی سایت" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">ممیزی سایت</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              Technical SEO health across 3 crawled domains
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-download text-[13px]" />
              خروجی
            </button>
            <Link
              to={all_routes.runAudit}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-play text-[13px]" />
              Run New Audit
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {HEALTH_CARDS.map((card) => (
            <div
              key={card.domain}
              className="surface-card p-5 flex items-center gap-4"
            >
              <div
                className={`relative size-16 shrink-0 rounded-full grid place-items-center ${card.ring}`}
              >
                <span className="grid place-items-center size-12 rounded-full font-bold text-[14px] u-background-surface-base">
                  {card.score}
                </span>
              </div>
              <div>
                <p className="text-[12.5px] font-semibold">{card.domain}</p>
                <p className="text-[11px] text-tertiary">
                  Health Score &middot; {card.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
              <input
                type="text"
                placeholder="جستجو در ممیزی‌ها…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="دامنه"
              options={DOMAIN_OPTIONS}
              value={domain}
              onChange={(value) => setDomain(value ?? "All Domains")}
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDrawerOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
                  {filters.appliedCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[900px]">
              <thead>
                <tr>
                  <th scope="col">Audit</th>
                  <th scope="col">دامنه</th>
                  <th scope="col">Pages Crawled</th>
                  <th scope="col">Errors</th>
                  <th scope="col">Warnings</th>
                  <th scope="col">امتیاز</th>
                  <th scope="col">تاریخ اجرا</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visibleAudits.map((audit) => (
                  <tr key={audit.name}>
                    <td>
                      <Link
                        to={all_routes.auditDetails}
                        className="font-semibold hover:underline"
                      >
                        {audit.name}
                      </Link>
                    </td>
                    <td className="text-tertiary">{audit.domain}</td>
                    <td className="text-tertiary">{audit.pages}</td>
                    <td>
                      <span className="badge-soft badge-danger">
                        {audit.errors}
                      </span>
                    </td>
                    <td>
                      <span className="badge-soft badge-warning">
                        {audit.warnings}
                      </span>
                    </td>
                    <td>
                      <span className={`font-bold ${audit.scoreClass}`}>
                        {audit.score}
                      </span>
                    </td>
                    <td className="text-tertiary">{audit.runDate}</td>
                    <td>
                      <div className="hs-dropdown [--placement:bottom-end] relative">
                        <button
                          type="button"
                          className="hs-dropdown-toggle header-icon-btn !size-8"
                          aria-haspopup="menu"
                          aria-expanded="false"
                          aria-label="گزینه‌های بیشتر"
                        >
                          <i className="icon-more-vertical text-[14px]" />
                        </button>
                        <div
                          className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                          role="menu"
                          aria-orientation="vertical"
                        >
                          <Link
                            to={all_routes.auditDetails}
                            className={MENU_LINK}
                          >
                            <i className="icon-eye text-[13px]" />
                            View Audit
                          </Link>
                          <button
                            type="button"
                            className={MENU_ITEM}
                            onClick={() => setExportOpen(true)}
                          >
                            <i className="icon-file-down text-[13px]" />
                            خروجی
                          </button>
                          <div className="my-1 u-border-top-1px-solid-border-subtle" />
                          <button
                            type="button"
                            className={`${MENU_ITEM} u-color-color-danger-600`}
                            onClick={() =>
                              setDeleteRequest({
                                title: "Delete site audit?",
                                message:
                                  "This action cannot be undone. The audit report will be permanently removed.",
                                onConfirm: () =>
                                  setAudits((current) =>
                                    current.filter(
                                      (entry) => entry.name !== audit.name,
                                    ),
                                  ),
                              })
                            }
                          >
                            <i className="icon-trash-2 text-[13px]" />
                            حذف
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <SiteAuditsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Site Audits"
      />
      <ConfirmDeleteModal
        request={deleteRequest}
        onClose={() => setDeleteRequest(null)}
      />
    </>
  );
};

export default SiteAuditsList;
