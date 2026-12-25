import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";

interface DialogProps {
  open: boolean;
  onClose: () => void;
}

export const DraftSavedModal = ({ open, onClose }: DialogProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-11 rounded-full mb-4 badge-solid-primary">
        <i className="icon-save text-[18px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Draft saved
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        This gateway configuration has been saved as a draft.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1"
          onClick={onClose}
        >
          Keep Editing
        </button>
        <Link
          to={all_routes.paymentGateways}
          className="btn btn-primary !text-[12.5px] flex-1 justify-center"
        >
          Go to Gateways
        </Link>
      </div>
    </Modal>
  );
};

export const PublishSuccessModal = ({
  provider,
  onClose,
}: {
  provider: string | null;
  onClose: () => void;
}) => {
  const id = useId();
  // Keep the provider on screen while the dialog fades out.
  const [shown, setShown] = useState(provider);
  if (provider && provider !== shown) setShown(provider);
  return (
    <Modal
      open={!!provider}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
        <i className="icon-check text-[24px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Gateway connected
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        {shown} has been connected successfully.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <Link
          to={all_routes.paymentGateways}
          className="btn btn-outline !text-[12.5px] flex-1 justify-center"
        >
          View Gateways
        </Link>
        <Link
          to={all_routes.paymentGatewayAdd}
          className="btn btn-primary !text-[12.5px] flex-1 justify-center"
        >
          افزودن مورد دیگر
        </Link>
      </div>
    </Modal>
  );
};

export const ValidationErrorModal = ({ open, onClose }: DialogProps) => {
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
        Please select a provider and enter both the public and secret keys
        before continuing.
      </p>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] w-full mt-5"
        onClick={onClose}
      >
        متوجه شدم
      </button>
    </Modal>
  );
};
