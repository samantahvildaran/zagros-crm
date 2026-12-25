import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { LAUNDRY_BATCHES, LAUNDRY_STATUS_BADGE } from "./laundryData";

const Laundry = () => (
  <>
    <Breadcrumb title="Laundry" />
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
            <h1 className="font-display font-bold text-[19px]">Laundry</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Linen &amp; guest laundry tracking
            </p>
          </div>
        </div>
        <Link
          to={all_routes.laundryBatchAdd}
          className="btn btn-primary !text-[12.5px]"
        >
          <i className="icon-plus text-[13px]" />
          Log Batch
        </Link>
      </div>

      <div className="surface-card !p-0 overflow-hidden">
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[700px]">
            <thead>
              <tr>
                <th scope="col">Batch</th>
                <th scope="col">نوع</th>
                <th scope="col">موارد</th>
                <th scope="col">وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {LAUNDRY_BATCHES.map((batch) => (
                <tr key={batch.code}>
                  <td className="flex items-center gap-2 font-semibold">
                    <i className="icon-shirt text-[13px] u-color-text-tertiary" />
                    {batch.code}
                  </td>
                  <td className="u-color-text-tertiary">{batch.type}</td>
                  <td className="u-color-text-tertiary">{batch.items}</td>
                  <td>
                    <span
                      className={`badge-soft ${LAUNDRY_STATUS_BADGE[batch.status]}`}
                    >
                      {batch.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </>
);

export default Laundry;
