import AmountInput from "../../../components/amount-input/AmountInput";
import { useId } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";
import type { Holding } from "./portfolioExplorerData";

interface CoinDetailModalProps {
  coin: Holding | null;
  onClose: () => void;
}

export const CoinDetailModal = ({ coin, onClose }: CoinDetailModalProps) => {
  const id = useId();

  return (
    <Modal open={!!coin} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[380px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          {coin?.name ?? "Coin"}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <p className="text-[24px] font-display font-bold">{coin?.priceDisplay}</p>
      <p className="text-[11.5px] mt-1 u-color-text-tertiary">قیمت فعلی</p>
      <button type="button" className="btn btn-outline !text-[12.5px] w-full mt-4" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};

interface AlertFormModalProps {
  coin: Holding | null;
  onClose: () => void;
}

export const AlertFormModal = ({ coin, onClose }: AlertFormModalProps) => {
  const id = useId();

  return (
    <Modal open={!!coin} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[380px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          {coin ? `Set Alert — ${coin.name}` : "Set Alert"}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="portfolioExplorerModal_1">
            Condition
          </label>
          <Select
            inputId="portfolioExplorerModal_1"
            options={[
              { value: "Price rises above", label: "Price rises above" },
              { value: "Price drops below", label: "Price drops below" },
            ]}
            defaultValue="Price rises above"
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Target Price (ریال)
          </label>
          <AmountInput className="w-full field-control" />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onClose}>
          <i className="icon-bell text-[13px]" />
          Save Alert
        </button>
      </div>
    </Modal>
  );
};

interface RebalanceModalProps {
  open: boolean;
  onClose: () => void;
}

export const RebalanceModal = ({ open, onClose }: RebalanceModalProps) => {
  const id = useId();

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[440px] p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            Rebalancing
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Bring your portfolio back to target allocation
          </p>
        </div>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-2.5">
        <div className="flex items-center justify-between p-3 rounded-lg u-background-color-danger-50">
          <span className="flex items-center gap-2 text-[12.5px] font-medium">
            <i className="icon-arrow-down-right text-[12px] u-color-color-danger-600" />
            Sell Bitcoin
          </span>
          <span className="font-semibold text-[12.5px]">$19,900.00</span>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-color-success-50">
          <span className="flex items-center gap-2 text-[12.5px] font-medium">
            <i className="icon-arrow-up-right text-[12px] u-color-color-success-600" />
            Buy Ethereum
          </span>
          <span className="font-semibold text-[12.5px]">$14,200.00</span>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg u-background-color-success-50">
          <span className="flex items-center gap-2 text-[12.5px] font-medium">
            <i className="icon-arrow-up-right text-[12px] u-color-color-success-600" />
            Buy Solana
          </span>
          <span className="font-semibold text-[12.5px]">$5,700.00</span>
        </div>
      </div>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] w-full justify-center mt-4"
        onClick={onClose}
      >
        <i className="icon-shuffle text-[13px]" />
        Execute Rebalance
      </button>
    </Modal>
  );
};

interface PublishSuccessModalProps {
  open: boolean;
  onClose: () => void;
  onAddAnother: () => void;
}

export const PublishSuccessModal = ({ open, onClose, onAddAnother }: PublishSuccessModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
        <i className="icon-check text-[24px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Asset added
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">The asset has been added to your portfolio.</p>
      <div className="flex items-center gap-2 w-full mt-5">
        <Link to={all_routes.portfolioExplorer} className="btn btn-outline !text-[12.5px] flex-1 justify-center">
          View Portfolio
        </Link>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1 justify-center"
          onClick={onAddAnother}
        >
          افزودن مورد دیگر
        </button>
      </div>
    </Modal>
  );
};

interface ValidationErrorModalProps {
  open: boolean;
  onClose: () => void;
}

export const ValidationErrorModal = ({ open, onClose }: ValidationErrorModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-11 rounded-full mb-4 badge-solid-danger">
        <i className="icon-alert-triangle text-[18px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Missing required fields
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Please enter the asset name and quantity before continuing.
      </p>
      <button type="button" className="btn btn-primary !text-[12.5px] w-full mt-5" onClick={onClose}>
        متوجه شدم
      </button>
    </Modal>
  );
};
