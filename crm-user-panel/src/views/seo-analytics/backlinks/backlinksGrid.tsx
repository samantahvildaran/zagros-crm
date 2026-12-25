import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { BACKLINK_CARDS } from "./backlinksData";

const BacklinksGrid = () => (
  <>
    <Breadcrumb title="بک‌لینک‌ها" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-[19px]">بک‌لینک‌ها</h1>
          <p className="text-[12px] mt-0.5 text-tertiary">
            2,846 backlinks from 612 referring domains
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={all_routes.backlinksList}
            className="header-icon-btn"
            aria-label="نمای فهرستی"
          >
            <i className="icon-list text-[14px]" />
          </Link>
          <Link
            to={all_routes.backlinkAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Backlink
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BACKLINK_CARDS.map((card) => (
          <Link
            key={card.source}
            to={all_routes.backlinkDetails}
            className="surface-card p-4 block hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`grid place-items-center size-9 rounded-lg font-bold text-[12px] ${card.chip}`}
              >
                DR
              </span>
              <div className="flex-1">
                <p className="text-[13px] font-semibold">{card.source}</p>
                <p className="text-[11px] text-tertiary">DR {card.rating}</p>
              </div>
              <span className={`badge-soft ${card.typeBadge}`}>{card.type}</span>
            </div>
            <p className="text-[11.5px] mt-3 truncate text-tertiary">
              {card.anchor} &rarr; {card.target}
            </p>
          </Link>
        ))}
      </div>
    </main>
  </>
);

export default BacklinksGrid;
