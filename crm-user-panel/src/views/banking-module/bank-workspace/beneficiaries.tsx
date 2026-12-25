import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const Beneficiaries = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.bankWorkspace}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Beneficiaries
              </h1>
              <p className="text-[12px] mt-0.5 text-tertiary">
                18 saved payees
              </p>
            </div>
          </div>
          <Link
            to={all_routes.beneficiaryAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Beneficiary
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="surface-card p-4">
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center size-9 rounded-lg font-bold text-[12px] bg-primary-soft">
                NS
              </span>
              <div className="flex-1">
                <p className="text-[12.5px] font-semibold">
                  Northstar Supplies
                </p>
                <p className="text-[11px] text-tertiary">···· 7719</p>
              </div>
            </div>
            <Link
              to={all_routes.transferCenter}
              className="btn btn-outline !text-[11.5px] !py-1.5 mt-3 w-full justify-center"
            >
              Send Payment
            </Link>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center size-9 rounded-lg font-bold text-[12px] u-background-color-info-100_color-color-info-700">
                AW
              </span>
              <div className="flex-1">
                <p className="text-[12.5px] font-semibold">AWS Web Services</p>
                <p className="text-[11px] text-tertiary">···· 4402</p>
              </div>
            </div>
            <Link
              to={all_routes.transferCenter}
              className="btn btn-outline !text-[11.5px] !py-1.5 mt-3 w-full justify-center"
            >
              Send Payment
            </Link>
          </div>
          <div className="surface-card p-4">
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center size-9 rounded-lg font-bold text-[12px] u-background-color-success-100_color-color-success-700">
                PY
              </span>
              <div className="flex-1">
                <p className="text-[12.5px] font-semibold">
                  Payroll Provider (Gusto)
                </p>
                <p className="text-[11px] text-tertiary">···· 9021</p>
              </div>
            </div>
            <Link
              to={all_routes.transferCenter}
              className="btn btn-outline !text-[11.5px] !py-1.5 mt-3 w-full justify-center"
            >
              Send Payment
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};

export default Beneficiaries;
