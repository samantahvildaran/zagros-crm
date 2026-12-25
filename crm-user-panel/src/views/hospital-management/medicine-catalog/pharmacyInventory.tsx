import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { INVENTORY_ROWS } from "./pharmacyInventoryData";

const PharmacyInventory = () => {
  return (
    <>
      <Breadcrumb title="موجودی" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.medicineCatalog} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">موجودی</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Stock levels across the pharmacy
              </p>
            </div>
          </div>
          <Link to={all_routes.medicineBatches} className="btn btn-outline !text-[12.5px]">
            <i className="icon-layers text-[13px]" />
            Batches
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="surface-card p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] u-color-text-tertiary">Total SKUs</p>
              <p className="text-[19px] font-bold mt-1">1,240</p>
            </div>
            <span className="badge-soft badge-success !text-[10px] shrink-0">
              <i className="icon-arrow-up-right text-[9px]" />
              3.4%
            </span>
          </div>
          <div className="surface-card p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] u-color-text-tertiary">موجودی کم</p>
              <p className="text-[19px] font-bold mt-1 u-color-color-warning-600">18</p>
            </div>
            <span className="badge-soft badge-warning !text-[10px] shrink-0">
              <i className="icon-arrow-up-right text-[9px]" />
              5 new
            </span>
          </div>
          <div className="surface-card p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] u-color-text-tertiary">Expiring Soon</p>
              <p className="text-[19px] font-bold mt-1 u-color-color-danger-600">6</p>
            </div>
            <span className="badge-soft badge-danger !text-[10px] shrink-0">
              <i className="icon-arrow-up-right text-[9px]" />
              2 wk
            </span>
          </div>
          <div className="surface-card p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] u-color-text-tertiary">Total Value</p>
              <p className="text-[19px] font-bold mt-1">$284,600</p>
            </div>
            <span className="badge-soft badge-success !text-[10px] shrink-0">
              <i className="icon-arrow-up-right text-[9px]" />
              7.8%
            </span>
          </div>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[700px]">
              <thead>
                <tr>
                  <th scope="col">Medicine</th>
                  <th scope="col">Current Stock</th>
                  <th scope="col">Reorder Level</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {INVENTORY_ROWS.map((row) => (
                  <tr key={row.medicine}>
                    <td className="font-semibold">{row.medicine}</td>
                    <td>{row.currentStock}</td>
                    <td>{row.reorderLevel}</td>
                    <td>
                      <span className={`badge-soft ${row.status === "Healthy" ? "badge-success" : "badge-danger"}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
};

export default PharmacyInventory;
