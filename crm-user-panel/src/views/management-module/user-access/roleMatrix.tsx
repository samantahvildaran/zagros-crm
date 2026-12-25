import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
const RoleMatrix = () => {
  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex items-center gap-3">
    <Link to={all_routes.roleBuilder} className="header-icon-btn" aria-label="بازگشت">
      <i className="icon-arrow-left text-[15px]" />
    </Link>
    <div>
      <h1 className="font-display font-bold text-[19px]">Role Matrix</h1>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">
        Compare permissions across roles
      </p>
    </div>
  </div>
  <div className="surface-card p-4 overflow-x-auto scroll-thin">
    <table className="w-full text-[12px] min-w-[980px]">
      <thead>
        <tr>
          <th className="p-2 text-start" scope="col" />
          <th className="p-2 text-center" scope="col">
            Finance Manager
          </th>
          <th className="p-2 text-center" scope="col">
            Product Admin
          </th>
          <th className="p-2 text-center" scope="col">
            Sales Director
          </th>
          <th className="p-2 text-center" scope="col">
            HR Business Partner
          </th>
          <th className="p-2 text-center" scope="col">
            Support Lead
          </th>
          <th className="p-2 text-center" scope="col">
            Engineering Manager
          </th>
          <th className="p-2 text-center" scope="col">
            Marketing Ops
          </th>
          <th className="p-2 text-center" scope="col">
            Viewer
          </th>
        </tr>
      </thead>
      <tbody>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">Approve Invoices</td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
        </tr>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">Manage Billing</td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
        </tr>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">Manage Products</td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
        </tr>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">Deploy Code</td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
        </tr>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">Manage Deals</td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
        </tr>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">Manage Users</td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
        </tr>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">Manage Payroll</td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
        </tr>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">Manage Support Tickets</td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
        </tr>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">Edit Campaigns</td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
        </tr>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">Export Data</td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-x text-[13px] u-color-text-tertiary" />
          </td>
        </tr>
        <tr className="u-border-top-1px-solid-border-subtle">
          <td className="p-2 font-semibold">View Reports</td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
          <td className="p-2 text-center">
            <i className="icon-check text-[13px] u-color-color-success-600" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</main>
</>
  )
}

export default RoleMatrix