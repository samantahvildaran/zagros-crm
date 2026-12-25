import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { AddTagModal, DisavowLinkModal } from "./backlinkDetailsModal";

const MENU_ITEM =
  "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start";

const LINK_DETAILS = [
  { label: "Anchor Text", value: "“best admin templates”", valueClass: "" },
  { label: "Link Type", value: "Dofollow", valueClass: "" },
  { label: "Domain Rating", value: "91", valueClass: "" },
  { label: "First Seen", value: "Feb 12, 2026", valueClass: "" },
  { label: "Last Checked", value: "Jul 20, 2026", valueClass: "" },
  { label: "Status", value: "Live", valueClass: "u-color-color-success-600" },
  { label: "Link Placement", value: "In-content, editorial", valueClass: "" },
  { label: "Redirect Chain", value: "None", valueClass: "" },
  { label: "Target URL", value: "/templates/admin-dashboard", valueClass: "truncate" },
];

const ANCHOR_SPREAD = [
  { label: "“best admin templates”", share: "46%", width: "w-[46%]", bar: "bg-[var(--color-primary-500)]" },
  { label: "“Radasoft”", share: "28%", width: "w-[28%]", bar: "bg-[var(--color-info-500)]" },
  { label: "“click here”", share: "15%", width: "w-[15%]", bar: "bg-[var(--color-warning-500)]" },
  { label: "Other / branded", share: "11%", width: "w-[11%]", bar: "bg-[var(--color-neutral-400)]" },
];

const DOMAIN_STATS = [
  { label: "Domain Rating", value: "91" },
  { label: "Total Backlinks", value: "4.2M" },
  { label: "Referring Domains", value: "98,200" },
  { label: "Organic Traffic", value: "18.4M / mo" },
  { label: "Links to Us", value: "3" },
];

const RELATED_BACKLINKS = [
  { domain: "theverge.com", chip: "is-primary", meta: "DR 89 · Dofollow" },
  { domain: "producthunt.com", chip: "is-neutral", meta: "DR 84 · Dofollow" },
  { domain: "smashingmagazine.com", chip: "is-neutral", meta: "DR 87 · Nofollow" },
];

const BacklinkDetails = () => {
  const [tagOpen, setTagOpen] = useState(false);
  const [disavowOpen, setDisavowOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  usePrelineDropdowns("backlink-details");

  return (
    <>
      <Breadcrumb title="Backlink Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="flex flex-col lg:flex-row">
            <div className="flex-1 p-5 lg:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <Link
                    to={all_routes.backlinksList}
                    className="header-icon-btn"
                    aria-label="بازگشت"
                  >
                    <i className="icon-arrow-left text-[16px]" />
                  </Link>
                  <span className="icon-chip is-neutral size-12 shrink-0">
                    <i className="icon-link-2 text-[20px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Backlinks &middot; Source Domain
                    </p>
                    <div className="flex items-center gap-2 flex-wrap mt-0.5">
                      <h1 className="font-display font-bold text-[20px]">
                        techcrunch.com
                      </h1>
                      <span className="badge-soft badge-success">
                        <i className="icon-check text-[9px]" />
                        Dofollow
                      </span>
                      <span className="badge-soft badge-info">
                        <i className="icon-activity text-[9px]" />
                        زنده
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" className="btn btn-outline !text-[12.5px]">
                    <i className="icon-external-link text-[13px]" />
                    Visit Page
                  </button>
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
                      className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <Link to={all_routes.backlinkEdit} className={MENU_ITEM}>
                        <i className="icon-edit text-[14px] u-color-color-primary-600" />
                        Edit Details
                      </Link>
                      <button
                        type="button"
                        className={MENU_ITEM}
                        onClick={() =>
                          setNotice({
                            title: "Re-check queued",
                            message:
                              "We'll verify this link's status within the next few minutes.",
                          })
                        }
                      >
                        <i className="icon-refresh-cw text-[14px] u-color-color-primary-600" />
                        Re-check Link
                      </button>
                      <button
                        type="button"
                        className={MENU_ITEM}
                        onClick={() => setTagOpen(true)}
                      >
                        <i className="icon-tag text-[14px] u-color-color-primary-600" />
                        Add Tag
                      </button>
                      <div className="my-1 h-px u-background-border-subtle" />
                      <button
                        type="button"
                        className={`${MENU_ITEM} u-color-color-danger-600`}
                        onClick={() => setDisavowOpen(true)}
                      >
                        <i className="icon-shield-off text-[14px]" />
                        Disavow Link
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-[12.5px] mt-4 u-color-text-secondary">
                Linking to{" "}
                <span className="font-semibold">/templates/admin-dashboard</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-2 text-[11.5px] u-color-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <i className="icon-eye text-[11px]" />
                  First seen Feb 12, 2026
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="icon-refresh-cw text-[11px]" />
                  Last checked Jul 20, 2026
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="icon-globe text-[11px]" />
                  98,200 referring domains
                </span>
              </div>
            </div>
            <div className="lg:w-[220px] shrink-0 flex flex-col items-center justify-center text-center gap-1 p-5 lg:p-6 u-background-color-primary-600">
              <span className="grid place-items-center size-11 rounded-full mb-1 border-2 border-solid border-[rgba(255,255,255,.5)]">
                <i className="icon-award text-[18px] u-color-fff" />
              </span>
              <p className="text-[11px] u-color-rgb-255-255-255-0-72">
                اعتبار دامنه
              </p>
              <p className="text-[38px] font-display font-black leading-none u-color-fff">
                91
              </p>
              <p className="text-[11px] u-color-rgb-255-255-255-0-72 mt-1">
                Page Authority 78 &middot; Toxicity 2/100
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Link Details
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {LINK_DETAILS.map((item) => (
                  <div key={item.label}>
                    <p className="text-[11px] u-color-text-tertiary">
                      {item.label}
                    </p>
                    <p
                      className={`text-[13px] font-semibold mt-0.5 ${item.valueClass}`}
                    >
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Source Context
              </h2>
              <p className="text-[12.5px] leading-relaxed u-color-text-secondary">
                &ldquo;...when comparing enterprise UI kits,{" "}
                <span className="font-semibold u-color-color-primary-600">
                  Radasoft ranks among the best admin templates
                </span>{" "}
                for teams building internal tools quickly without sacrificing
                design quality. The component library alone saves weeks of
                front-end work...&rdquo;
              </p>
              <a
                href="https://techcrunch.com/2026/02/12/best-admin-dashboard-templates"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold mt-3 u-color-color-primary-600"
              >
                <i className="icon-external-link text-[11px]" />
                View live page &mdash;
                techcrunch.com/2026/02/12/best-admin-dashboard-templates
              </a>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Anchor Text Distribution (from this domain)
              </h2>
              <div className="space-y-3">
                {ANCHOR_SPREAD.map((entry) => (
                  <div key={entry.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[12.5px]">{entry.label}</span>
                      <span className="text-[12px] font-semibold">
                        {entry.share}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div
                        className={`h-full rounded-full ${entry.width} ${entry.bar}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Link History
              </h2>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className="icon-eye text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Last verified as{" "}
                      <span className="font-semibold">live and dofollow</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 20, 2026 &middot; Automated checker
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-shield-check text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Toxicity scan completed &mdash;{" "}
                      <span className="font-semibold">Healthy (2/100)</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Mar 2, 2026 &middot; Automated checker
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-link-2 text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      Backlink first discovered from techcrunch.com
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Feb 12, 2026 &middot; Weekly backlink crawl
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                Source Domain
              </h2>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="icon-chip is-neutral size-9 shrink-0">
                  <i className="icon-globe text-[15px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    techcrunch.com
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">
                    Technology &amp; Media
                  </span>
                </span>
              </div>
              <div className="space-y-2.5 pt-3 u-border-top-1px-solid-border-subtle">
                {DOMAIN_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between text-[12.5px]"
                  >
                    <span className="u-color-text-tertiary">{stat.label}</span>
                    <span className="font-semibold">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Toxicity Check
              </h2>
              <div className="flex items-center gap-3">
                <span className="icon-chip is-success size-11">
                  <i className="icon-shield-check text-[18px]" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">سالم</p>
                  <p className="text-[11.5px] u-color-text-tertiary">
                    Toxicity score: 2/100
                  </p>
                </div>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden mt-3 u-background-surface-sunken">
                <div className="h-full rounded-full w-[2%] bg-[var(--color-success-500)]" />
              </div>
              <p className="text-[11px] mt-2 u-color-text-tertiary">
                No spam signals, PBN patterns, or link farm indicators detected.
              </p>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Related Backlinks
              </h2>
              <div className="space-y-2.5">
                {RELATED_BACKLINKS.map((entry) => (
                  <Link
                    key={entry.domain}
                    to={all_routes.backlinkDetails}
                    className="flex items-center gap-2.5 p-2 rounded-lg hover:u-background-surface-sunken"
                  >
                    <span
                      className={`icon-chip ${entry.chip} size-8 shrink-0`}
                    >
                      <i className="icon-link-2 text-[13px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12px] font-semibold truncate">
                        {entry.domain}
                      </span>
                      <span className="block text-[10.5px] u-color-text-tertiary">
                        {entry.meta}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <AddTagModal
        open={tagOpen}
        onClose={() => setTagOpen(false)}
        onConfirm={() => {
          setTagOpen(false);
          setNotice({
            title: "Tag added",
            message: "The tag has been applied to this backlink.",
          });
        }}
      />
      <DisavowLinkModal
        open={disavowOpen}
        onClose={() => setDisavowOpen(false)}
        onConfirm={() => {
          setDisavowOpen(false);
          setNotice({
            title: "Link disavowed",
            message: "This backlink has been added to your disavow file.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default BacklinkDetails;
