import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import RoleModal from "./roleModal";
import { roles } from "./rolesData";
import type { Role } from "./rolesData";


const RoleBuilder = () => {
  const [role, setRole] = useState<Role | null>(null);

  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[19px]">Role Builder</h1>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">
        9 roles configured
      </p>
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <Link to={all_routes.roleMatrix} className="btn btn-outline !text-[12.5px]">
        <i className="icon-grid-3x3 text-[13px]" />
        Role Matrix
      </Link>
      <Link to={all_routes.roleAdd} className="btn btn-primary !text-[12.5px]">
        <i className="icon-plus text-[13px]" />
        Create Role
      </Link>
    </div>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    <button
      type="button"
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow"
      onClick={() => setRole(roles[0])}
    >
      <span className="flex items-start justify-between">
        <span className="icon-chip is-primary size-9">
          <i className="icon-user-cog text-[16px]" />
        </span>
        <span className="badge-soft badge-neutral">System</span>
      </span>
      <span className="block text-[13px] font-semibold mt-3">
        Finance Manager
      </span>
      <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
        4 users assigned · 9 permissions
      </span>
      <span className="block text-[11px] mt-2 truncate u-color-text-tertiary">
        Approve Invoices, Manage Billing, Export Data
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="flex items-center -space-x-2">
          <img
            src="assets/img/avatar/avatar-05.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Finance Manager role member avatar"
          />
          <img
            src="assets/img/avatar/avatar-12.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Finance Manager role member avatar"
          />
          <span className="size-6 rounded-full grid place-items-center text-[9px] font-semibold border-2 u-border-color-surface-base u-background-surface-sunken">
            +2
          </span>
        </span>
        <span className="text-[10.5px] u-color-text-tertiary">
          Edited 6d ago
        </span>
      </span>
    </button>
    <button
      type="button"
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow"
      onClick={() => setRole(roles[1])}
    >
      <span className="flex items-start justify-between">
        <span className="icon-chip is-info size-9">
          <i className="icon-user-cog text-[16px]" />
        </span>
        <span className="badge-soft badge-neutral">System</span>
      </span>
      <span className="block text-[13px] font-semibold mt-3">
        Product Admin
      </span>
      <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
        12 users assigned · 14 permissions
      </span>
      <span className="block text-[11px] mt-2 truncate u-color-text-tertiary">
        Manage Products, Deploy Code, View Reports
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="flex items-center -space-x-2">
          <img
            src="assets/img/avatar/avatar-03.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Product Admin role member avatar"
          />
          <img
            src="assets/img/avatar/avatar-08.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Product Admin role member avatar"
          />
          <span className="size-6 rounded-full grid place-items-center text-[9px] font-semibold border-2 u-border-color-surface-base u-background-surface-sunken">
            +10
          </span>
        </span>
        <span className="text-[10.5px] u-color-text-tertiary">
          Edited 2d ago
        </span>
      </span>
    </button>
    <button
      type="button"
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow"
      onClick={() => setRole(roles[2])}
    >
      <span className="flex items-start justify-between">
        <span className="icon-chip is-accent size-9">
          <i className="icon-user-cog text-[16px]" />
        </span>
        <span className="badge-soft badge-primary">سفارشی</span>
      </span>
      <span className="block text-[13px] font-semibold mt-3">
        Sales Director
      </span>
      <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
        7 users assigned · 11 permissions
      </span>
      <span className="block text-[11px] mt-2 truncate u-color-text-tertiary">
        Manage Deals, View Reports, Export Data
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="flex items-center -space-x-2">
          <img
            src="assets/img/avatar/avatar-16.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Sales Director role member avatar"
          />
          <img
            src="assets/img/avatar/avatar-21.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Sales Director role member avatar"
          />
          <span className="size-6 rounded-full grid place-items-center text-[9px] font-semibold border-2 u-border-color-surface-base u-background-surface-sunken">
            +5
          </span>
        </span>
        <span className="text-[10.5px] u-color-text-tertiary">
          Edited 1w ago
        </span>
      </span>
    </button>
    <button
      type="button"
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow"
      onClick={() => setRole(roles[3])}
    >
      <span className="flex items-start justify-between">
        <span className="icon-chip is-warning size-9">
          <i className="icon-user-cog text-[16px]" />
        </span>
        <span className="badge-soft badge-primary">سفارشی</span>
      </span>
      <span className="block text-[13px] font-semibold mt-3">
        HR Business Partner
      </span>
      <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
        5 users assigned · 8 permissions
      </span>
      <span className="block text-[11px] mt-2 truncate u-color-text-tertiary">
        Manage Users, Manage Payroll
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="flex items-center -space-x-2">
          <img
            src="assets/img/avatar/avatar-12.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="HR Business Partner role member avatar"
          />
          <img
            src="assets/img/avatar/avatar-19.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="HR Business Partner role member avatar"
          />
          <span className="size-6 rounded-full grid place-items-center text-[9px] font-semibold border-2 u-border-color-surface-base u-background-surface-sunken">
            +3
          </span>
        </span>
        <span className="text-[10.5px] u-color-text-tertiary">
          Edited 4d ago
        </span>
      </span>
    </button>
    <button
      type="button"
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow"
      onClick={() => setRole(roles[4])}
    >
      <span className="flex items-start justify-between">
        <span className="icon-chip is-success size-9">
          <i className="icon-user-cog text-[16px]" />
        </span>
        <span className="badge-soft badge-primary">سفارشی</span>
      </span>
      <span className="block text-[13px] font-semibold mt-3">Support Lead</span>
      <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
        9 users assigned · 7 permissions
      </span>
      <span className="block text-[11px] mt-2 truncate u-color-text-tertiary">
        Manage Support Tickets, View Reports
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="flex items-center -space-x-2">
          <img
            src="assets/img/avatar/avatar-09.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Support Lead role member avatar"
          />
          <img
            src="assets/img/avatar/avatar-14.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Support Lead role member avatar"
          />
          <span className="size-6 rounded-full grid place-items-center text-[9px] font-semibold border-2 u-border-color-surface-base u-background-surface-sunken">
            +7
          </span>
        </span>
        <span className="text-[10.5px] u-color-text-tertiary">
          Edited 3d ago
        </span>
      </span>
    </button>
    <button
      type="button"
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow"
      onClick={() => setRole(roles[5])}
    >
      <span className="flex items-start justify-between">
        <span className="icon-chip is-danger size-9">
          <i className="icon-user-cog text-[16px]" />
        </span>
        <span className="badge-soft badge-primary">سفارشی</span>
      </span>
      <span className="block text-[13px] font-semibold mt-3">
        Engineering Manager
      </span>
      <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
        6 users assigned · 13 permissions
      </span>
      <span className="block text-[11px] mt-2 truncate u-color-text-tertiary">
        Deploy Code, Manage Products, Export Data
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="flex items-center -space-x-2">
          <img
            src="assets/img/avatar/avatar-18.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Engineering Manager role member avatar"
          />
          <img
            src="assets/img/avatar/avatar-20.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Engineering Manager role member avatar"
          />
          <span className="size-6 rounded-full grid place-items-center text-[9px] font-semibold border-2 u-border-color-surface-base u-background-surface-sunken">
            +4
          </span>
        </span>
        <span className="text-[10.5px] u-color-text-tertiary">
          Edited 5d ago
        </span>
      </span>
    </button>
    <button
      type="button"
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow"
      onClick={() => setRole(roles[6])}
    >
      <span className="flex items-start justify-between">
        <span className="icon-chip is-primary size-9">
          <i className="icon-user-cog text-[16px]" />
        </span>
        <span className="badge-soft badge-primary">سفارشی</span>
      </span>
      <span className="block text-[13px] font-semibold mt-3">
        Marketing Ops
      </span>
      <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
        4 users assigned · 6 permissions
      </span>
      <span className="block text-[11px] mt-2 truncate u-color-text-tertiary">
        Edit Campaigns, View Reports
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="flex items-center -space-x-2">
          <img
            src="assets/img/avatar/avatar-16.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Marketing Ops role member avatar"
          />
          <img
            src="assets/img/avatar/avatar-02.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Marketing Ops role member avatar"
          />
          <span className="size-6 rounded-full grid place-items-center text-[9px] font-semibold border-2 u-border-color-surface-base u-background-surface-sunken">
            +2
          </span>
        </span>
        <span className="text-[10.5px] u-color-text-tertiary">
          Edited 2w ago
        </span>
      </span>
    </button>
    <button
      type="button"
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow"
      onClick={() => setRole(roles[7])}
    >
      <span className="flex items-start justify-between">
        <span className="grid place-items-center size-9 rounded-lg u-background-surface-sunken_color-text-tertiary">
          <i className="icon-eye text-[16px]" />
        </span>
        <span className="badge-soft badge-neutral">System</span>
      </span>
      <span className="block text-[13px] font-semibold mt-3">
        Viewer (Read-only)
      </span>
      <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
        39 users assigned · 1 permission
      </span>
      <span className="block text-[11px] mt-2 truncate u-color-text-tertiary">
        View Reports only
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="flex items-center -space-x-2">
          <img
            src="assets/img/avatar/avatar-04.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Viewer role member avatar"
          />
          <img
            src="assets/img/avatar/avatar-11.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Viewer role member avatar"
          />
          <span className="size-6 rounded-full grid place-items-center text-[9px] font-semibold border-2 u-border-color-surface-base u-background-surface-sunken">
            +37
          </span>
        </span>
        <span className="text-[10.5px] u-color-text-tertiary">
          Edited 3mo ago
        </span>
      </span>
    </button>
    <button
      type="button"
      className="surface-card p-4 block w-full text-start hover:shadow-md transition-shadow"
      onClick={() => setRole(roles[8])}
    >
      <span className="flex items-start justify-between">
        <span className="icon-chip is-info size-9">
          <i className="icon-user-cog text-[16px]" />
        </span>
        <span className="badge-soft badge-primary">سفارشی</span>
      </span>
      <span className="block text-[13px] font-semibold mt-3">
        Warehouse Supervisor
      </span>
      <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
        8 users assigned · 5 permissions
      </span>
      <span className="block text-[11px] mt-2 truncate u-color-text-tertiary">
        Manage Inventory, Approve Transfers
      </span>
      <span className="flex items-center justify-between mt-3 pt-3 u-border-top-1px-solid-border-subtle">
        <span className="flex items-center -space-x-2">
          <img
            src="assets/img/avatar/avatar-06.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Warehouse Supervisor role member avatar"
          />
          <img
            src="assets/img/avatar/avatar-13.jpg"
            className="size-6 rounded-full border-2 u-border-color-surface-base"
            alt="Warehouse Supervisor role member avatar"
          />
          <span className="size-6 rounded-full grid place-items-center text-[9px] font-semibold border-2 u-border-color-surface-base u-background-surface-sunken">
            +6
          </span>
        </span>
        <span className="text-[10.5px] u-color-text-tertiary">
          Edited 8d ago
        </span>
      </span>
    </button>
  </div>
</main>
      <RoleModal role={role} onClose={() => setRole(null)} />
</>
  )
}

export default RoleBuilder