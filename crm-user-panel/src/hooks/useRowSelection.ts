import { useState } from "react";

/**
 * Row checkboxes + "select all" + the bulk actions bar. `visibleIds` are the rows on screen, which "select
 * all" covers; `allIds` are every row that still exists, so deleted rows drop out of the selection.
 */
export function useRowSelection<Id extends string | number>(
  visibleIds: readonly Id[],
  allIds: readonly Id[] = visibleIds,
) {
  const [picked, setPicked] = useState<Set<Id>>(() => new Set());
  const selected = allIds.filter((id) => picked.has(id));
  const visibleSelected = visibleIds.filter((id) => picked.has(id)).length;
  const allVisibleSelected = visibleIds.length > 0 && visibleSelected === visibleIds.length;
  const someSelected = visibleSelected > 0 && !allVisibleSelected;

  return {
    selectedIds: selected,
    count: selected.length,
    isSelected: (id: Id) => picked.has(id),
    toggle: (id: Id) =>
      setPicked((current) => {
        const next = new Set(current);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      }),
    allSelected: allVisibleSelected,
    // Some but not all of the visible rows: the header checkbox shows the mixed state.
    someSelected,
    toggleAll: () =>
      setPicked((current) => {
        const next = new Set(current);
        visibleIds.forEach((id) => (allVisibleSelected ? next.delete(id) : next.add(id)));
        return next;
      }),
    clear: () => setPicked(new Set()),
  };
}
