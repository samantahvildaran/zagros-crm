import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { ACCOUNT_STATEMENTS } from "./accountStatementsData";

const AccountStatements = () => {
  return (
    <>
      <Breadcrumb title="صورتحساب‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.bankWorkspace} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">صورتحساب‌ها</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">Operating Account · ···· 4821</p>
            </div>
          </div>
          <Select
            options={[
              { value: "2026", label: "2026" },
              { value: "2025", label: "2025" },
            ]}
            defaultValue="2026"
          />
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="divide-y divide-[var(--border-subtle)]">
            {ACCOUNT_STATEMENTS.map((statement) => (
              <div key={statement.id} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <span className="icon-chip is-danger size-9">
                    <i className="icon-file-text text-[16px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">{statement.title}</p>
                    <p className="text-[11px] text-tertiary">{statement.period}</p>
                  </div>
                </div>
                {statement.status === "preview" ? (
                  <span className="badge-soft badge-neutral">پیش‌نمایش</span>
                ) : (
                  <button type="button" className="header-icon-btn !size-8" aria-label="دانلود">
                    <i className="icon-download text-[13px]" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default AccountStatements;
