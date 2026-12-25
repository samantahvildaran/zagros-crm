import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import {
  ArchiveSegmentModal,
  ExportAudienceModal,
  SyncSegmentModal,
} from "./trafficModal";
import {
  CONNECTED_CAMPAIGNS,
  DEMOGRAPHICS,
  GROWTH_TREND,
  INTEGRATION_DESTINATIONS,
  SAMPLE_MEMBERS,
  SEGMENT_CONDITIONS,
  SEGMENT_STATS,
} from "./trafficData";

const MENU_ITEM =
  "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start";

const AudienceDetails = () => {
  const [syncOpen, setSyncOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archived, setArchived] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  usePrelineDropdowns("audience-details");

  return (
    <>
      <Breadcrumb title="Audience Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="p-5 lg:p-6 u-background-linear-gradient-135deg-color-primary-700-color-pr">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <Link
                  to={all_routes.trafficOverview}
                  className="header-icon-btn !text-white/70 hover:!text-white hover:!bg-white/10"
                  aria-label="بازگشت"
                >
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <span className="grid place-items-center size-12 rounded-xl shrink-0 u-background-rgb-255-255-255-0-12">
                  <i className="icon-users text-[20px] u-color-fff" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display font-bold text-[20px] u-color-fff">
                      Returning Mobile Visitors
                    </h1>
                    {archived ? (
                      <span className="badge-soft badge-neutral !bg-white/15 !text-white">
                        <i className="icon-archive text-[9px]" />
                        Archived
                      </span>
                    ) : (
                      <span className="badge-soft badge-success !bg-white/15 !text-white">
                        <i className="icon-check text-[9px]" />
                        فعال
                      </span>
                    )}
                    <span className="badge-soft badge-info !bg-white/15 !text-white">
                      <i className="icon-refresh-cw text-[9px]" />
                      Syncing
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-72">
                    Behavioral segment &middot; Created Jun 12, 2026 by Amelia
                    Hart &middot; Last refreshed 14 minutes ago
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="btn btn-glass !text-[12.5px]"
                  onClick={() => setExportOpen(true)}
                >
                  <i className="icon-download text-[13px]" />
                  خروجی
                </button>
                <div className="hs-dropdown [--placement:bottom-end] relative">
                  <button
                    type="button"
                    className="hs-dropdown-toggle btn !text-[12.5px] u-background-fff_color-color-primary-700"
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
                    <button
                      type="button"
                      className={MENU_ITEM}
                      onClick={() => setSyncOpen(true)}
                    >
                      <i className="icon-refresh-cw text-[14px] u-color-color-primary-600" />
                      Sync Now
                    </button>
                    <Link
                      to={all_routes.trafficSegmentEdit}
                      className={MENU_ITEM}
                    >
                      <i className="icon-pencil text-[14px] u-color-color-primary-600" />
                      Edit Criteria
                    </Link>
                    <button
                      type="button"
                      className={MENU_ITEM}
                      onClick={() => setExportOpen(true)}
                    >
                      <i className="icon-download text-[14px] u-color-color-primary-600" />
                      Export Audience
                    </button>
                    <div className="my-1 h-px u-background-border-subtle" />
                    <button
                      type="button"
                      className={`${MENU_ITEM} u-color-color-danger-600`}
                      onClick={() => setArchiveOpen(true)}
                    >
                      <i className="icon-archive text-[14px]" />
                      Archive Segment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 lg:p-5 grid grid-cols-2 lg:grid-cols-5 gap-3">
            {SEGMENT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 p-3 rounded-xl bg-sunken"
              >
                <span className={`icon-chip ${stat.chip} size-9 shrink-0`}>
                  <i className={`${stat.icon} text-[15px]`} />
                </span>
                <div className="min-w-0">
                  <p
                    className={`text-[15px] font-display font-bold truncate ${stat.valueClass}`}
                  >
                    {stat.value}
                  </p>
                  <p className="text-[10.5px] text-tertiary">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Segment Definition
                </h2>
                <span className="text-[11.5px] text-tertiary">
                  Match <span className="font-semibold">ALL</span> conditions
                </span>
              </div>
              <div className="space-y-2">
                {SEGMENT_CONDITIONS.map((condition) => (
                  <div
                    key={condition.field}
                    className="flex items-center gap-3 p-3 rounded-lg bg-sunken"
                  >
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className={`${condition.icon} text-[13px]`} />
                    </span>
                    <p className="text-[12.5px] flex-1">
                      <span className="font-semibold">{condition.field}</span>{" "}
                      {condition.operator}{" "}
                      <span className="font-semibold">{condition.value}</span>
                    </p>
                    <span className="badge-soft badge-neutral shrink-0">
                      {condition.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Demographic Breakdown
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {DEMOGRAPHICS.map((group) => (
                  <div key={group.title}>
                    <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 text-tertiary">
                      {group.title}
                    </p>
                    <div className="space-y-2.5">
                      {group.rows.map((row) => (
                        <div key={row.label}>
                          <div className="flex items-center justify-between text-[12.5px] mb-1">
                            <span>{row.label}</span>
                            <span className="font-semibold">{row.share}</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full overflow-hidden bg-sunken">
                            <div
                              className={`h-full rounded-full ${group.bar} ${row.width}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">
                  Connected Campaigns (3)
                </h2>
                <button
                  type="button"
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                >
                  مشاهده همه
                </button>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {CONNECTED_CAMPAIGNS.map((campaign) => (
                  <div
                    key={campaign.name}
                    className="flex items-center gap-3 px-5 py-3.5"
                  >
                    <span className={`icon-chip ${campaign.chip} size-10 shrink-0`}>
                      <i className={`${campaign.icon} text-[15px]`} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold truncate">
                        {campaign.name}
                      </p>
                      <p className="text-[11px] text-tertiary">
                        {campaign.meta}
                      </p>
                    </div>
                    <span
                      className={`badge-soft ${campaign.badge} shrink-0`}
                    >
                      {campaign.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Sample Members
                </h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {SAMPLE_MEMBERS.map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center gap-3 px-5 py-3"
                  >
                    <ImageWithBasePath
                      src={member.avatar}
                      className="size-9 rounded-full object-cover shrink-0"
                      alt={`${member.name} profile photo`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold truncate">
                        {member.name}
                      </p>
                      <p className="text-[11px] text-tertiary">{member.meta}</p>
                    </div>
                    <span className="text-[12px] font-semibold shrink-0">
                      {member.ltv}
                    </span>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center u-border-top-1px-solid-border-subtle">
                <Link
                  to={all_routes.customerExplorer}
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                >
                  View all 18,420 members
                </Link>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Export &amp; Sync History
              </h2>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-check text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Synced to <span className="font-semibold">Meta Ads</span>{" "}
                      &middot; 18,420 members
                    </p>
                    <p className="text-[11px] mt-0.5 text-tertiary">
                      Today, 9:46 AM &middot; Automated hourly sync
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-check text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Synced to <span className="font-semibold">Mailchimp</span>{" "}
                      &middot; 18,402 members
                    </p>
                    <p className="text-[11px] mt-0.5 text-tertiary">
                      Today, 8:46 AM &middot; Automated hourly sync
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-download text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      CSV export generated by{" "}
                      <span className="font-semibold">Amelia Hart</span>
                    </p>
                    <p className="text-[11px] mt-0.5 text-tertiary">
                      Yesterday, 4:12 PM &middot; 18,110 rows
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Internal Notes
              </h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Amelia Hart profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg bg-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Amelia Hart</span>{" "}
                      <span className="text-tertiary">&middot; 2 hours ago</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      This segment is outperforming the desktop equivalent by
                      1.6x on open rate &mdash; consider increasing send
                      frequency.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="افزودن یادداشت داخلی…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Growth Trend
              </h2>
              <p className="text-[12.5px] leading-relaxed">
                Audience size has grown steadily over the last quarter, adding
                roughly <span className="font-semibold">1,980</span> new members
                since May, driven mainly by mobile app re-engagement pushes.
              </p>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                {GROWTH_TREND.map((entry) => (
                  <p
                    key={entry.label}
                    className="flex items-center justify-between"
                  >
                    <span className="text-tertiary">{entry.label}</span>
                    <span className={`font-semibold ${entry.valueClass}`}>
                      {entry.value}
                    </span>
                  </p>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">
                  Integration Destinations
                </h2>
                <button
                  type="button"
                  className="text-[11px] font-semibold u-color-color-primary-600"
                  onClick={() => setSyncOpen(true)}
                >
                  مدیریت
                </button>
              </div>
              <div className="space-y-2.5">
                {INTEGRATION_DESTINATIONS.map((destination) => (
                  <div
                    key={destination.name}
                    className="flex items-center gap-2.5"
                  >
                    <span className="icon-chip is-neutral size-9 shrink-0">
                      <i className={`${destination.icon} text-[15px]`} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-semibold truncate">
                        {destination.name}
                      </span>
                      <span className="block text-[11px] text-tertiary">
                        {destination.meta}
                      </span>
                    </span>
                    <span
                      className={`badge-soft ${destination.badge} shrink-0`}
                    >
                      {destination.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Segment Owner
              </h2>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-12.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Amelia Hart profile photo"
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Amelia Hart
                  </span>
                  <span className="block text-[11.5px] truncate text-tertiary">
                    Growth Marketing Lead
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link
                  to={all_routes.email}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-mail text-[12px]" />
                  ایمیل
                </Link>
                <Link
                  to={all_routes.trafficSegmentEdit}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-pencil text-[12px]" />
                  ویرایش
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SyncSegmentModal
        open={syncOpen}
        onClose={() => setSyncOpen(false)}
        onConfirm={() => {
          setSyncOpen(false);
          setNotice({
            title: "Sync started",
            message:
              "Returning Mobile Visitors is syncing to the selected destination.",
          });
        }}
      />
      <ExportAudienceModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        onConfirm={() => {
          setExportOpen(false);
          setNotice({
            title: "Export ready",
            message:
              "18,420 members have been exported. The download will start shortly.",
          });
        }}
      />
      <ArchiveSegmentModal
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        onConfirm={() => {
          setArchiveOpen(false);
          setArchived(true);
          setNotice({
            title: "Segment archived",
            message:
              "Returning Mobile Visitors has been archived and removed from active targeting.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default AudienceDetails;
