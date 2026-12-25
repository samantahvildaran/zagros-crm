import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { LINK_TYPES } from "./backlinksData";

const TYPE_OPTIONS = LINK_TYPES.map((value) => ({ value, label: value }));
const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary";

const BacklinkAdd = () => (
  <>
    <Breadcrumb title="Add Backlink" />
    <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
      <div className="flex items-center gap-3 mb-4">
        <Link
          to={all_routes.backlinksList}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">Add Backlink</h1>
          <p className="text-[12px] mt-0.5 text-tertiary">
            Manually record a backlink to monitor
          </p>
        </div>
      </div>

      <form className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">Link Info</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className={LABEL} htmlFor="backlinkSource">
                Source URL
              </label>
              <input
                type="text"
                id="backlinkSource"
                placeholder="https://example.com/article"
                className="w-full field-control"
              />
            </div>
            <div className="sm:col-span-2">
              <label className={LABEL} htmlFor="backlinkTarget">
                Target URL
              </label>
              <input
                type="text"
                id="backlinkTarget"
                placeholder="/templates/admin-dashboard"
                className="w-full field-control"
              />
            </div>
            <div>
              <label className={LABEL} htmlFor="backlinkAnchor">
                Anchor Text
              </label>
              <input
                type="text"
                id="backlinkAnchor"
                placeholder="best admin templates"
                className="w-full field-control"
              />
            </div>
            <div>
              <label className={LABEL} htmlFor="backlinkType">
                Link Type
              </label>
              <Select
                inputId="backlinkType"
                options={TYPE_OPTIONS}
                defaultValue="Dofollow"
              />
            </div>
          </div>
        </div>

        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">Monitoring</h2>
          <div className="flex items-center justify-between p-3 rounded-lg bg-sunken">
            <span className="text-[12.5px] font-medium">
              Alert me if this link is removed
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
          to={all_routes.backlinksList}
          className="btn btn-outline !text-[12.5px] order-last ms-auto"
        >
          انصراف
        </Link>
        <button type="button" className="btn btn-primary !text-[12.5px]">
          <i className="icon-plus text-[13px]" />
          Add Backlink
        </button>
      </div>
    </div>
  </>
);

export default BacklinkAdd;
