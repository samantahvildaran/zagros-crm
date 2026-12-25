import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { BATCH_EXPIRY_CLASS, MEDICINE_BATCHES } from "./medicineBatchesData";

const MedicineBatches = () => {
  return (
    <>
      <Breadcrumb title="Batches" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.pharmacyInventory} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Batches</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Lot-level tracking for regulatory compliance
            </p>
          </div>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[800px]">
              <thead>
                <tr>
                  <th scope="col">Batch #</th>
                  <th scope="col">Medicine</th>
                  <th scope="col">تعداد</th>
                  <th scope="col">دریافت‌شده</th>
                  <th scope="col">Expiry</th>
                </tr>
              </thead>
              <tbody>
                {MEDICINE_BATCHES.map((batch) => (
                  <tr key={batch.batchNumber}>
                    <td className="font-semibold">{batch.batchNumber}</td>
                    <td className="u-color-text-tertiary">{batch.medicine}</td>
                    <td className="u-color-text-tertiary">{batch.quantity}</td>
                    <td className="u-color-text-tertiary">{batch.received}</td>
                    <td className={BATCH_EXPIRY_CLASS[batch.expiryVariant]}>{batch.expiry}</td>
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

export default MedicineBatches;
