import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import { CARD_TRANSACTIONS, CARD_USAGE_STATS } from "./cardUsageData";
import {
  CardTimelineModal,
  FreezeCardModal,
  MerchantControlsModal,
  SpendingLimitsModal,
} from "./cardGalleryModal";

const CardUsage = () => {
  const [spendingLimitsOpen, setSpendingLimitsOpen] = useState(false);
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [merchantControlsOpen, setMerchantControlsOpen] = useState(false);
  const [freezeCardOpen, setFreezeCardOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Card Usage" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.cardGallery} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Card Usage</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">Jordan Blake · ···· 4821</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setSpendingLimitsOpen(true)}
            >
              <i className="icon-scale text-[13px]" />
              Spending Limits
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setTimelineOpen(true)}>
              <i className="icon-history text-[13px]" />
              Timeline
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setMerchantControlsOpen(true)}
            >
              <i className="icon-store text-[13px]" />
              Merchant Controls
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setFreezeCardOpen(true)}>
              <i className="icon-snowflake text-[13px]" />
              Freeze Card
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="surface-card p-4">
            <p className="text-[11px] text-tertiary">This Month</p>
            <p className="text-[19px] font-bold mt-1">{CARD_USAGE_STATS.thisMonth}</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-tertiary">Monthly Limit</p>
            <p className="text-[19px] font-bold mt-1">{CARD_USAGE_STATS.monthlyLimit}</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-tertiary">تراکنش‌ها</p>
            <p className="text-[19px] font-bold mt-1">{CARD_USAGE_STATS.transactions}</p>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] text-tertiary">وضعیت</p>
            <p className="text-[19px] font-bold mt-1 text-success-600">{CARD_USAGE_STATS.status}</p>
          </div>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-4 border-b border-color-subtle">
            <h2 className="font-display font-bold text-[14px]">تراکنش‌های اخیر</h2>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[600px]">
              <thead>
                <tr>
                  <th scope="col">Merchant</th>
                  <th scope="col">دسته‌بندی</th>
                  <th scope="col">تاریخ</th>
                  <th scope="col">مبلغ</th>
                </tr>
              </thead>
              <tbody>
                {CARD_TRANSACTIONS.map((transaction) => (
                  <tr key={transaction.merchant}>
                    <td className="font-semibold">{transaction.merchant}</td>
                    <td className="text-tertiary">{transaction.category}</td>
                    <td className="text-tertiary">{transaction.date}</td>
                    <td className="font-semibold">{transaction.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <SpendingLimitsModal open={spendingLimitsOpen} onClose={() => setSpendingLimitsOpen(false)} />
      <CardTimelineModal open={timelineOpen} onClose={() => setTimelineOpen(false)} />
      <MerchantControlsModal open={merchantControlsOpen} onClose={() => setMerchantControlsOpen(false)} />
      <FreezeCardModal open={freezeCardOpen} onClose={() => setFreezeCardOpen(false)} />
    </>
  );
};

export default CardUsage;
