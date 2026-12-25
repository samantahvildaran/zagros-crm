import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { GST_RATE_BREAKDOWN } from "./gstSummaryData";

const GstSummary = () => {
  return (
    <>
      <Breadcrumb title="GST Summary" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.taxFilingCenter} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">GST Summary</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                India · Q2 2026 (Apr–Jun)
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-send text-[13px]" />
            File GSTR-3B
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="surface-card p-4">
            <p className="text-[11px] u-color-text-tertiary">Output GST</p>
            <p className="text-[19px] font-bold mt-1">₹84,200</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] u-color-text-tertiary">Input Tax Credit</p>
            <p className="text-[19px] font-bold mt-1 u-color-color-success-600">
              ₹22,640
            </p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] u-color-text-tertiary">Net Payable</p>
            <p className="text-[19px] font-bold mt-1">₹61,560</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] u-color-text-tertiary">Filing Deadline</p>
            <p className="text-[19px] font-bold mt-1">Jul 29</p>
          </div>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-4 border-b u-border-color-border-subtle">
            <h2 className="font-display font-bold text-[14px]">Tax Rate Breakdown</h2>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[600px]">
              <thead>
                <tr>
                  <th scope="col">GST Slab</th>
                  <th scope="col">Taxable Value</th>
                  <th scope="col">CGST</th>
                  <th scope="col">SGST</th>
                </tr>
              </thead>
              <tbody>
                {GST_RATE_BREAKDOWN.map((row) => (
                  <tr key={row.id}>
                    <td className="font-semibold">{row.slab}</td>
                    <td>{row.taxableValue}</td>
                    <td>{row.cgst}</td>
                    <td>{row.sgst}</td>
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

export default GstSummary;
