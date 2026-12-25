import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { DIRECTORY_ACCOUNTS } from "./accountDirectoryData";

const AccountDirectory = () => {
  return (
    <>
      <Breadcrumb title="Account Directory" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.bankWorkspace} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Account Directory</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">6 accounts across 3 banking partners</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DIRECTORY_ACCOUNTS.map((account) => (
            <Link
              key={account.id}
              to={all_routes.bankWorkspace}
              className={`surface-card p-5 block hover:shadow-md transition-shadow ${account.cardAccentClassName}`}
            >
              {account.frozen ? (
                <div className="flex items-center justify-between">
                  <p className={account.nameClassName}>{account.name}</p>
                  <span className="badge-soft badge-neutral">
                    <i className="icon-snowflake text-[9px] me-1" />
                    مسدود
                  </span>
                </div>
              ) : (
                <p className={account.nameClassName}>{account.name}</p>
              )}
              <p className={account.descriptionClassName}>
                {account.bank} · {account.numberLabel}
              </p>
              <p className="font-display font-bold text-[20px] mt-3">{account.balanceDisplay}</p>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
};

export default AccountDirectory;
