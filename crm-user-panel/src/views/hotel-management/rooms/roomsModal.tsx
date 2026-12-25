import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

const ROOM_TYPES = [
  "Standard Single",
  "Standard Twin",
  "Deluxe King",
  "Ocean View Queen",
  "Business Twin",
  "Family Suite",
  "Executive Suite",
  "Penthouse Loft",
];
const ROOM_TYPE_OPTIONS = toOptions(ROOM_TYPES);
const FLOOR_OPTIONS = toOptions([
  "1st Floor",
  "2nd Floor",
  "3rd Floor",
  "4th Floor",
  "5th Floor",
  "6th Floor",
]);
const STATUS_OPTIONS = toOptions(["Available", "Occupied", "Maintenance"]);

interface OverlayProps {
  open: boolean;
  onClose: () => void;
}

export const RoomAvailabilityModal = ({ open, onClose }: OverlayProps) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[760px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
  >
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">
          Availability Calendar
        </h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
          Jul 20 – 26, 2026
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
    <div className="overflow-x-auto scroll-thin">
      <table className="w-full min-w-[560px] text-[12px]">
        <thead>
          <tr className="u-border-bottom-1px-solid-border-subtle">
            <th
              className="text-start p-3 font-semibold w-32 u-color-text-tertiary"
              scope="col"
            >
              Room
            </th>
            <th
              className="p-3 font-semibold u-color-text-tertiary"
              scope="col"
            >
              Mon 20
            </th>
            <th
              className="p-3 font-semibold u-color-text-tertiary"
              scope="col"
            >
              Tue 21
            </th>
            <th
              className="p-3 font-semibold u-color-text-tertiary"
              scope="col"
            >
              Wed 22
            </th>
            <th
              className="p-3 font-semibold u-color-text-tertiary"
              scope="col"
            >
              Thu 23
            </th>
            <th
              className="p-3 font-semibold u-color-text-tertiary"
              scope="col"
            >
              Fri 24
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="u-border-bottom-1px-solid-border-subtle">
            <td className="p-3 font-semibold">204 · Deluxe King</td>
            <td className="p-1">
              <div className="h-8 rounded-md u-background-color-danger-100" />
            </td>
            <td className="p-1">
              <div className="h-8 rounded-md u-background-color-danger-100" />
            </td>
            <td className="p-1">
              <div className="h-8 rounded-md u-background-color-success-100" />
            </td>
            <td className="p-1">
              <div className="h-8 rounded-md u-background-color-success-100" />
            </td>
            <td className="p-1">
              <div className="h-8 rounded-md u-background-color-danger-100" />
            </td>
          </tr>
          <tr>
            <td className="p-3 font-semibold">512 · Executive Suite</td>
            <td className="p-1">
              <div className="h-8 rounded-md u-background-color-danger-100" />
            </td>
            <td className="p-1">
              <div className="h-8 rounded-md u-background-color-danger-100" />
            </td>
            <td className="p-1">
              <div className="h-8 rounded-md u-background-color-danger-100" />
            </td>
            <td className="p-1">
              <div className="h-8 rounded-md u-background-color-danger-100" />
            </td>
            <td className="p-1">
              <div className="h-8 rounded-md u-background-color-success-100" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </Modal>
);

export const RoomPricingModal = ({ open, onClose }: OverlayProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[560px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Room Pricing</h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
          Rate plans by room type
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
    <div className="overflow-x-auto scroll-thin">
      <table className="data-table w-full min-w-[420px]">
        <thead>
          <tr>
            <th scope="col">Room Type</th>
            <th scope="col">Base Rate</th>
            <th scope="col">Weekend Rate</th>
            <th scope="col">Peak Season</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Standard Twin</td>
            <td>$160</td>
            <td>$180</td>
            <td>$220</td>
          </tr>
          <tr>
            <td className="font-semibold">Deluxe King</td>
            <td>$240</td>
            <td>$270</td>
            <td>$320</td>
          </tr>
          <tr>
            <td className="font-semibold">Executive Suite</td>
            <td>$420</td>
            <td>$480</td>
            <td>$560</td>
          </tr>
        </tbody>
      </table>
    </div>
  </Modal>
);

interface AddRoomModalProps extends OverlayProps {
  onAdded: (message: string) => void;
}

export const AddRoomModal = ({ open, onClose, onAdded }: AddRoomModalProps) => {
  const [number, setNumber] = useState("");
  const [rate, setRate] = useState("");
  const [type, setType] = useState(ROOM_TYPES[0]);
  const [errors, setErrors] = useState<string[]>([]);

  const submit = () => {
    const next: string[] = [];
    if (!number.trim()) next.push("Room Number is required.");
    if (!rate.trim()) next.push("Rate / Night is required.");
    setErrors(next);
    if (next.length) return;
    onAdded(`Room ${number.trim()} (${type}) has been added to the inventory.`);
    setNumber("");
    setRate("");
    setType(ROOM_TYPES[0]);
  };

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[640px] p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-bold text-[15px]">Add Room</h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Create a new room in the inventory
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Room Number <span className="u-color-color-danger-600">*</span>
          </label>
          <input
            type="text"
            id="roomNumber"
            placeholder="e.g. 214"
            className="w-full field-control"
            value={number}
            onChange={(event) => setNumber(event.target.value)}
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Room Type <span className="u-color-color-danger-600">*</span>
          </label>
          <Select
            inputId="roomType"
            options={ROOM_TYPE_OPTIONS}
            value={type}
            onChange={(value) => setType(value ?? ROOM_TYPES[0])}
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Floor
          </label>
          <Select aria-label="Floor" options={FLOOR_OPTIONS} defaultValue="1st Floor" />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Max Guests
          </label>
          <input
            type="number"
            placeholder="2"
            className="w-full field-control"
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Size (m²)
          </label>
          <input
            type="number"
            placeholder="32"
            className="w-full field-control"
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Rate / Night (ریال) <span className="u-color-color-danger-600">*</span>
          </label>
          <AmountInput
            id="roomRate"
            placeholder="e.g. 240"
            className="w-full field-control"
            value={rate}
            onValueChange={(rawValue) => setRate(rawValue)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            Amenities
          </label>
          <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-lg border u-border-color-border-subtle">
            <span className="badge-soft badge-primary !text-[11px]">
              Wi-Fi <i className="icon-x text-[9px] ms-1" />
            </span>
            <span className="badge-soft badge-primary !text-[11px]">
              TV <i className="icon-x text-[9px] ms-1" />
            </span>
            <input
              type="text"
              placeholder="Add amenity…"
              className="flex-1 min-w-[80px] bg-transparent outline-none text-[12px] px-1"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
            وضعیت
          </label>
          <Select aria-label="وضعیت" options={STATUS_OPTIONS} defaultValue="Available" />
        </div>
      </div>
      {errors.length > 0 && (
        <div className="mt-3 space-y-1.5" role="alert">
          {errors.map((error) => (
            <p
              key={error}
              className="text-[12px] flex items-center gap-2 u-color-color-danger-600"
            >
              <i className="icon-x text-[11px]" />
              {error}
            </p>
          ))}
        </div>
      )}
      <div className="flex items-center justify-end gap-2 mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px]"
          onClick={submit}
        >
          <i className="icon-check text-[13px]" />
          Add Room
        </button>
      </div>
    </Modal>
  );
};

export const AddRoomSuccessModal = ({
  open,
  onClose,
  message,
}: OverlayProps & { message: string }) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
  >
    <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-success-100_color-color-success-700">
      <i className="icon-check text-[18px]" />
    </span>
    <p className="font-display font-bold text-[15px]">Room added</p>
    <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{message}</p>
    <button
      type="button"
      className="btn btn-primary w-full justify-center !text-[12.5px] mt-5"
      onClick={onClose}
    >
      انجام‌شده
    </button>
  </Modal>
);

export const AmenitiesModal = ({ open, onClose }: OverlayProps) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[560px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
  >
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Amenities</h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
          Deluxe King — Room 204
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
    <div className="space-y-4">
      <div>
        <h3 className="font-display font-bold text-[13px] mb-2.5 flex items-center gap-2">
          <i className="icon-bed text-[12px] text-[var(--color-primary-600)]" />
          Comfort
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--surface-sunken)]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-bed-double text-[13px] text-[var(--text-tertiary)]" />
            King Bed
          </label>
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--surface-sunken)]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-fan text-[13px] text-[var(--text-tertiary)]" />
            Climate Control
          </label>
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--surface-sunken)]">
            <input
              type="checkbox"
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-door-open text-[13px] text-[var(--text-tertiary)]" />
            Balcony
          </label>
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--surface-sunken)]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-building-2 text-[13px] text-[var(--text-tertiary)]" />
            City View
          </label>
        </div>
      </div>
      <div>
        <h3 className="font-display font-bold text-[13px] mb-2.5 flex items-center gap-2">
          <i className="icon-wifi text-[12px] text-[var(--color-primary-600)]" />
          Technology
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--surface-sunken)]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-wifi text-[13px] text-[var(--text-tertiary)]" />
            Free WiFi
          </label>
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--surface-sunken)]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-tv text-[13px] text-[var(--text-tertiary)]" />
            Smart TV
          </label>
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--surface-sunken)]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-speaker text-[13px] text-[var(--text-tertiary)]" />
            Bluetooth Speaker
          </label>
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--surface-sunken)]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-plug text-[13px] text-[var(--text-tertiary)]" />
            USB Charging Ports
          </label>
        </div>
      </div>
      <div>
        <h3 className="font-display font-bold text-[13px] mb-2.5 flex items-center gap-2">
          <i className="icon-sparkles text-[12px] text-[var(--color-warning-600)]" />
          Premium Add-ons
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--color-warning-50)]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-wine text-[13px] text-[var(--color-warning-700)]" />
            Mini Bar
          </label>
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--color-warning-50)]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-bell text-[13px] text-[var(--color-warning-700)]" />
            24/7 Room Service
          </label>
          <label className="flex items-center gap-2 text-[12px] p-2.5 rounded-lg bg-[var(--color-warning-50)]">
            <input
              type="checkbox"
              defaultChecked
              className="size-4 rounded accent-[var(--color-primary-600)]"
            />
            <i className="icon-coffee text-[13px] text-[var(--color-warning-700)]" />
            Espresso Machine
          </label>
        </div>
      </div>
    </div>
    <button
      type="button"
      className="btn btn-outline !text-[12.5px] w-full justify-center mt-5"
      onClick={onClose}
    >
      بستن
    </button>
  </Modal>
);
