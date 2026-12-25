import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { EXPORT_FORMATS, LANDING_PAGES, SYNC_DESTINATIONS } from "./trafficData";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary";
const toOptions = (values: string[]) =>
  values.map((value) => ({ value, label: value }));

interface DialogProps {
  open: boolean;
  onClose: () => void;
}

export const LandingPagesModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[520px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Top Landing Pages</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="overflow-x-auto scroll-thin">
      <table className="data-table w-full min-w-[440px]">
        <thead>
          <tr>
            <th scope="col">Page</th>
            <th scope="col">Sessions</th>
            <th scope="col">نرخ پرش</th>
            <th scope="col">Avg. Time</th>
          </tr>
        </thead>
        <tbody>
          {LANDING_PAGES.map((row) => (
            <tr key={row.page}>
              <td className="font-semibold">{row.page}</td>
              <td>{row.sessions}</td>
              <td>{row.bounceRate}</td>
              <td>{row.avgTime}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Modal>
);

export const SyncSegmentModal = ({
  open,
  onClose,
  onConfirm,
}: DialogProps & { onConfirm: () => void }) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Sync Segment</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="space-y-3">
      <div>
        <label className={LABEL} htmlFor="syncDestination">
          مقصد
        </label>
        <Select
          inputId="syncDestination"
          options={toOptions(SYNC_DESTINATIONS)}
          defaultValue={SYNC_DESTINATIONS[0]}
        />
      </div>
      <label className="flex items-center gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          defaultChecked
          className="size-4 rounded accent-primary"
        />
        <span className="text-[12.5px] font-medium">Sync immediately</span>
      </label>
    </div>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] flex-1"
        onClick={onConfirm}
      >
        <i className="icon-refresh-cw text-[13px]" />
        Sync Now
      </button>
    </div>
  </Modal>
);

export const ExportAudienceModal = ({
  open,
  onClose,
  onConfirm,
}: DialogProps & { onConfirm: () => void }) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Export Audience</h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="space-y-3">
      <div>
        <label className={LABEL} htmlFor="exportAudienceFormat">
          Format
        </label>
        <Select
          inputId="exportAudienceFormat"
          options={toOptions(EXPORT_FORMATS)}
          defaultValue={EXPORT_FORMATS[0]}
        />
      </div>
      <p className="text-[11px] text-tertiary">
        This will export all 18,420 members currently matching this segment.
      </p>
    </div>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] flex-1"
        onClick={onConfirm}
      >
        <i className="icon-download text-[13px]" />
        خروجی
      </button>
    </div>
  </Modal>
);

export const ArchiveSegmentModal = ({
  open,
  onClose,
  onConfirm,
}: DialogProps & { onConfirm: () => void }) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
  >
    <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
      <i className="icon-triangle-alert text-[20px]" />
    </span>
    <p className="font-display font-bold text-[15px]">Archive this segment?</p>
    <p className="text-[12.5px] mt-1.5 text-tertiary">
      Archiving &quot;Returning Mobile Visitors&quot; will pause all connected
      syncs and remove it from active campaign targeting. This action can be
      undone later.
    </p>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1"
        onClick={onClose}
      >
        Keep Segment
      </button>
      <button
        type="button"
        className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
        onClick={onConfirm}
      >
        Archive
      </button>
    </div>
  </Modal>
);
