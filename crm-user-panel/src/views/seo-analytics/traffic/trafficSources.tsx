import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { SOURCE_CHANNELS, TOP_REFERRERS } from "./trafficData";

const TrafficSources = () => (
  <>
    <Breadcrumb title="Traffic Sources" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.trafficOverview}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Traffic Sources
            </h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              Where your 128.4K sessions came from
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SOURCE_CHANNELS.map((channel) => (
          <div key={channel.name} className="surface-card p-4">
            <div className="flex items-center gap-2.5">
              <span className={`icon-chip ${channel.chip} size-9`}>
                <i className={`${channel.icon} text-[15px]`} />
              </span>
              <div className="flex-1">
                <p className="text-[13px] font-semibold">{channel.name}</p>
                <p className="text-[11px] text-tertiary">{channel.sessions}</p>
              </div>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden mt-3 u-background-surface-sunken">
              <div
                className={`h-full rounded-full ${channel.width} ${channel.bar}`}
              />
            </div>
            <p className="text-[11px] mt-1.5 text-tertiary">{channel.share}</p>
          </div>
        ))}
      </div>

      <div className="surface-card !p-0 overflow-hidden">
        <div className="p-4 border-b u-border-color-border-subtle">
          <h2 className="font-display font-bold text-[14px]">Top Referrers</h2>
        </div>
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[600px]">
            <thead>
              <tr>
                <th scope="col">منبع</th>
                <th scope="col">Sessions</th>
                <th scope="col">نرخ پرش</th>
              </tr>
            </thead>
            <tbody>
              {TOP_REFERRERS.map((row) => (
                <tr key={row.source}>
                  <td className="font-semibold">{row.source}</td>
                  <td className="text-tertiary">{row.sessions}</td>
                  <td className="text-tertiary">{row.bounceRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </>
);

export default TrafficSources;
