import { useId } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";

const money = (value: number) =>
  `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export type PreviewLine = { name: string; qty: number; subtotal: number };

export const PoPreviewModal = ({
  open,
  onClose,
  number,
  issued,
  vendor,
  lines,
  total,
}: {
  open: boolean;
  onClose: () => void;
  number: string;
  issued: string;
  vendor: string;
  lines: PreviewLine[];
  total: number;
}) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[480px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          Purchase Order Preview
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="font-display font-bold text-[16px]">{number}</p>
          <p className="text-[11.5px] u-color-text-tertiary">Issued {issued}</p>
        </div>
        <span className="badge-soft badge-neutral">{vendor}</span>
      </div>
      <div className="rounded-lg overflow-hidden mb-4 u-border-1px-solid-border-subtle">
        <table className="data-table w-full">
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">تعداد</th>
              <th scope="col">جمع جزء</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line, index) => (
              <tr key={index}>
                <td>{line.name}</td>
                <td>{line.qty}</td>
                <td>{money(line.subtotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between text-[15px] font-bold">
        <span>مبلغ قابل پرداخت</span>
        <span>{money(total)}</span>
      </div>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        Close Preview
      </button>
    </Modal>
  );
};

export const PoSubmitModal = ({
  open,
  onClose,
  number,
  edit,
}: {
  open: boolean;
  onClose: () => void;
  number: string;
  edit: boolean;
}) => {
  const titleId = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-success-100_color-color-success-700">
        <i className="icon-check text-[18px]" />
      </span>
      <p id={titleId} className="font-display font-bold text-[15px]">
        {edit ? "Purchase order updated" : "Submitted for approval"}
      </p>
      {edit ? (
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">Your changes to {number} have been saved.</p>
      ) : (
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
          {number} has been sent to <span className="font-semibold u-color-text-primary">Amelia Hart</span> for
          approval. You'll be notified once it's reviewed.
        </p>
      )}
      <Link to={all_routes.purchaseOrders} className="btn btn-primary w-full justify-center !text-[12.5px] mt-5">
        Back to Purchase Orders
      </Link>
    </Modal>
  );
};
