import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { AUDIT_CHECKS, AUDIT_DOMAINS, CRAWL_DEPTHS } from "./siteAuditsData";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary";
const toOptions = (values: string[]) =>
  values.map((value) => ({ value, label: value }));

const RunAudit = () => (
  <>
    <Breadcrumb title="اجرای ممیزی جدید" />
    <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
      <div className="flex items-center gap-3 mb-4">
        <Link
          to={all_routes.siteAuditsList}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">اجرای ممیزی جدید</h1>
          <p className="text-[12px] mt-0.5 text-tertiary">
            Crawl a domain and generate a technical SEO report
          </p>
        </div>
      </div>

      <form className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Audit Target
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className={LABEL} htmlFor="auditDomain">
                دامنه
              </label>
              <Select
                inputId="auditDomain"
                options={toOptions(AUDIT_DOMAINS)}
                defaultValue={AUDIT_DOMAINS[0]}
              />
            </div>
            <div>
              <label className={LABEL} htmlFor="auditCrawlDepth">
                Crawl Depth
              </label>
              <Select
                inputId="auditCrawlDepth"
                options={toOptions(CRAWL_DEPTHS)}
                defaultValue={CRAWL_DEPTHS[0]}
              />
            </div>
            <div>
              <label className={LABEL} htmlFor="auditMaxPages">
                Max Pages
              </label>
              <input
                type="number"
                id="auditMaxPages"
                defaultValue={500}
                className="w-full field-control"
              />
            </div>
          </div>
        </div>

        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Checks to Run
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {AUDIT_CHECKS.map((check) => (
              <label
                key={check.label}
                className="flex items-center gap-2 text-[12.5px]"
              >
                <input
                  type="checkbox"
                  defaultChecked={check.defaultOn}
                  className="size-4 rounded accent-primary"
                />
                {check.label}
              </label>
            ))}
          </div>
        </div>

        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">زمان‌بندی</h2>
          <div className="flex items-center justify-between p-3 rounded-lg bg-sunken">
            <span className="text-[12.5px] font-medium">
              Repeat this audit weekly
            </span>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="toggle-track" />
              <span className="toggle-thumb" />
            </label>
          </div>
        </div>
      </form>
    </main>

    <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
      <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
        <Link
          to={all_routes.siteAuditsList}
          className="btn btn-outline !text-[12.5px] order-last ms-auto"
        >
          انصراف
        </Link>
        <button type="button" className="btn btn-primary !text-[12.5px]">
          <i className="icon-play text-[13px]" />
          Start Audit
        </button>
      </div>
    </div>
  </>
);

export default RunAudit;
