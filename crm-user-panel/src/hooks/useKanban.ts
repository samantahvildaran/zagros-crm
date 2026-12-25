import { useState, type DragEvent } from "react";

export type KanbanColumn<Card extends { id: string }> = {
  stage: string;
  cards: Card[];
};

/**
 * Cards move live while dragging over a list, the hovered list gets `.is-drop-target` and the dragged card
 * `.is-dragging`. Column counts are just `column.cards.length`.
 */
export type UseKanbanOptions<Card extends { id: string }> = {
  layout?: "list" | "grid";
  moveOnDragOver?: boolean;
  onDropCard?: (card: Card, stage: string) => void | Promise<void>;
};

export function useKanban<Card extends { id: string }>(
  initialColumns: KanbanColumn<Card>[],
  // "grid": lists that wrap into rows, so the drop point also depends on the pointer's x.
  { layout = "list", moveOnDragOver = true, onDropCard }: UseKanbanOptions<Card> = {},
) {
  const [columns, setColumns] = useState(initialColumns);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);

  const moveCard = (cardId: string, toStage: string, beforeId: string | null) => {
    setColumns((current) => {
      const card = current.flatMap((column) => column.cards).find((c) => c.id === cardId);
      if (!card) return current;
      const target = current.find((column) => column.stage === toStage);
      if (!target) return current;

      // Skip no-op moves so continuous dragover events don't re-render.
      const currentIndex = target.cards.findIndex((c) => c.id === cardId);
      const nextId = currentIndex >= 0 ? (target.cards[currentIndex + 1]?.id ?? null) : undefined;
      if (currentIndex >= 0 && nextId === beforeId) return current;

      return current.map((column) => {
        const cards = column.cards.filter((c) => c.id !== cardId);
        if (column.stage !== toStage) return cards.length === column.cards.length ? column : { ...column, cards };
        const index = beforeId ? cards.findIndex((c) => c.id === beforeId) : -1;
        cards.splice(index >= 0 ? index : cards.length, 0, card);
        return { ...column, cards };
      });
    });
  };

  const endDrag = () => {
    setDraggingId(null);
    setDropTarget(null);
  };

  const getCardProps = (card: Card) => ({
    draggable: true,
    "data-kanban-card": card.id,
    onDragStart: (event: DragEvent<HTMLElement>) => {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", card.id);
      // A card moved into another list is remounted mid-drag, so the dragend fired at the
      // original (now detached) node never reaches React: listen on that node directly.
      event.currentTarget.addEventListener("dragend", endDrag, { once: true });
      // Defer so the drag image is captured before the card fades.
      setTimeout(() => setDraggingId(card.id), 0);
    },
  });

  const getListProps = (stage: string) => ({
    onDragOver: (event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      if (dropTarget !== stage) setDropTarget(stage);
      if (!draggingId || !moveOnDragOver) return;
      const before = [...event.currentTarget.querySelectorAll<HTMLElement>("[data-kanban-card]")].find((el) => {
        if (el.dataset.kanbanCard === draggingId) return false;
        const rect = el.getBoundingClientRect();
        if (layout === "grid") {
          return (
            event.clientY < rect.top || (event.clientY <= rect.bottom && event.clientX < rect.left + rect.width / 2)
          );
        }
        return event.clientY < rect.top + rect.height / 2;
      });
      moveCard(draggingId, stage, before?.dataset.kanbanCard ?? null);
    },
    onDragLeave: (event: DragEvent<HTMLElement>) => {
      if (event.target === event.currentTarget) setDropTarget(null);
    },
    onDrop: (event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      const cardId = draggingId || event.dataTransfer.getData("text/plain");
      const card = columns.flatMap((column) => column.cards).find((item) => item.id === cardId);
      // Persisted boards apply the saved columns in their callback, avoiding a second jump.
      if (card && !moveOnDragOver && !onDropCard) moveCard(cardId, stage, null);
      endDrag();
      if (card && onDropCard) void onDropCard(card, stage);
    },
  });

  return {
    columns,
    // For pages that add, edit or remove cards (Leads, Deals).
    setColumns,
    isDragging: (cardId: string) => draggingId === cardId,
    isDropTarget: (stage: string) => dropTarget === stage,
    getCardProps,
    getListProps,
  };
}
