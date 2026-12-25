import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import {
  DOMAIN_RATING_BANDS,
  REFERRING_DOMAINS,
  TLD_BREAKDOWN,
} from "./backlinksData";

const ReferringDomains = () => (
  <>
    <Breadcrumb title="دامنه‌های ارجاع‌دهنده" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.backlinksList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              دامنه‌های ارجاع‌دهنده
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              612 unique domains linking to your site
            </p>
          </div>
        </div>
        <Link
          to={all_routes.anchorTextReport}
          className="btn btn-outline !text-[12.5px]"
        >
          <i className="icon-tag text-[13px]" />
          Anchor Text Report
        </Link>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-4 space-y-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Domain Rating Distribution
            </h2>
            <div className="space-y-3">
              {DOMAIN_RATING_BANDS.map((band) => (
                <div key={band.label}>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span>{band.label}</span>
                    <span className="font-semibold">{band.count}</span>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden u-background-surface-sunken">
                    <div
                      className={`h-full rounded-full ${band.width} ${band.bar}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              TLD Breakdown
            </h2>
            <div className="space-y-2.5 text-[12.5px]">
              {TLD_BREAKDOWN.map((tld) => (
                <div
                  key={tld.label}
                  className="flex items-center justify-between"
                >
                  <span className="u-color-text-tertiary">{tld.label}</span>
                  <span className="font-semibold">{tld.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="xl:col-span-8">
          <div className="surface-card !p-0 overflow-hidden">
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[680px]">
                <thead>
                  <tr>
                    <th scope="col">دامنه</th>
                    <th scope="col">اعتبار دامنه</th>
                    <th scope="col">بک‌لینک‌ها</th>
                    <th scope="col">اولین مشاهده</th>
                  </tr>
                </thead>
                <tbody>
                  {REFERRING_DOMAINS.map((entry) => (
                    <tr key={entry.domain}>
                      <td className="font-semibold">{entry.domain}</td>
                      <td>
                        <span className="font-bold">{entry.rating}</span>
                      </td>
                      <td className="u-color-text-tertiary">
                        {entry.backlinks}
                      </td>
                      <td className="u-color-text-tertiary">
                        {entry.firstSeen}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  </>
);

export default ReferringDomains;
