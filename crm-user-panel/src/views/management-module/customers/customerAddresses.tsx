import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const CustomerAddresses = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.customerProfile}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Addresses</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Diane Whitfield
              </p>
            </div>
          </div>
          <Link
            to={all_routes.addressAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Address
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="surface-card p-4">
            <div className="flex items-center justify-between">
              <span className="badge-soft badge-primary">خانه</span>
              <span className="badge-soft badge-success">پیش‌فرض</span>
            </div>
            <p className="text-[12.5px] mt-2">
              142 Market Street
              <br />
              San Francisco, CA 94103
            </p>
          </div>
          <div className="surface-card p-4">
            <span className="badge-soft badge-neutral">Work</span>
            <p className="text-[12.5px] mt-2">
              88 Bishopsgate
              <br />
              London, EC2N 4AJ
            </p>
          </div>
        </div>
      </main>
    </>
  );
};

export default CustomerAddresses;
