import { useState } from "react";
import SuccessModal from "../../../components/modal/SuccessModal";
import type { SuccessNotice } from "../../../components/modal/SuccessModal";
import {
  DeleteUserModal,
  EditRoleModal,
  RevokeSessionModal,
  SuspendAccountModal,
} from "./userProfileDetailModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
const UserProfileDetail = () => {
  const [editRoleOpen, setEditRoleOpen] = useState(false);
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [suspendOpen, setSuspendOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [suspended, setSuspended] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-2">
              <Link
                to={all_routes.userDirectory}
                className="header-icon-btn"
                aria-label="بازگشت"
              >
                <i className="icon-arrow-left text-[16px]" />
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={all_routes.userSessions}
                className="btn btn-outline !text-[12.5px]"
              >
                <i className="icon-monitor-smartphone text-[13px]" />
                Sessions
              </Link>
              <Link
                to={all_routes.userSecurity}
                className="btn btn-outline !text-[12.5px]"
              >
                <i className="icon-shield-check text-[13px]" />
                امنیت
              </Link>
              <Link
                to={all_routes.userApiTokens}
                className="btn btn-outline !text-[12.5px]"
              >
                <i className="icon-key text-[13px]" />
                توکن‌های API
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
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    onClick={() => setEditRoleOpen(true)}
                  >
                    <i className="icon-user-cog text-[14px] u-color-color-primary-600" />
                    Edit Role &amp; Access
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNotice({
                        title: "Password reset sent",
                        message:
                          "A password reset link was emailed to sofia.reyes@dreamsadmin.com.",
                      })
                    }
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                  >
                    <i className="icon-lock-keyhole text-[14px] u-color-color-primary-600" />
                    Send Password Reset
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNotice({
                        title: "Impersonation session started",
                        message: "You are now viewing the app as Sofia Reyes.",
                      })
                    }
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                  >
                    <i className="icon-user-check text-[14px] u-color-color-primary-600" />
                    Impersonate User
                  </button>
                  <div className="my-1 h-px u-background-border-subtle" />
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-warning-600"
                    onClick={() => setSuspendOpen(true)}
                  >
                    <i className="icon-ban text-[14px]" />
                    Suspend Account
                  </button>
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                    onClick={() => setDeleteOpen(true)}
                  >
                    <i className="icon-trash-2 text-[14px]" />
                    Delete User
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5 mt-4">
            <span className="relative grid place-items-center size-20 rounded-full shrink-0">
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx={40}
                  cy={40}
                  r={36}
                  fill="none"
                  stroke="var(--border-subtle)"
                  strokeWidth={4}
                />
                <circle
                  cx={40}
                  cy={40}
                  r={36}
                  fill="none"
                  stroke="var(--color-success-500)"
                  strokeWidth={4}
                  strokeDasharray="203 226"
                  strokeLinecap="round"
                />
              </svg>
              <img
                src="assets/img/avatar/avatar-05.jpg"
                className="size-16 rounded-full object-cover"
                alt="Sofia Reyes profile photo"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display font-bold text-[20px]">
                  Sofia Reyes
                </h1>
                <span
                  className={`badge-soft ${
                    suspended
                      ? "badge-warning !bg-white/15 !text-white"
                      : "badge-success"
                  }`}
                >
                  <i
                    className={`${
                      suspended ? "icon-ban" : "icon-circle-check"
                    } text-[9px]`}
                  />
                  {suspended ? "Suspended" : "Active"}
                </span>
                <span className="badge-soft badge-info">
                  <i className="icon-shield-check text-[9px]" />
                  MFA Enabled
                </span>
              </div>
              <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                Finance Manager · sofia.reyes@dreamsadmin.com · Employee ID
                FIN-1042
              </p>
              <p className="text-[11px] mt-1.5 font-semibold u-color-color-success-600">
                90% account security score
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-5 pt-4 u-border-top-1px-solid-border-subtle">
            <div>
              <p className="text-[10.5px] u-color-text-tertiary">واحد</p>
              <p className="text-[14px] font-display font-bold mt-0.5">
                مالی
              </p>
            </div>
            <div>
              <p className="text-[10.5px] u-color-text-tertiary">نقش‌ها</p>
              <p className="text-[14px] font-display font-bold mt-0.5">3</p>
            </div>
            <div>
              <p className="text-[10.5px] u-color-text-tertiary">
                نشست‌های فعال
              </p>
              <p className="text-[14px] font-display font-bold mt-0.5">2</p>
            </div>
            <div>
              <p className="text-[10.5px] u-color-text-tertiary">
                Trusted Devices
              </p>
              <p className="text-[14px] font-display font-bold mt-0.5">2</p>
            </div>
            <div>
              <p className="text-[10.5px] u-color-text-tertiary">Last Login</p>
              <p className="text-[14px] font-display font-bold mt-0.5">
                2h ago
              </p>
            </div>
            <div>
              <p className="text-[10.5px] u-color-text-tertiary">
                Member Since
              </p>
              <p className="text-[14px] font-display font-bold mt-0.5 u-color-color-primary-600">
                Jan 2022
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Roles & Permissions */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">
                  Roles &amp; Permissions
                </h2>
                <button
                  type="button"
                  className="text-[11px] font-semibold u-color-color-primary-600"
                  onClick={() => setEditRoleOpen(true)}
                >
                  ویرایش
                </button>
              </div>
              <div className="px-5 pb-4 flex flex-wrap gap-1.5">
                <span className="badge-soft badge-primary">
                  Finance Manager
                </span>
                <span className="badge-soft badge-neutral">
                  Approve Invoices
                </span>
                <span className="badge-soft badge-neutral">
                  Approve Transfers
                </span>
              </div>
              <div className="divide-y divide-[var(--border-subtle)] u-border-top-1px-solid-border-subtle">
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-primary size-9 shrink-0">
                    <i className="icon-file-text text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold">فاکتورها</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      View, create, approve up to $50,000
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    Full Access
                  </span>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-info size-9 shrink-0">
                    <i className="icon-arrow-left-right text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold">
                      Transfers &amp; Payouts
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      View and approve, dual authorization required
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    Full Access
                  </span>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-users text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold">Team Management</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Not permitted to add or remove users
                    </p>
                  </div>
                  <span className="badge-soft badge-neutral shrink-0">
                    No Access
                  </span>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-warning size-9 shrink-0">
                    <i className="icon-settings text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold">System Settings</p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Read-only access to org configuration
                    </p>
                  </div>
                  <span className="badge-soft badge-warning shrink-0">
                    View Only
                  </span>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
                <span>Full permission matrix</span>
                <Link
                  to={all_routes.permissionMatrix}
                  className="font-semibold u-color-color-primary-600"
                >
                  Open matrix →
                </Link>
              </div>
            </div>
            {/* Sessions & Devices */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Sessions &amp; Devices
                </h2>
                <Link
                  to={all_routes.userDevices}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  Manage all →
                </Link>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-success size-10 shrink-0">
                    <i className="icon-laptop text-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      MacBook Pro · Chrome on macOS
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Portland, OR · IP 172.16.4.28 · Active now
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    This device
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-neutral size-10 shrink-0">
                    <i className="icon-smartphone text-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      iPhone 15 Pro · Radasoft Mobile App
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Portland, OR · IP 172.16.4.51 · Last active 2h ago
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline !text-[11px] shrink-0"
                    onClick={() => setRevokeOpen(true)}
                  >
                    لغو دسترسی
                  </button>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-neutral size-10 shrink-0">
                    <i className="icon-monitor text-[16px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Windows Desktop · Edge on Windows 11
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Seattle, WA · IP 209.85.13.4 · Signed out 5 days ago
                    </p>
                  </div>
                  <span className="badge-soft badge-neutral shrink-0">
                    منقضی‌شده
                  </span>
                </div>
              </div>
            </div>
            {/* Activity Log */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  گزارش فعالیت
                </h2>
                <Link
                  to={all_routes.activityLog}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  View full log →
                </Link>
              </div>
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
                      Approved invoice{" "}
                      <span className="font-semibold">INV-20481</span> for
                      $12,400
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 9:12 AM · From MacBook Pro
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className="icon-log-in text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Signed in from a{" "}
                      <span className="font-semibold">new device</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 7:48 AM · iPhone 15 Pro · Portland, OR
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-warning size-8 shrink-0">
                      <i className="icon-key text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Regenerated an{" "}
                      <span className="font-semibold">API token</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Yesterday, 4:20 PM · From MacBook Pro
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-neutral size-8 shrink-0">
                      <i className="icon-user-cog text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      Role updated to{" "}
                      <span className="font-semibold">Finance Manager</span> by{" "}
                      <span className="font-semibold">Amelia Hart</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Mar 18, 2026, 11:05 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Admin Notes */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Admin Notes
              </h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Amelia Hart profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Amelia Hart</span>{" "}
                      <span className="u-color-text-tertiary">
                        · 2 weeks ago
                      </span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Promoted to Finance Manager after Q1 review — approved for
                      transfer authorization tier 2.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-09.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Daniel Cho profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Daniel Cho</span>{" "}
                      <span className="u-color-text-tertiary">
                        · 1 month ago
                      </span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Confirmed MFA re-enrollment after device change. No
                      further action needed.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add an admin note…"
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
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">پروفایل</h2>
                <Link
                  to={all_routes.profileSettings}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  ویرایش
                </Link>
              </div>
              <div className="flex items-center gap-2.5">
                <img
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Sofia Reyes profile photo"
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Sofia Reyes
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    sofia.reyes@dreamsadmin.com
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (503) 555-0148
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-building-2 text-[12px]" />
                  Finance · Portland HQ
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-user-check text-[12px]" />
                  Reports to Amelia Hart
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-calendar text-[12px]" />
                  Joined Jan 12, 2022
                </p>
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
                  to={all_routes.voiceCall}
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-phone text-[12px]" />
                  Call
                </Link>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Security Settings
              </h2>
              <div className="space-y-2.5 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <i className="icon-shield-check text-[13px] u-color-color-success-600" />
                    احراز هویت دومرحله‌ای
                  </span>
                  <span className="badge-soft badge-success">فعال</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <i className="icon-key text-[13px] u-color-color-primary-600" />
                    رمز عبور
                  </span>
                  <span className="u-color-text-tertiary text-[11.5px]">
                    Changed 40 days ago
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <i className="icon-fingerprint text-[13px] u-color-color-primary-600" />
                    Passkey
                  </span>
                  <span className="badge-soft badge-success">Registered</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <i className="icon-mail-check text-[13px] u-color-color-primary-600" />
                    Email Verified
                  </span>
                  <span className="badge-soft badge-success">بله</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <i className="icon-triangle-alert text-[13px] u-color-color-warning-600" />
                    Failed Logins (30d)
                  </span>
                  <span className="font-semibold">1</span>
                </div>
              </div>
              <Link
                to={all_routes.userSecurity}
                className="btn btn-outline w-full justify-center !text-[11.5px] mt-3.5"
              >
                <i className="icon-shield-check text-[12px]" />
                Manage Security
              </Link>
            </div>
            <Link
              to={all_routes.userDevices}
              className="surface-card p-5 block hover:shadow-md transition-shadow"
            >
              <h2 className="font-display font-bold text-[13px] mb-1">
                Trusted Devices
              </h2>
              <p className="text-[12px] u-color-text-tertiary">
                2 devices on file →
              </p>
            </Link>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Linked Accounts
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-mail text-[13px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold">
                      Google Workspace
                    </span>
                    <span className="block text-[10.5px] u-color-text-tertiary truncate">
                      sofia.reyes@dreamsadmin.com
                    </span>
                  </span>
                  <span className="badge-soft badge-success shrink-0">
                    Linked
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-slack text-[13px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold">
                      Slack
                    </span>
                    <span className="block text-[10.5px] u-color-text-tertiary truncate">
                      @sofia.reyes
                    </span>
                  </span>
                  <span className="badge-soft badge-success shrink-0">
                    Linked
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="icon-chip is-neutral size-8 shrink-0">
                    <i className="icon-github text-[13px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold">
                      GitHub
                    </span>
                    <span className="block text-[10.5px] u-color-text-tertiary">
                      Not connected
                    </span>
                  </span>
                  <button
                    type="button"
                    className="text-[11px] font-semibold u-color-color-primary-600 shrink-0"
                  >
                    Connect
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <EditRoleModal
        open={editRoleOpen}
        onClose={() => setEditRoleOpen(false)}
        onConfirm={() => {
          setEditRoleOpen(false);
          setNotice({
            title: "Role updated",
            message:
              "Sofia Reyes' role and access permissions have been saved.",
          });
        }}
      />
      <RevokeSessionModal
        open={revokeOpen}
        onClose={() => setRevokeOpen(false)}
        onConfirm={() => {
          setRevokeOpen(false);
          setNotice({
            title: "Session revoked",
            message: "iPhone 15 Pro has been signed out.",
          });
        }}
      />
      <SuspendAccountModal
        open={suspendOpen}
        onClose={() => setSuspendOpen(false)}
        onConfirm={() => {
          setSuspendOpen(false);
          setSuspended(true);
          setNotice({
            title: "Account suspended",
            message:
              "Sofia Reyes' access has been suspended and all sessions revoked.",
          });
        }}
      />
      <DeleteUserModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          setDeleteOpen(false);
          setNotice({
            title: "User deleted",
            message:
              "Sofia Reyes has been permanently removed from the workspace.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default UserProfileDetail;
