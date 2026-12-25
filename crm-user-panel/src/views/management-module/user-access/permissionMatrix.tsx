import { useState } from "react";
import Modal from "../../../components/modal/Modal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const PermissionMatrix = () => {
  const [moduleOpen, setModuleOpen] = useState(false);
  const [apiOpen, setApiOpen] = useState(false);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[21px]">
              Permission Matrix
            </h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Fine-grained permission control across 6 roles · 18 modules
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setModuleOpen(true)}
            >
              <i className="icon-layout-grid text-[13px]" />
              Module Access
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setApiOpen(true)}
            >
              <i className="icon-key text-[13px]" />
              API Access
            </button>
            <Link
              to={all_routes.featureFlags}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-flag text-[13px]" />
              Feature Flags
            </Link>
          </div>
        </div>
        {/* ============ KPI Cards ============ */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="surface-card is-interactive p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-primary size-9">
                <i className="icon-shield text-[16px]" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">6</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">نقش‌ها</p>
          </div>
          <div className="surface-card is-interactive p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-info size-9">
                <i className="icon-layout-grid text-[16px]" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              18
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">Modules</p>
          </div>
          <div className="surface-card is-interactive p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-success size-9">
                <i className="icon-users text-[16px]" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              64
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Users Assigned
            </p>
          </div>
          <div className="surface-card is-interactive p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-accent size-9">
                <i className="icon-history text-[16px]" />
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">3</p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Changes This Week
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Permission Table ============ */}
          <div className="surface-card !p-0 overflow-hidden xl:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2.5 p-4 pb-0">
              <h2 className="font-display font-bold text-[15px]">
                Permissions · Admin Role
              </h2>
              <Select
                inputId="useraccess_permissionMatrix_1"
                options={[
                  { value: "Admin", label: "Admin" },
                  { value: "Manager", label: "Manager" },
                  { value: "Accountant", label: "Accountant" },
                  { value: "Sales Rep", label: "Sales Rep" },
                  { value: "Support Agent", label: "Support Agent" },
                  { value: "Viewer", label: "Viewer" },
                ]}
                defaultValue="Admin"
              />
            </div>
            <div className="overflow-x-auto scroll-thin p-4">
              <table className="w-full text-[12px] min-w-[700px]">
                <thead>
                  <tr>
                    <th className="p-2 text-start" scope="col">
                      Module
                    </th>
                    <th className="p-2 text-center" scope="col">
                      مشاهده
                    </th>
                    <th className="p-2 text-center" scope="col">
                      Create
                    </th>
                    <th className="p-2 text-center" scope="col">
                      ویرایش
                    </th>
                    <th className="p-2 text-center" scope="col">
                      حذف
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="p-2 font-semibold">فاکتورها</td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="p-2 font-semibold">محصولات</td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="p-2 font-semibold">مشتریان</td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="p-2 font-semibold">سفارش‌ها</td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="p-2 font-semibold">گزارش‌ها</td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="p-2 font-semibold">پرداخت‌ها</td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="p-2 font-semibold">کارکنان</td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="p-2 font-semibold">حقوق و دستمزد</td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="p-2 font-semibold">تنظیمات</td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                  </tr>
                  <tr className="u-border-top-1px-solid-border-subtle">
                    <td className="p-2 font-semibold">API Keys</td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <input
                        type="checkbox"
                        className="size-4 rounded u-accent-color-color-primary-600"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-end gap-2 p-4 border-t u-border-color-border-subtle">
              <button type="button" className="btn btn-outline !text-[12.5px]">
                بازنشانی
              </button>
              <button type="button" className="btn btn-primary !text-[12.5px]">
                <i className="icon-check text-[13px]" />
                ذخیره تغییرات
              </button>
            </div>
          </div>
          {/* ============ Sidebar ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Roles Overview
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-shield text-[13px] u-color-text-tertiary" />
                    مدیر
                  </span>
                  <span className="text-[11.5px] u-color-text-tertiary">
                    4 users
                  </span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-shield text-[13px] u-color-text-tertiary" />
                    مدیر
                  </span>
                  <span className="text-[11.5px] u-color-text-tertiary">
                    9 users
                  </span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-shield text-[13px] u-color-text-tertiary" />
                    Accountant
                  </span>
                  <span className="text-[11.5px] u-color-text-tertiary">
                    6 users
                  </span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-shield text-[13px] u-color-text-tertiary" />
                    Sales Rep
                  </span>
                  <span className="text-[11.5px] u-color-text-tertiary">
                    22 users
                  </span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-shield text-[13px] u-color-text-tertiary" />
                    Support Agent
                  </span>
                  <span className="text-[11.5px] u-color-text-tertiary">
                    14 users
                  </span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-shield text-[13px] u-color-text-tertiary" />
                    Viewer
                  </span>
                  <span className="text-[11.5px] u-color-text-tertiary">
                    9 users
                  </span>
                </div>
              </div>
            </div>
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-5 pb-3.5">
                <h2 className="font-display font-bold text-[14px]">
                  Recent Permission Changes
                </h2>
                <Link
                  to={all_routes.auditLogReport}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  View Full Log
                </Link>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-start gap-3 px-5 py-3">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 mt-0.5 badge-solid-success">
                    <i className="icon-shield-plus text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center flex-wrap gap-1.5">
                      <span className="badge-soft badge-neutral !text-[10.5px]">
                        مدیر
                      </span>
                      <i className="icon-arrow-right text-[10px] u-color-text-tertiary" />
                      <span className="badge-soft badge-success !text-[10.5px]">
                        <i className="icon-plus text-[8px]" />
                        حذف
                      </span>
                      <span className="text-[11.5px] u-color-text-tertiary">
                        on Orders
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <img
                        src="assets/img/avatar/avatar-05.jpg"
                        className="size-4 rounded-full"
                        alt="Aisha Rahman avatar"
                      />
                      <p className="text-[11px] u-color-text-tertiary">
                        Aisha Rahman · Today, 10:12 AM
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 px-5 py-3">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 mt-0.5 badge-solid-danger">
                    <i className="icon-shield-minus text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center flex-wrap gap-1.5">
                      <span className="badge-soft badge-neutral !text-[10.5px]">
                        Sales Rep
                      </span>
                      <i className="icon-arrow-right text-[10px] u-color-text-tertiary" />
                      <span className="badge-soft badge-danger !text-[10.5px] u-text-decoration-line-through">
                        ویرایش
                      </span>
                      <span className="text-[11.5px] u-color-text-tertiary">
                        on Payments
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <img
                        src="assets/img/avatar/avatar-16.jpg"
                        className="size-4 rounded-full"
                        alt="Owen Ng avatar"
                      />
                      <p className="text-[11px] u-color-text-tertiary">
                        Owen Ng · Yesterday, 4:40 PM
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 px-5 py-3">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 mt-0.5 badge-solid-primary">
                    <i className="icon-sparkles text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center flex-wrap gap-1.5">
                      <span className="text-[12px]">New role</span>
                      <span className="badge-soft badge-primary !text-[10.5px]">
                        Support Agent
                      </span>
                      <span className="text-[11.5px] u-color-text-tertiary">
                        created
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <img
                        src="assets/img/avatar/avatar-14.jpg"
                        className="size-4 rounded-full"
                        alt="James Miller avatar"
                      />
                      <p className="text-[11px] u-color-text-tertiary">
                        James Miller · 3 days ago
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 px-5 py-3">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 mt-0.5 badge-solid-success">
                    <i className="icon-shield-plus text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center flex-wrap gap-1.5">
                      <span className="badge-soft badge-neutral !text-[10.5px]">
                        Support Lead
                      </span>
                      <i className="icon-arrow-right text-[10px] u-color-text-tertiary" />
                      <span className="badge-soft badge-success !text-[10.5px]">
                        <i className="icon-plus text-[8px]" />
                        خروجی
                      </span>
                      <span className="text-[11.5px] u-color-text-tertiary">
                        on Tickets
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <img
                        src="assets/img/avatar/avatar-09.jpg"
                        className="size-4 rounded-full"
                        alt="Aisha Rahman avatar"
                      />
                      <p className="text-[11px] u-color-text-tertiary">
                        4 days ago · by Aisha Rahman
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* ============ Module Access Modal ============ */}
      <Modal
        open={moduleOpen}
        onClose={() => setModuleOpen(false)}
        dialogClassName="!max-w-[480px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
      >
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-display font-bold text-[15px]">
          Module Access
        </h2>
        <button
          type="button"
          className="header-icon-btn"
          onClick={() => setModuleOpen(false)}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <p className="text-[12px] mb-4 u-color-text-tertiary">
        Enable or disable entire modules per role
      </p>
      <div className="space-y-2">
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">مالی</span>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">Invoicing</span>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">حقوق و دستمزد</span>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">CRM &amp; Deals</span>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">موجودی</span>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">
            HR &amp; Attendance
          </span>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">تیکت‌های پشتیبانی</span>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">
            تحلیل رمزارز
          </span>
          <label className="toggle-switch">
            <input type="checkbox" />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
          <span className="text-[12.5px] font-medium">تحلیل سئو</span>
          <label className="toggle-switch">
            <input type="checkbox" />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={() => setModuleOpen(false)}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
        >
          <i className="icon-check text-[13px]" />
          ذخیره تغییرات
        </button>
      </div>
      </Modal>
      {/* ============ API Access Modal ============ */}
      <Modal
        open={apiOpen}
        onClose={() => setApiOpen(false)}
        dialogClassName="!max-w-[480px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
      >
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-display font-bold text-[15px]">API Access</h2>
        <button
          type="button"
          className="header-icon-btn"
          onClick={() => setModuleOpen(false)}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <p className="text-[12px] mb-4 u-color-text-tertiary">
        Scoped API access by role
      </p>
      <div className="space-y-3">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            فاکتورها
          </p>
          <div className="flex flex-wrap gap-1.5">
            <span className="badge-soft badge-success">read:invoices</span>
            <span className="badge-soft badge-success">write:invoices</span>
          </div>
        </div>
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            محصولات
          </p>
          <div className="flex flex-wrap gap-1.5">
            <span className="badge-soft badge-neutral">read:products</span>
          </div>
        </div>
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            مشتریان
          </p>
          <div className="flex flex-wrap gap-1.5">
            <span className="badge-soft badge-success">read:customers</span>
            <span className="badge-soft badge-success">
              write:customers
            </span>
          </div>
        </div>
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            پرداخت‌ها
          </p>
          <div className="flex flex-wrap gap-1.5">
            <span className="badge-soft badge-neutral">read:payments</span>
          </div>
        </div>
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            حقوق و دستمزد
          </p>
          <div className="flex flex-wrap gap-1.5">
            <span className="badge-soft badge-danger">no access</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1"
          onClick={() => setModuleOpen(false)}
        >
          بستن
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
        >
          <i className="icon-key text-[13px]" />
          Manage API Keys
        </button>
      </div>
      </Modal>
    </>
  );
};

export default PermissionMatrix;
