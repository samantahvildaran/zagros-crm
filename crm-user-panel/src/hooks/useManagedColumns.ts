import { useState } from "react";

export type ManagedColumn<Key extends string> = { key: Key; label: string };

/** Show/hide and order of a table's data columns, for the toolbar's "Manage Columns" menu. */
export function useManagedColumns<Key extends string>(columns: readonly ManagedColumn<Key>[]) {
  const [order, setOrder] = useState<Key[]>(() => columns.map((column) => column.key));
  const [hidden, setHidden] = useState<Set<Key>>(() => new Set());

  return {
    columns,
    order,
    // The visible columns, in the menu's order.
    visible: order.filter((key) => !hidden.has(key)),
    isVisible: (key: Key) => !hidden.has(key),
    toggle: (key: Key) =>
      setHidden((current) => {
        const next = new Set(current);
        if (next.has(key)) next.delete(key);
        else next.add(key);
        return next;
      }),
    // Moves `key` before `beforeKey` (or to the end).
    move: (key: Key, beforeKey: Key | null) =>
      setOrder((current) => {
        if (key === beforeKey) return current;
        const next = current.filter((k) => k !== key);
        const index = beforeKey ? next.indexOf(beforeKey) : -1;
        next.splice(index >= 0 ? index : next.length, 0, key);
        return next.join() === current.join() ? current : next;
      }),
  };
}

export type ManagedColumns<Key extends string> = ReturnType<typeof useManagedColumns<Key>>;
