import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

type PricingRule = {
  zone: string;
  baseFee: string;
  perMile: string;
  surge: string;
};

const PRICING_RULES: PricingRule[] = [
  { zone: "Zone A", baseFee: "$2.99", perMile: "$0.75", surge: "1.5x" },
  { zone: "Zone B", baseFee: "$3.49", perMile: "$0.90", surge: "1.8x" },
];

const DeliveryPricingRules = () => (
  <>
    <Breadcrumb title="محدوده‌های ارسال" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.deliveryZonesMap}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Pricing Rules</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Delivery fee structure by zone
            </p>
          </div>
        </div>
        <Link
          to={all_routes.pricingRuleAdd}
          className="btn btn-primary !text-[12.5px]"
        >
          <i className="icon-plus text-[13px]" />
          Add Rule
        </Link>
      </div>

      <div className="surface-card !p-0 overflow-hidden">
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[700px]">
            <thead>
              <tr>
                <th scope="col">محدوده</th>
                <th scope="col">Base Fee</th>
                <th scope="col">Per Mile</th>
                <th scope="col">Surge Multiplier</th>
              </tr>
            </thead>
            <tbody>
              {PRICING_RULES.map((rule) => (
                <tr key={rule.zone}>
                  <td className="font-semibold">{rule.zone}</td>
                  <td>{rule.baseFee}</td>
                  <td>{rule.perMile}</td>
                  <td>{rule.surge}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </>
);

export default DeliveryPricingRules;
