import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const FlightsImport = () => {
  return (
    <>
    <Breadcrumb title="Import Flights" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.flightsList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Import Flights
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Bulk-add flight schedules from a spreadsheet
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-7 space-y-4">
            {/* ============ Step 1: Upload ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-1">
                1. Upload File
              </h2>
              <p className="text-[11.5px] mb-4 u-color-text-tertiary">
                CSV or XLSX, up to 5,000 rows
              </p>
              <label className="flex items-center justify-center p-8 rounded-lg border-2 border-dashed text-center cursor-pointer u-border-color-border-default">
                <span className="block">
                  <i className="icon-cloud-upload text-[26px] u-color-text-tertiary" />
                  <span className="block text-[12.5px] mt-2 font-medium">
                    Drag &amp; drop your file here
                  </span>
                  <span className="block text-[11px] mt-1 u-color-text-tertiary">
                    or click to browse
                  </span>
                </span>
                <input
                  type="file"
                  id="flightsImportFileInput"
                  className="hidden"
                  accept=".csv,.xlsx"
                />
              </label>
              <Link
                to="#"
                className="text-[11.5px] font-semibold mt-3 inline-flex items-center gap-1.5 u-color-color-primary-600"
              >
                <i className="icon-download text-[12px]" />
                Download sample file
              </Link>
            </div>
            {/* ============ Step 2: Column Mapping ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                2. Column Mapping
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-[12.5px] w-32 shrink-0">
                    Flight Number
                  </span>
                  <i className="icon-arrow-right text-[12px] u-color-text-tertiary" />
                  <Select
                    inputId="flightImport1"
                    className="flex-1"
                    options={[
                      { value: "column_a (flight_no)", label: "column_a (flight_no)" },
                    ]}
                    defaultValue="column_a (flight_no)"
                  />
                  <i className="icon-check-circle-2 text-[14px] u-color-color-success-500" />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[12.5px] w-32 shrink-0">شرکت هواپیمایی</span>
                  <i className="icon-arrow-right text-[12px] u-color-text-tertiary" />
                  <Select
                    inputId="flightImport2"
                    className="flex-1"
                    options={[
                      { value: "column_b (airline)", label: "column_b (airline)" },
                    ]}
                    defaultValue="column_b (airline)"
                  />
                  <i className="icon-check-circle-2 text-[14px] u-color-color-success-500" />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[12.5px] w-32 shrink-0">
                    Departure Date
                  </span>
                  <i className="icon-arrow-right text-[12px] u-color-text-tertiary" />
                  <Select
                    inputId="flightImport3"
                    className="flex-1"
                    options={[
                      { value: "— unmapped —", label: "— unmapped —" },
                    ]}
                    defaultValue="— unmapped —"
                  />
                  <i className="icon-alert-triangle text-[14px] u-color-color-warning-500" />
                </div>
              </div>
            </div>
            {/* ============ Step 3: Preview ============ */}
            <div className="surface-card !p-0 overflow-hidden">
              <h2 className="font-display font-bold text-[14px] p-5 pb-0">
                3. Import Preview
              </h2>
              <div className="overflow-x-auto scroll-thin p-5">
                <table className="data-table w-full min-w-[480px]">
                  <thead>
                    <tr>
                      <th scope="col">Flight</th>
                      <th scope="col">شرکت هواپیمایی</th>
                      <th scope="col">Row Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>DL 4402</td>
                      <td>Delta</td>
                      <td>
                        <span className="badge-soft badge-success">Valid</span>
                      </td>
                    </tr>
                    <tr>
                      <td>UA 118</td>
                      <td>United</td>
                      <td>
                        <span className="badge-soft badge-success">Valid</span>
                      </td>
                    </tr>
                    <tr>
                      <td>--</td>
                      <td>Emirates</td>
                      <td>
                        <span className="badge-soft badge-danger">
                          Missing flight number
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto">
                انصراف
              </button>
              <button type="button" className="btn btn-primary !text-[12.5px]">
                <i className="icon-file-up text-[13px]" />
                Import 247 Valid Rows
              </button>
            </div>
          </div>
          <div className="xl:col-span-5 space-y-4">
            {/* ============ Error Report ============ */}
            <div className="surface-card p-5 u-border-color-color-danger-300">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Error Report
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <i className="icon-alert-octagon text-[13px] mt-0.5 u-color-color-danger-500" />
                  <p className="text-[12px]">Row 12: Missing flight number</p>
                </div>
                <div className="flex items-start gap-2.5">
                  <i className="icon-alert-triangle text-[13px] mt-0.5 u-color-color-warning-500" />
                  <p className="text-[12px]">
                    Row 34: Departure date format invalid
                  </p>
                </div>
              </div>
            </div>
            {/* ============ Import History ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Import History
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      flights_q3_batch2.csv
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      312 rows · Jul 15, 2026
                    </p>
                  </div>
                  <span className="badge-soft badge-success">تکمیل‌شده</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      flights_q3_batch1.csv
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      184 rows · Jul 2, 2026
                    </p>
                  </div>
                  <span className="badge-soft badge-warning">12 errors</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default FlightsImport;
