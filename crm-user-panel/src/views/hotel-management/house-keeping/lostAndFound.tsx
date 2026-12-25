import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { LOST_FOUND_ITEMS, LOST_FOUND_STATUS_BADGE } from "./lostFoundData";

const LostAndFound = () => (
  <>
    <Breadcrumb title="Lost & Found" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.housekeepingTaskBoard}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Lost &amp; Found</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Items reported by housekeeping
            </p>
          </div>
        </div>
        <Link
          to={all_routes.lostFoundItemAdd}
          className="btn btn-primary !text-[12.5px]"
        >
          <i className="icon-plus text-[13px]" />
          Log Item
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {LOST_FOUND_ITEMS.map((item) => (
          <div key={item.id} className="surface-card p-4">
            <span className={`icon-chip ${item.chip} size-10`}>
              <i className="icon-package-search text-[17px]" />
            </span>
            <p className="text-[12.5px] font-semibold mt-3">{item.name}</p>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">{item.found}</p>
            <span
              className={`badge-soft ${LOST_FOUND_STATUS_BADGE[item.status]} mt-2 inline-block`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </main>
  </>
);

export default LostAndFound;
