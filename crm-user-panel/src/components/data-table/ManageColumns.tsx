import { useState } from "react";
import type { ManagedColumns } from "../../hooks/useManagedColumns";

// The menu's list: grip (drag to reorder), label, toggle switch.
export function ManageColumnsList<Key extends string>({ manager }: { manager: ManagedColumns<Key> }) {
  const [dragging, setDragging] = useState<Key | null>(null);
  const [armed, setArmed] = useState<Key | null>(null);
  const labels = new Map(manager.columns.map((column) => [column.key, column.label]));

  return (
    <div className="max-h-72 overflow-y-auto scroll-thin space-y-0.5">
      {manager.order.map((key) => (
        <div
          key={key}
          // Only the grip starts a drag.
          draggable={armed === key}
          onDragStart={(event) => {
            setDragging(key);
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", key);
          }}
          onDragEnd={() => {
            setDragging(null);
            setArmed(null);
          }}
          onDragOver={(event) => {
            if (!dragging || dragging === key) return;
            event.preventDefault();
            const rect = event.currentTarget.getBoundingClientRect();
            const before = event.clientY - rect.top < rect.height / 2;
            const index = manager.order.indexOf(key);
            manager.move(dragging, before ? key : (manager.order[index + 1] ?? null));
          }}
          className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[12.5px] font-medium cursor-pointer hover:bg-[var(--surface-sunken)]${
            dragging === key ? " opacity-40" : ""
          }`}
        >
          <button
            type="button"
            aria-label={`جابجایی ستون ${labels.get(key)}`}
            title="برای جابه‌جایی بکشید یا از کلیدهای بالا و پایین استفاده کنید"
            className="text-[12px] cursor-grab u-color-text-tertiary shrink-0"
            onMouseDown={() => setArmed(key)}
            onMouseUp={() => setArmed(null)}
            onKeyDown={event => {
              const index = manager.order.indexOf(key);
              if (event.key === "ArrowUp" && index > 0) {
                event.preventDefault();
                manager.move(key, manager.order[index - 1]);
              } else if (event.key === "ArrowDown" && index < manager.order.length - 1) {
                event.preventDefault();
                manager.move(key, manager.order[index + 2] ?? null);
              }
            }}
          ><i aria-hidden="true" className="icon-grip-vertical" /></button>
          <span className="flex-1">{labels.get(key)}</span>
          <label className="toggle-switch">
            <input
              type="checkbox"
              className="column-toggle"
              aria-label={`Show ${labels.get(key)} column`}
              checked={manager.isVisible(key)}
              onChange={() => manager.toggle(key)}
            />
            <span className="toggle-track" />
            <span className="toggle-thumb" />
          </label>
        </div>
      ))}
    </div>
  );
}
