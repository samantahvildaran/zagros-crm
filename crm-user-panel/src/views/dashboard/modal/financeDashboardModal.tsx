import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";

export type ApprovalRequest = {
  id: string;
  type: string;
  typeClass: string;
  description: string;
  requestedBy: string;
  avatar: string;
  amount: number;
  method: string;
};

interface FinanceDashboardModalProps {
  request: ApprovalRequest | null;
  onRequestClose: () => void;
  onDecision: (approved: boolean) => void;
  notice: SuccessNotice | null;
  onNoticeClose: () => void;
}

const rial = new Intl.NumberFormat("fa-IR", { style: "currency", currency: "IRR" });

// Overlays for the Finance dashboard: the transaction detail drawer, the approve/reject confirmation and
// scroll-to-top.
const FinanceDashboardModal = ({
  request: selectedRequest,
  onRequestClose,
  onDecision,
  notice,
  onNoticeClose,
}: FinanceDashboardModalProps) => {
  // Keep showing the last request while the drawer slides out after closing.
  const [request, setRequest] = useState(selectedRequest);
  if (selectedRequest && selectedRequest !== request) setRequest(selectedRequest);

  return (
    <>
      {/* ============ Transaction Detail Drawer ============ */}
      <Drawer open={!!selectedRequest} onClose={onRequestClose} labelledBy="txDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
          <h3 id="txDrawerTitle" className="font-display font-bold text-[15px]">
            Transaction Detail
          </h3>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onRequestClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        {request && (
          <div className="p-4 space-y-4">
            <div>
              <p className="text-[11px] u-color-text-tertiary">مبلغ</p>
              <p className="font-display font-bold text-[22px] mt-0.5">{rial.format(request.amount)}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-[12.5px]">
              <div>
                <p className="u-color-text-tertiary">فروشنده</p>
                <p className="font-semibold mt-0.5">{request.description}</p>
              </div>
              <div>
                <p className="u-color-text-tertiary">روش</p>
                <p className="font-semibold mt-0.5">{request.method}</p>
              </div>
              <div>
                <p className="u-color-text-tertiary">Requested By</p>
                <p className="font-semibold mt-0.5">{request.requestedBy}</p>
              </div>
              <div>
                <p className="u-color-text-tertiary">وضعیت</p>
                <p className="font-semibold mt-0.5">
                  <span className="badge-soft badge-warning">Awaiting Approval</span>
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="btn btn-primary !text-[12.5px] flex-1 justify-center"
                onClick={() => onDecision(true)}
              >
                تأیید
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12.5px] flex-1 justify-center"
                onClick={() => onDecision(false)}
              >
                Decline
              </button>
            </div>
          </div>
        )}
      </Drawer>

      <SuccessModal notice={notice} onClose={onNoticeClose} />

      <ScrollToTop />
    </>
  );
};

export default FinanceDashboardModal;
