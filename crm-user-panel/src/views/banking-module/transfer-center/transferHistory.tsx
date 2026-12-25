import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import { all_routes } from "../../../routes/all_routes";
import {
  TRANSFER_HISTORY,
  TRANSFER_HISTORY_STATUS_BADGE,
  TRANSFER_HISTORY_TYPE_BADGE,
} from "./transferHistoryData";

const TransferHistory = () => {
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Transfer History" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.transferCenter} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Transfer History</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                All internal, external &amp; bulk transfers
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            onClick={() => setExportOpen(true)}
          >
            <i className="icon-download text-[13px]" />
            خروجی
          </button>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[900px]">
              <thead>
                <tr>
                  <th scope="col">نوع</th>
                  <th scope="col">از</th>
                  <th scope="col">به</th>
                  <th scope="col">مبلغ</th>
                  <th scope="col">تاریخ</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {TRANSFER_HISTORY.map((entry) => (
                  <tr key={entry.id}>
                    <td>
                      <span className={`badge-soft ${TRANSFER_HISTORY_TYPE_BADGE[entry.type]}`}>{entry.type}</span>
                    </td>
                    <td className="u-color-text-tertiary">{entry.from}</td>
                    <td className="u-color-text-tertiary">{entry.to}</td>
                    <td className="font-semibold">{entry.amount}</td>
                    <td className="u-color-text-tertiary">{entry.date}</td>
                    <td>
                      <span className={`badge-soft ${TRANSFER_HISTORY_STATUS_BADGE[entry.status]}`}>
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Transfer History" />
    </>
  );
};

export default TransferHistory;
