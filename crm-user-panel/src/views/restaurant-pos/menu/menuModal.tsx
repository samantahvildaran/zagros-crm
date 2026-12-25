import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Modal from "../../../components/modal/Modal";
import type { MenuItem } from "./menuBuilderData";

export type MenuItemAction = "duplicate" | "toggle86" | "delete";

interface MenuItemEditModalProps {
  // The item being edited; null keeps the dialog closed.
  item: MenuItem | null;
  onClose: () => void;
  onSave: (item: MenuItem) => void;
}

export const MenuItemEditModal = ({ item, onClose, onSave }: MenuItemEditModalProps) => {
  const [draft, setDraft] = useState(item);
  // Refill the fields each time a different item is opened, and keep the last one
  // on screen while the dialog fades out.
  const [opened, setOpened] = useState(item);
  if (item && item !== opened) {
    setOpened(item);
    setDraft(item);
  }

  const shown = draft ?? item;

  return (
    <Modal open={!!item} onClose={onClose} dialogClassName="!max-w-[420px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[15px]">Edit Menu Item</h2>
        <button
          type="button"
          className="header-icon-btn"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3.5">
        <div>
          <label className="field-label" htmlFor="menuItemEditName">
            Item Name
          </label>
          <input
            type="text"
            id="menuItemEditName"
            className="w-full field-control"
            value={shown?.name ?? ""}
            onChange={(event) =>
              setDraft((current) =>
                current ? { ...current, name: event.target.value } : current,
              )
            }
          />
        </div>
        <div>
          <label className="field-label" htmlFor="menuItemEditCategory">
            دسته‌بندی
          </label>
          <input
            type="text"
            id="menuItemEditCategory"
            className="w-full field-control"
            value={shown?.category ?? ""}
            onChange={(event) =>
              setDraft((current) =>
                current
                  ? { ...current, category: event.target.value as MenuItem["category"] }
                  : current,
              )
            }
          />
        </div>
        <div>
          <label className="field-label" htmlFor="menuItemEditPrice">
            قیمت (ریال)
          </label>
          <AmountInput
            id="menuItemEditPrice"
            className="w-full field-control"
            value={shown?.price ?? ""}
            onValueChange={(rawValue) => setDraft((current) =>
                current ? { ...current, price: rawValue } : current,
              )}
          />
        </div>
      </div>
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
          onClick={() => draft && onSave(draft)}
        >
          <i className="icon-check text-[13px]" />
          ذخیره تغییرات
        </button>
      </div>
    </Modal>
  );
};

// Copy for each row action, as the template's openMenuItemConfirm() builds it.
const CONFIRM = {
  duplicate: {
    icon: "icon-copy",
    iconBg: "u-background-color-info-100",
    iconColor: "u-color-color-info-600",
    title: "Duplicate Item",
    message: (name: string) => `Add a copy of “${name}” to the menu?`,
    confirmLabel: "Yes, Duplicate",
    confirmClass: "u-background-color-info-600_color-fff",
  },
  delete: {
    icon: "icon-trash-2",
    iconBg: "u-background-color-danger-100",
    iconColor: "u-color-color-danger-600",
    title: "Delete Item",
    message: (name: string) => `Remove “${name}” from the menu? This can't be undone.`,
    confirmLabel: "Yes, Delete",
    confirmClass: "u-background-color-danger-600_color-fff",
  },
  mark86: {
    icon: "icon-ban",
    iconBg: "u-background-color-warning-100",
    iconColor: "u-color-color-warning-600",
    title: "Mark 86'd",
    message: (name: string) =>
      `Hide “${name}” from ordering? You can restore it anytime.`,
    confirmLabel: "Yes, Mark 86'd",
    confirmClass: "u-background-color-warning-600_color-fff",
  },
  restore: {
    icon: "icon-rotate-ccw",
    iconBg: "u-background-color-success-100",
    iconColor: "u-color-color-success-600",
    title: "Restore Item",
    message: (name: string) => `Make “${name}” available for ordering again?`,
    confirmLabel: "Yes, Restore",
    confirmClass: "u-background-color-success-600_color-fff",
  },
};

const copyFor = (action: MenuItemAction, item: MenuItem) => {
  if (action === "toggle86") return item.eightySixed ? CONFIRM.restore : CONFIRM.mark86;
  return CONFIRM[action];
};

interface MenuItemConfirmModalProps {
  request: { action: MenuItemAction; item: MenuItem } | null;
  onClose: () => void;
  onConfirm: () => void;
}

export const MenuItemConfirmModal = ({
  request,
  onClose,
  onConfirm,
}: MenuItemConfirmModalProps) => {
  // Keep the last request on screen while the dialog fades out.
  const [shown, setShown] = useState(request);
  if (request && request !== shown) setShown(request);
  const copy = shown ? copyFor(shown.action, shown.item) : null;

  return (
    <Modal open={!!request} onClose={onClose} dialogClassName="!max-w-[360px] p-6">
      <div
        className={`size-10 rounded-xl flex items-center justify-center mx-auto ${copy?.iconBg ?? ""}`}
      >
        <i className={`${copy?.icon ?? ""} text-[18px] ${copy?.iconColor ?? ""}`} />
      </div>
      <div className="my-5 text-center">
        <p className="font-display font-bold text-[14px] mb-1">{copy?.title}</p>
        <p className="text-[12.5px] u-color-text-tertiary">
          {shown && copy ? copy.message(shown.item.name) : null}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <button
          type="button"
          className={`btn !text-[12.5px] w-full ${copy?.confirmClass ?? ""}`}
          onClick={onConfirm}
        >
          {copy?.confirmLabel}
        </button>
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] w-full order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
      </div>
    </Modal>
  );
};
