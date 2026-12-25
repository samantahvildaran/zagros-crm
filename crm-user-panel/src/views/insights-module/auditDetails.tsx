import { useState } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../components/image-with-base-path";
import SuccessModal from "../../components/modal/SuccessModal";
import type { SuccessNotice } from "../../components/modal/SuccessModal";
import { all_routes } from "../../routes/all_routes";
import {
  AssignInvestigatorModal,
  EscalateCaseModal,
  FlagFalsePositiveModal,
  ResolveCaseModal,
} from "./auditDetailsModal";

type CaseStatus = { badge: string; icon: string; label: string };

const UNDER_REVIEW: CaseStatus = {
  badge: "badge-warning",
  icon: "icon-search",
  label: "Under Review",
};

const AuditDetails = () => {
  const [status, setStatus] = useState<CaseStatus>(UNDER_REVIEW);
  const [assignOpen, setAssignOpen] = useState(false);
  const [escalateOpen, setEscalateOpen] = useState(false);
  const [resolveOpen, setResolveOpen] = useState(false);
  const [falsePositiveOpen, setFalsePositiveOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card !py-3.5 !px-4 lg:!px-5 border-s-4 animate-rise-in [border-inline-start-color:var(--color-danger-500)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                to={all_routes.auditLogReport}
                className="header-icon-btn !size-8"
                aria-label="بازگشت"
              >
                <i className="icon-arrow-left text-[14px]" />
              </Link>{" "}
              <span className="icon-chip is-danger size-9 shrink-0">
                <i className="icon-shield-alert text-[16px]" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[11.5px] font-semibold u-color-color-danger-600">
                    AUD-88214
                  </span>
                  <h1 className="font-display font-bold text-[15px] truncate">
                    Permission Escalation
                  </h1>
                  <span className={`badge-soft ${status.badge} !text-[10px]`}>
                    <i className={`${status.icon} text-[9px]`} />
                    {status.label}
                  </span>{" "}
                  <span className="badge-soft badge-danger !text-[10px]">
                    <i className="icon-triangle-alert text-[9px]" />
                    زیاد
                  </span>
                </div>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  Detected Jul 20, 2026 · Role & Permissions Service · Owner:
                  Amelia Hart
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                to={all_routes.auditLogReport}
                className="btn btn-outline !text-[12px]"
              >
                <i className="icon-history text-[13px]" />
                گزارش ممیزی
              </Link>{" "}
              <button
                type="button"
                className="btn btn-outline !text-[12px]"
                data-print-page=""
              >
                <i className="icon-printer text-[13px]" />
                خروجی
              </button>
              <div className="hs-dropdown [--placement:bottom-end] relative">
                <button
                  type="button"
                  className="hs-dropdown-toggle btn btn-primary !text-[12px]"
                  aria-haspopup="menu"
                  aria-expanded="false"
                >
                  {" Actions"}
                  <i className="icon-chevron-down text-[9px] opacity-70" />
                </button>
                <div
                  className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    onClick={() => setAssignOpen(true)}
                  >
                    <i className="icon-user-check text-[14px] u-color-color-primary-600" />
                    Assign Investigator
                  </button>{" "}
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    onClick={() => setEscalateOpen(true)}
                  >
                    <i className="icon-flag text-[14px] u-color-color-primary-600" />
                    Escalate Case
                  </button>{" "}
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    onClick={() => setResolveOpen(true)}
                  >
                    <i className="icon-check-circle text-[14px] u-color-color-primary-600" />
                    Mark as Resolved
                  </button>
                  <div className="my-1 h-px u-background-border-subtle" />
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                    onClick={() => setFalsePositiveOpen(true)}
                  >
                    <i className="icon-x text-[14px]" />
                    Flag as False Positive
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10.5px] u-color-text-tertiary">
                Risk Score
              </span>
              <span className="text-[13.5px] font-display font-bold u-color-color-danger-600">
                82/100
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10.5px] u-color-text-tertiary">
                Affected Records
              </span>
              <span className="text-[13.5px] font-display font-bold">3</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10.5px] u-color-text-tertiary">
                Related Events
              </span>
              <span className="text-[13.5px] font-display font-bold">7</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10.5px] u-color-text-tertiary">Actor</span>
              <span className="text-[13.5px] font-display font-bold">
                D. Nguyen
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10.5px] u-color-text-tertiary">
                Time to Detect
              </span>
              <span className="text-[13.5px] font-display font-bold u-color-color-primary-600">
                4m 12s
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Event summary */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Event Summary
              </h2>
              <p className="text-[12.5px] leading-relaxed u-color-text-secondary">
                {"User account "}
                <span className="font-semibold">
                  dnguyen@dreamstechnologies.com
                </span>
                {" was granted the "}
                <span className="font-semibold">Org Administrator</span>
                {
                  " role outside of the standard access-request workflow. The change was applied directly via the Admin API and bypassed the two-person approval policy required for privileged role grants. The system flagged the event automatically based on anomalous privilege-change velocity."
                }
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-4">
                <span className="badge-soft badge-danger">
                  Privilege Escalation
                </span>{" "}
                <span className="badge-soft badge-warning">Policy Bypass</span>{" "}
                <span className="badge-soft badge-info">SOC 2 · CC6.1</span>{" "}
                <span className="badge-soft badge-info">ISO 27001 · A.9.2</span>{" "}
                <span className="badge-soft badge-neutral">Admin API</span>
              </div>
            </div>
            {/* Changed fields / diff */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Changed Fields
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="data-table w-full min-w-[650px]">
                  <thead>
                    <tr>
                      <th scope="col">Field</th>
                      <th scope="col">قبل</th>
                      <th scope="col">بعد</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold">Role</td>
                      <td>
                        <span className="badge-soft badge-neutral">Editor</span>
                      </td>
                      <td>
                        <span className="badge-soft badge-danger">
                          Org Administrator
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">محدودهٔ دسترسی</td>
                      <td>Workspace: Marketing</td>
                      <td>Workspace: All (Global)</td>
                    </tr>
                    <tr>
                      <td className="font-semibold">MFA Requirement</td>
                      <td>
                        <span className="badge-soft badge-success">
                          Enforced
                        </span>
                      </td>
                      <td>
                        <span className="badge-soft badge-warning">
                          Not Enforced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">API Key Access</td>
                      <td>Read-only</td>
                      <td>Read / Write / Delete</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Event timeline */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Event Timeline
              </h2>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className="icon-search text-[13px]" />
                    </span>{" "}
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      {"Case moved to "}
                      <span className="font-semibold">Under Review</span>
                      {" by Amelia Hart"}
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 10:41 AM · Security Team
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-warning size-8 shrink-0">
                      <i className="icon-bell text-[13px]" />
                    </span>{" "}
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      {"High-risk alert dispatched to "}
                      <span className="font-semibold">#sec-alerts</span>
                      {" and on-call responder"}
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 10:26 AM · Detection Engine
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-danger size-8 shrink-0">
                      <i className="icon-shield-alert text-[13px]" />
                    </span>{" "}
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Anomaly detected: privileged role granted without approval
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 10:24 AM · Detection Engine
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-key text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      {"Role change executed via "}
                      <span className="font-semibold">Admin API</span>
                      {" by dnguyen@dreamstechnologies.com"}
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 10:23 AM · API token svc-admin-04
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Related audit events */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Related Audit Events
                </h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <Link
                  to={all_routes.auditDetails}
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-[var(--surface-sunken)]"
                >
                  <span className="icon-chip is-warning size-9 shrink-0">
                    <i className="icon-key text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      New API token created by dnguyen@dreamstechnologies.com
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      AUD-88209 · Jul 20, 10:12 AM
                    </p>
                  </div>
                  <span className="badge-soft badge-warning shrink-0">
                    متوسط
                  </span>
                </Link>{" "}
                <Link
                  to={all_routes.auditDetails}
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-[var(--surface-sunken)]"
                >
                  <span className="icon-chip is-danger size-9 shrink-0">
                    <i className="icon-log-in text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Sign-in from unrecognized device flagged
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      AUD-88201 · Jul 20, 09:58 AM
                    </p>
                  </div>
                  <span className="badge-soft badge-danger shrink-0">زیاد</span>
                </Link>{" "}
                <Link
                  to={all_routes.auditDetails}
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-[var(--surface-sunken)]"
                >
                  <span className="icon-chip is-info size-9 shrink-0">
                    <i className="icon-settings text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      MFA policy setting viewed
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      AUD-88190 · Jul 20, 09:41 AM
                    </p>
                  </div>
                  <span className="badge-soft badge-info shrink-0">کم</span>
                </Link>
              </div>
            </div>
            {/* Evidence & attachments */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Evidence & Attachments
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-file-text text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold truncate">
                      raw_api_request.json
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      4.2 KB · Captured 10:23 AM
                    </p>
                  </div>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    title="دانلود"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[11px]" />
                  </button>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-file-text text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold truncate">
                      access_policy_snapshot.json
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      2.8 KB · Captured 10:24 AM
                    </p>
                  </div>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    title="دانلود"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[11px]" />
                  </button>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-image text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold truncate">
                      session_screenshot.png
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      318 KB · Captured 10:25 AM
                    </p>
                  </div>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    title="دانلود"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[11px]" />
                  </button>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-file-text text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold truncate">
                      network_trace.pcap
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      1.1 MB · Captured 10:24 AM
                    </p>
                  </div>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    title="دانلود"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[11px]" />
                  </button>
                </div>
              </div>
            </div>
            {/* Investigator notes */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Investigator Notes
              </h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Amelia Hart profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Amelia Hart</span>{" "}
                      <span className="u-color-text-tertiary">
                        · 2 hours ago
                      </span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Confirmed the role change did not go through the approval
                      workflow. Reaching out to D. Nguyen's manager to confirm
                      intent before revoking access.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-08.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Marcus Lee profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Marcus Lee</span>{" "}
                      <span className="u-color-text-tertiary">
                        · 40 minutes ago
                      </span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Admin API token svc-admin-04 has been temporarily
                      suspended pending review.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add an investigator note…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />{" "}
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">Actor</h2>
                <Link
                  to={all_routes.userProfileDetail}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  View Profile
                </Link>
              </div>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Daniel Nguyen profile photo"
                />{" "}
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Daniel Nguyen
                  </span>{" "}
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    dnguyen@dreamstechnologies.com
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-briefcase text-[12px]" />
                  Role: Editor (pre-event)
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-history text-[12px]" />
                  18 events in last 30 days
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-calendar text-[12px]" />
                  Employee since Feb 2023
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <button
                  type="button"
                  className="btn btn-outline !text-[11.5px] flex-1"
                  onClick={() => setAssignOpen(true)}
                >
                  <i className="icon-user-check text-[12px]" />
                  اختصاص
                </button>{" "}
                <button
                  type="button"
                  className="btn btn-outline !text-[11.5px] flex-1 u-color-color-danger-600"
                  onClick={() => setEscalateOpen(true)}
                >
                  <i className="icon-shield-off text-[12px]" />
                  Suspend
                </button>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Device & Network
              </h2>
              <div className="space-y-1.5 text-[12px]">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-globe text-[12px]" />
                  IP: 203.0.113.44 (Unrecognized)
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-map-pin text-[12px]" />
                  Bucharest, Romania
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-laptop text-[12px]" />
                  Chrome 126 on Windows 11
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-fingerprint text-[12px]" />
                  Device ID: fp_9a21c8e0
                </p>
              </div>
              <div className="mt-3 pt-3 u-border-top-1px-solid-border-subtle">
                <span className="badge-soft badge-danger">
                  Geo mismatch vs. usual location (Austin, TX)
                </span>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Affected Resource
              </h2>
              <p className="text-[12.5px] leading-relaxed">
                {"Workspace: "}
                <span className="font-semibold">
                  راداسافت – Production
                </span>
                <br />
                Resource: IAM Role Binding
                <br />
                {"Resource ID: "}
                <span className="font-mono text-[11.5px]">
                  role-bind-7f21ac
                </span>
              </p>
              <p className="text-[11.5px] mt-2 flex items-center gap-1.5 u-color-text-tertiary">
                <i className="icon-database text-[11px]" />3 downstream
                resources impacted
              </p>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Case Details
              </h2>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-9">
                  <i className="icon-user-check text-[15px]" />
                </span>{" "}
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold">
                    Amelia Hart
                  </span>{" "}
                  <span className="block text-[11px] u-color-text-tertiary">
                    Assigned investigator
                  </span>
                </span>{" "}
                <span className="badge-soft badge-warning ms-auto">باز</span>
              </div>
              <div className="mt-3 pt-3 flex items-center justify-between text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
                <span>Event ID</span>{" "}
                <span className="font-mono u-color-text-secondary">
                  AUD-88214
                </span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11.5px] u-color-text-tertiary">
                <span>Correlation ID</span>{" "}
                <span className="font-mono u-color-text-secondary">
                  corr_5f9d2b
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <AssignInvestigatorModal
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        onConfirm={() => {
          setAssignOpen(false);
          setNotice({
            title: "Investigator assigned",
            message:
              "The selected investigator has been notified and added to case AUD-88214.",
          });
        }}
      />
      <EscalateCaseModal
        open={escalateOpen}
        onClose={() => setEscalateOpen(false)}
        onConfirm={() => {
          setEscalateOpen(false);
          setStatus({
            badge: "badge-danger !bg-white/15 !text-white",
            icon: "icon-flag",
            label: "Escalated",
          });
          setNotice({
            title: "Case escalated",
            message:
              "AUD-88214 has been escalated to the Security Incident Response Team.",
          });
        }}
      />
      <ResolveCaseModal
        open={resolveOpen}
        onClose={() => setResolveOpen(false)}
        onConfirm={() => {
          setResolveOpen(false);
          setStatus({
            badge: "badge-success !bg-white/15 !text-white",
            icon: "icon-check",
            label: "Resolved",
          });
          setNotice({
            title: "Case resolved",
            message:
              "AUD-88214 has been marked as resolved and the remediation summary was recorded.",
          });
        }}
      />
      <FlagFalsePositiveModal
        open={falsePositiveOpen}
        onClose={() => setFalsePositiveOpen(false)}
        onConfirm={() => {
          setFalsePositiveOpen(false);
          setStatus({
            badge: "badge-neutral !bg-white/15 !text-white",
            icon: "icon-x",
            label: "Closed \u00b7 False Positive",
          });
          setNotice({
            title: "Case closed",
            message:
              "AUD-88214 has been flagged as a false positive and closed.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default AuditDetails;
