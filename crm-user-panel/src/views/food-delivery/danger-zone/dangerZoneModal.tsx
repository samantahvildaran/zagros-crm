import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";

interface OverlayProps {
  open: boolean;
  onClose: () => void;
}

export const PricingRulesModal = ({ open, onClose }: OverlayProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[520px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Pricing Rules</h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
          Delivery fee structure by zone
        </p>
      </div>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="overflow-x-auto scroll-thin rounded-lg u-border-1px-solid-border-subtle">
      <table className="data-table w-full min-w-[500px]">
        <thead>
          <tr>
            <th scope="col">محدوده</th>
            <th scope="col">Base Fee</th>
            <th scope="col">Per Mile</th>
            <th scope="col">Surge Multiplier</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Zone A</td>
            <td>$2.99</td>
            <td>$0.75</td>
            <td>1.5x</td>
          </tr>
          <tr>
            <td className="font-semibold">Zone B</td>
            <td>$3.49</td>
            <td>$0.90</td>
            <td>1.8x</td>
          </tr>
          <tr>
            <td className="font-semibold">Zone C</td>
            <td>$3.99</td>
            <td>$1.05</td>
            <td>2.0x</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div className="flex items-center gap-2 mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1"
        onClick={onClose}
      >
        بستن
      </button>
      <Link
        to={all_routes.pricingRuleAdd}
        className="btn btn-primary !text-[12.5px] flex-1 justify-center"
      >
        <i className="icon-plus text-[13px]" />
        Add Rule
      </Link>
    </div>
  </Modal>
);

export const ServiceabilityModal = ({ open, onClose }: OverlayProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[520px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          Serviceability Check
        </h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
          Check if an address is deliverable
        </p>
      </div>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="relative mb-3">
      <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
      <input
        type="text"
        defaultValue="142 Market Street, San Francisco, CA"
        className="w-full ps-9 pe-3 py-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
      />
    </div>
    <div className="flex items-center gap-2.5 p-3 rounded-lg text-[12.5px] font-medium u-background-color-success-50_color-color-success-700">
      <i className="icon-map-pin-check text-[15px]" />
      Deliverable — Zone A · Est. delivery time 22 min
    </div>
    <div className="grid grid-cols-3 gap-2.5 mt-3.5">
      <div className="p-2.5 rounded-lg text-center u-background-surface-sunken">
        <p className="text-[10.5px] u-color-text-tertiary">Delivery Fee</p>
        <p className="text-[13.5px] font-bold mt-0.5">$2.99</p>
      </div>
      <div className="p-2.5 rounded-lg text-center u-background-surface-sunken">
        <p className="text-[10.5px] u-color-text-tertiary">Min Order</p>
        <p className="text-[13.5px] font-bold mt-0.5">$12.00</p>
      </div>
      <div className="p-2.5 rounded-lg text-center u-background-surface-sunken">
        <p className="text-[10.5px] u-color-text-tertiary">Active Riders</p>
        <p className="text-[13.5px] font-bold mt-0.5">18</p>
      </div>
    </div>
    <p className="text-[11px] font-semibold uppercase tracking-wide mt-4 mb-2 u-color-text-tertiary">
      Coverage Zones
    </p>
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[12px]">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full u-background-color-success-500" />
          Zone A · 0–3 mi
        </span>
        <span className="font-semibold">15–25 min</span>
      </div>
      <div className="flex items-center justify-between text-[12px]">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full u-background-color-primary-500" />
          Zone B · 3–6 mi
        </span>
        <span className="font-semibold">25–35 min</span>
      </div>
      <div className="flex items-center justify-between text-[12px]">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full u-background-color-warning-500" />
          Zone C · 6–10 mi
        </span>
        <span className="font-semibold">35–50 min</span>
      </div>
    </div>
    <button
      type="button"
      className="btn btn-outline w-full justify-center !text-[12.5px] mt-5"
      onClick={onClose}
    >
      بستن
    </button>
  </Modal>
);
