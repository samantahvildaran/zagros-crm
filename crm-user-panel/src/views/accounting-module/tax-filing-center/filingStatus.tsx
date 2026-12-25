import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { FILING_STATUS_ROWS } from "./filingStatusData";

const FilingStatus = () => {
  return (
    <>
      <Breadcrumb title="Filing Status" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Filing Status</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Status across all jurisdictions and periods</p>
          </div>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[800px]">
              <thead>
                <tr>
                  <th scope="col">Jurisdiction</th>
                  <th scope="col">Filing Type</th>
                  <th scope="col">دوره</th>
                  <th scope="col">مبلغ</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {FILING_STATUS_ROWS.map((row) => (
                  <tr key={row.id}>
                    <td className="font-semibold">{row.jurisdiction}</td>
                    <td className="u-color-text-tertiary">{row.filingType}</td>
                    <td className="u-color-text-tertiary">{row.period}</td>
                    <td className="u-color-text-tertiary">{row.amount}</td>
                    <td>
                      <span className={row.statusClass}>{row.statusText}</span>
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
};

export default FilingStatus;
