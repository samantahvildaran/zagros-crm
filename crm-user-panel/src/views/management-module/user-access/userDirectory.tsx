import { useState } from "react";
import Modal from "../../../components/modal/Modal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const UserDirectory = () => {
  const [inviteOpen, setInviteOpen] = useState(false);

  return (
    <>
  <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="font-display font-bold text-[19px]">User Directory</h1>
        <p className="text-[12px] mt-0.5 u-color-text-tertiary">
          86 users with admin access
        </p>
      </div>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px]"
        onClick={() => setInviteOpen(true)}
      >
        <i className="icon-plus text-[13px]" />
        Invite User
      </button>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="surface-card p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <Link
            to={all_routes.userProfileDetail}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src="assets/img/avatar/avatar-03.jpg"
              className="size-11 rounded-full shrink-0"
              alt="Amelia Hart profile photo"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">Amelia Hart</p>
              <p className="text-[11.5px] truncate u-color-text-tertiary">
                Product Admin
              </p>
            </div>
          </Link>
          <span className="badge-soft badge-success shrink-0">فعال</span>
        </div>
        <div className="mt-3 pt-3 space-y-1 text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
          <p className="flex items-center gap-1.5 truncate">
            <i className="icon-mail text-[12px] shrink-0" />
            amelia.hart@dreamserp.com
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-building-2 text-[12px] shrink-0" />
            Product · San Francisco
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-clock text-[12px] shrink-0" />
            Active 12m ago
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
          <span className="badge-soft badge-primary">مدیر</span>
          <span className="badge-soft badge-success">
            <i className="icon-shield-check text-[9px]" />
            2FA On
          </span>
          <span className="text-[10.5px] u-color-text-tertiary ms-auto">
            4 teams · 12 permissions
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Link
            to={all_routes.chat}
            className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
          >
            <i className="icon-mail text-[12px]" />
            پیام
          </Link>
          <Link
            to={all_routes.userProfileDetail}
            className="header-icon-btn !size-8"
            aria-label="باز"
          >
            <i className="icon-arrow-up-right text-[12px]" />
          </Link>
        </div>
      </div>
      <div className="surface-card p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <Link
            to={all_routes.userProfileDetail}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src="assets/img/avatar/avatar-05.jpg"
              className="size-11 rounded-full shrink-0"
              alt="Sofia Reyes profile photo"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">Sofia Reyes</p>
              <p className="text-[11.5px] truncate u-color-text-tertiary">
                Finance Manager
              </p>
            </div>
          </Link>
          <span className="badge-soft badge-success shrink-0">فعال</span>
        </div>
        <div className="mt-3 pt-3 space-y-1 text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
          <p className="flex items-center gap-1.5 truncate">
            <i className="icon-mail text-[12px] shrink-0" />
            sofia.reyes@dreamserp.com
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-building-2 text-[12px] shrink-0" />
            Finance · Austin
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-clock text-[12px] shrink-0" />
            Active 3h ago
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
          <span className="badge-soft badge-info">مدیر</span>
          <span className="badge-soft badge-success">
            <i className="icon-shield-check text-[9px]" />
            2FA On
          </span>
          <span className="text-[10.5px] u-color-text-tertiary ms-auto">
            3 teams · 8 permissions
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Link
            to={all_routes.chat}
            className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
          >
            <i className="icon-mail text-[12px]" />
            پیام
          </Link>
          <Link
            to={all_routes.userProfileDetail}
            className="header-icon-btn !size-8"
            aria-label="باز"
          >
            <i className="icon-arrow-up-right text-[12px]" />
          </Link>
        </div>
      </div>
      <div className="surface-card p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <Link
            to={all_routes.userProfileDetail}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src="assets/img/avatar/avatar-08.jpg"
              className="size-11 rounded-full shrink-0"
              alt="Marco Diaz profile photo"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">Marco Diaz</p>
              <p className="text-[11.5px] truncate u-color-text-tertiary">
                Sales Director
              </p>
            </div>
          </Link>
          <span className="badge-soft badge-success shrink-0">فعال</span>
        </div>
        <div className="mt-3 pt-3 space-y-1 text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
          <p className="flex items-center gap-1.5 truncate">
            <i className="icon-mail text-[12px] shrink-0" />
            marco.diaz@dreamserp.com
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-building-2 text-[12px] shrink-0" />
            Sales · Chicago
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-clock text-[12px] shrink-0" />
            Active 1h ago
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
          <span className="badge-soft badge-info">مدیر</span>
          <span className="badge-soft badge-success">
            <i className="icon-shield-check text-[9px]" />
            2FA On
          </span>
          <span className="text-[10.5px] u-color-text-tertiary ms-auto">
            5 teams · 10 permissions
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Link
            to={all_routes.chat}
            className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
          >
            <i className="icon-mail text-[12px]" />
            پیام
          </Link>
          <Link
            to={all_routes.userProfileDetail}
            className="header-icon-btn !size-8"
            aria-label="باز"
          >
            <i className="icon-arrow-up-right text-[12px]" />
          </Link>
        </div>
      </div>
      <div className="surface-card p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <Link
            to={all_routes.userProfileDetail}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src="assets/img/avatar/avatar-12.jpg"
              className="size-11 rounded-full shrink-0"
              alt="Priya Sharma profile photo"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">Priya Sharma</p>
              <p className="text-[11.5px] truncate u-color-text-tertiary">
                HR Business Partner
              </p>
            </div>
          </Link>
          <span className="badge-soft badge-success shrink-0">فعال</span>
        </div>
        <div className="mt-3 pt-3 space-y-1 text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
          <p className="flex items-center gap-1.5 truncate">
            <i className="icon-mail text-[12px] shrink-0" />
            priya.sharma@dreamserp.com
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-building-2 text-[12px] shrink-0" />
            People · London
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-clock text-[12px] shrink-0" />
            Active 6h ago
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
          <span className="badge-soft badge-neutral">عضو</span>
          <span className="badge-soft badge-success">
            <i className="icon-shield-check text-[9px]" />
            2FA On
          </span>
          <span className="text-[10.5px] u-color-text-tertiary ms-auto">
            2 teams · 6 permissions
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Link
            to={all_routes.chat}
            className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
          >
            <i className="icon-mail text-[12px]" />
            پیام
          </Link>
          <Link
            to={all_routes.userProfileDetail}
            className="header-icon-btn !size-8"
            aria-label="باز"
          >
            <i className="icon-arrow-up-right text-[12px]" />
          </Link>
        </div>
      </div>
      <div className="surface-card p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <Link
            to={all_routes.userProfileDetail}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src="assets/img/avatar/avatar-21.jpg"
              className="size-11 rounded-full shrink-0"
              alt="Renee Foster profile photo"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">Renee Foster</p>
              <p className="text-[11.5px] truncate u-color-text-tertiary">
                Customer Success Lead
              </p>
            </div>
          </Link>
          <span className="badge-soft badge-warning shrink-0">Away</span>
        </div>
        <div className="mt-3 pt-3 space-y-1 text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
          <p className="flex items-center gap-1.5 truncate">
            <i className="icon-mail text-[12px] shrink-0" />
            renee.foster@dreamserp.com
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-building-2 text-[12px] shrink-0" />
            Support · Toronto
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-clock text-[12px] shrink-0" />
            Active 1d ago
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
          <span className="badge-soft badge-neutral">عضو</span>
          <span className="badge-soft badge-warning">
            <i className="icon-shield-alert text-[9px]" />
            2FA Off
          </span>
          <span className="text-[10.5px] u-color-text-tertiary ms-auto">
            3 teams · 7 permissions
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Link
            to={all_routes.chat}
            className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
          >
            <i className="icon-mail text-[12px]" />
            پیام
          </Link>
          <Link
            to={all_routes.userProfileDetail}
            className="header-icon-btn !size-8"
            aria-label="باز"
          >
            <i className="icon-arrow-up-right text-[12px]" />
          </Link>
        </div>
      </div>
      <div className="surface-card p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <Link
            to={all_routes.userProfileDetail}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src="assets/img/avatar/avatar-14.jpg"
              className="size-11 rounded-full shrink-0"
              alt="Daniel Kim profile photo"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">Daniel Kim</p>
              <p className="text-[11.5px] truncate u-color-text-tertiary">
                Engineering Manager
              </p>
            </div>
          </Link>
          <span className="badge-soft badge-success shrink-0">فعال</span>
        </div>
        <div className="mt-3 pt-3 space-y-1 text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
          <p className="flex items-center gap-1.5 truncate">
            <i className="icon-mail text-[12px] shrink-0" />
            daniel.kim@dreamserp.com
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-building-2 text-[12px] shrink-0" />
            Engineering · Seattle
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-clock text-[12px] shrink-0" />
            Active 25m ago
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
          <span className="badge-soft badge-info">مدیر</span>
          <span className="badge-soft badge-success">
            <i className="icon-shield-check text-[9px]" />
            2FA On
          </span>
          <span className="text-[10.5px] u-color-text-tertiary ms-auto">
            6 teams · 14 permissions
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Link
            to={all_routes.chat}
            className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
          >
            <i className="icon-mail text-[12px]" />
            پیام
          </Link>
          <Link
            to={all_routes.userProfileDetail}
            className="header-icon-btn !size-8"
            aria-label="باز"
          >
            <i className="icon-arrow-up-right text-[12px]" />
          </Link>
        </div>
      </div>
      <div className="surface-card p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <Link
            to={all_routes.userProfileDetail}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src="assets/img/avatar/avatar-16.jpg"
              className="size-11 rounded-full shrink-0"
              alt="Layla Ahmadi profile photo"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">Layla Ahmadi</p>
              <p className="text-[11.5px] truncate u-color-text-tertiary">
                Marketing Ops
              </p>
            </div>
          </Link>
          <span className="badge-soft badge-neutral shrink-0">Invited</span>
        </div>
        <div className="mt-3 pt-3 space-y-1 text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
          <p className="flex items-center gap-1.5 truncate">
            <i className="icon-mail text-[12px] shrink-0" />
            layla.ahmadi@dreamserp.com
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-building-2 text-[12px] shrink-0" />
            Marketing · Berlin
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-clock text-[12px] shrink-0" />
            Invite pending
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
          <span className="badge-soft badge-neutral">عضو</span>
          <span className="badge-soft badge-neutral">
            <i className="icon-mail-check text-[9px]" />
            Sent 2d ago
          </span>
          <span className="text-[10.5px] u-color-text-tertiary ms-auto">
            1 team · not accepted
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <button
            type="button"
            className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
          >
            <i className="icon-refresh-ccw text-[12px]" />
            Resend Invite
          </button>
          <button
            type="button"
            className="header-icon-btn !size-8"
            title="Revoke invite"
            aria-label="بستن"
          >
            <i className="icon-x text-[12px]" />
          </button>
        </div>
      </div>
      <div className="surface-card p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <Link
            to={all_routes.userProfileDetail}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src="assets/img/avatar/avatar-18.jpg"
              className="size-11 rounded-full shrink-0"
              alt="Oscar Bennett profile photo"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">
                Oscar Bennett
              </p>
              <p className="text-[11.5px] truncate u-color-text-tertiary">
                IT Security Analyst
              </p>
            </div>
          </Link>
          <span className="badge-soft badge-success shrink-0">فعال</span>
        </div>
        <div className="mt-3 pt-3 space-y-1 text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
          <p className="flex items-center gap-1.5 truncate">
            <i className="icon-mail text-[12px] shrink-0" />
            oscar.bennett@dreamserp.com
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-building-2 text-[12px] shrink-0" />
            IT · Dublin
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-clock text-[12px] shrink-0" />
            Active 2h ago
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
          <span className="badge-soft badge-primary">مدیر</span>
          <span className="badge-soft badge-success">
            <i className="icon-shield-check text-[9px]" />
            2FA On
          </span>
          <span className="text-[10.5px] u-color-text-tertiary ms-auto">
            2 teams · 11 permissions
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Link
            to={all_routes.chat}
            className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
          >
            <i className="icon-mail text-[12px]" />
            پیام
          </Link>
          <Link
            to={all_routes.userProfileDetail}
            className="header-icon-btn !size-8"
            aria-label="باز"
          >
            <i className="icon-arrow-up-right text-[12px]" />
          </Link>
        </div>
      </div>
      <div className="surface-card p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <Link
            to={all_routes.userProfileDetail}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src="assets/img/avatar/avatar-09.jpg"
              className="size-11 rounded-full shrink-0"
              alt="Grace Liu profile photo"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">Grace Liu</p>
              <p className="text-[11.5px] truncate u-color-text-tertiary">
                Data Analyst
              </p>
            </div>
          </Link>
          <span className="badge-soft badge-danger shrink-0">Suspended</span>
        </div>
        <div className="mt-3 pt-3 space-y-1 text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
          <p className="flex items-center gap-1.5 truncate">
            <i className="icon-mail text-[12px] shrink-0" />
            grace.liu@dreamserp.com
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-building-2 text-[12px] shrink-0" />
            Analytics · Singapore
          </p>
          <p className="flex items-center gap-1.5">
            <i className="icon-clock text-[12px] shrink-0" />
            Suspended 4d ago
          </p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
          <span className="badge-soft badge-neutral">عضو</span>
          <span className="badge-soft badge-danger">
            <i className="icon-alert-triangle text-[9px]" />
            Policy violation
          </span>
          <span className="text-[10.5px] u-color-text-tertiary ms-auto">
            2 teams · access revoked
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <button
            type="button"
            className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
          >
            <i className="icon-rotate-ccw text-[12px]" />
            Reinstate
          </button>
          <Link
            to={all_routes.userProfileDetail}
            className="header-icon-btn !size-8"
            aria-label="باز"
          >
            <i className="icon-arrow-up-right text-[12px]" />
          </Link>
        </div>
      </div>
    </div>
  </main>
  {/* ============ Invite User Modal ============ */}
  <Modal
    open={inviteOpen}
    onClose={() => setInviteOpen(false)}
    dialogClassName="!max-w-[440px] p-5"
  >
  <div className="flex items-center justify-between mb-4">
    <h2 className="font-display font-bold text-[15px]">Invite Users</h2>
    <button
      type="button"
      className="header-icon-btn"
      onClick={() => setInviteOpen(false)}
      aria-label="بستن"
    >
      <i className="icon-x text-[16px]" />
    </button>
  </div>
  <div className="space-y-3.5">
    <div>
      <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
        Email Addresses
      </label>
      <textarea
        rows={4}
        placeholder="e.g. jordan@company.com, priya@company.com
or one per line"
        className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
        defaultValue=""
      />
      <p className="text-[10.5px] mt-1 u-color-text-tertiary">
        Separate multiple emails with a comma or newline.
      </p>
    </div>
    <div>
      <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="useraccess_userDirectory_1">
        Role
      </label>
      <Select
        inputId="useraccess_userDirectory_1"
        options={[
          { value: "Member", label: "Member" },
          { value: "Admin", label: "Admin" },
          { value: "Billing Manager", label: "Billing Manager" },
          { value: "Viewer", label: "Viewer" },
        ]}
        defaultValue="Member"
      />
    </div>
    <label className="flex items-center gap-2 text-[12px] font-medium cursor-pointer">
      <input
        type="checkbox"
        className="size-4 rounded u-accent-color-color-primary-600"
        defaultChecked
      />
      Send welcome email with setup instructions
    </label>
  </div>
  <div className="flex items-center gap-2 mt-5">
    <button
      type="button"
      className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
      onClick={() => setInviteOpen(false)}
    >
      انصراف
    </button>
    <button type="button" className="btn btn-primary !text-[12.5px] flex-1">
      <i className="icon-send text-[13px]" />
      Send Invites
    </button>
  </div>
  </Modal>
</>

  )
}

export default UserDirectory