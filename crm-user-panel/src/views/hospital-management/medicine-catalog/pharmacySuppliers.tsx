import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { SUPPLIER_ROWS } from "./pharmacySuppliersData";

const PharmacySuppliers = () => {
  return (
    <>
      <Breadcrumb title="تأمین‌کنندگان" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.medicineCatalog} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">تأمین‌کنندگان</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Pharmaceutical distributors on record
              </p>
            </div>
          </div>
          <Link to={all_routes.pharmacySupplierAdd} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            Add Supplier
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SUPPLIER_ROWS.map((supplier) => (
            <div key={supplier.name} className="surface-card p-4">
              <div className="flex items-center gap-3">
                <span className={`icon-chip ${supplier.chipVariant} size-10`}>
                  <i className={`${supplier.iconClass} text-[17px]`} />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">{supplier.name}</p>
                  <p className="text-[11.5px] u-color-text-tertiary">{supplier.leadTime}</p>
                </div>
              </div>
              <span className={`badge-soft ${supplier.tierBadgeClass} mt-3 inline-block`}>{supplier.tier}</span>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default PharmacySuppliers;
