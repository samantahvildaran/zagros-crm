import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { KEYWORD_CARDS } from "./keywordsData";

const KeywordsGrid = () => (
  <>
    <Breadcrumb title="رتبه کلمات کلیدی" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-[19px]">
            Keyword Rank Tracking
          </h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            412 keywords tracked across 3 domains
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={all_routes.keywordsList}
            className="header-icon-btn"
            aria-label="نمای فهرستی"
          >
            <i className="icon-list text-[14px]" />
          </Link>
          <Link
            to={all_routes.keywordAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Add Keyword
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {KEYWORD_CARDS.map((card) => (
          <Link
            key={card.name}
            to={all_routes.keywordDetails}
            className="surface-card p-4 block hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <p className="text-[13px] font-semibold pe-2">{card.name}</p>
              <span className={`badge-soft ${card.tier} shrink-0`}>
                {card.tierLabel}
              </span>
            </div>
            <p className="text-[11px] mt-1 u-color-text-tertiary">{card.domain}</p>
            <div className="flex items-end justify-between mt-4">
              <div>
                <p className="text-[24px] font-bold leading-none">#{card.rank}</p>
                <p
                  className={`text-[11px] mt-1 inline-flex items-center gap-1 ${card.trendClass}`}
                >
                  <i className={`${card.trendIcon} text-[11px]`} />
                  {card.trendText}
                </p>
              </div>
              <svg width="70" height="30" viewBox="0 0 70 30" fill="none">
                <polyline
                  points={card.points}
                  className={`[stroke:var(--${card.stroke})] [stroke-width:2] [fill:none]`}
                />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </main>
  </>
);

export default KeywordsGrid;
