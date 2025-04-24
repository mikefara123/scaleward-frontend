import { createPortal } from "react-dom";
import { DragOverlay, UniqueIdentifier } from "@dnd-kit/core";
import KanbanItem from "./kanban-item";
import { KanbanBoardData } from "./kanban-board.type";

function KanbanDragOverlay({
  activeId,
  items,
}: Readonly<{
  activeId: UniqueIdentifier | null;
  items: Record<KanbanBoardData["status"], KanbanBoardData[]>;
}>) {
  if (typeof window === "undefined" || !activeId) return null;

  let data;
  for (const container in items) {
    const temp = items[container as KanbanBoardData["status"]].find(
      (item) => item.id === activeId
    );
    data = data ?? temp;
  }

  if (data)
    return createPortal(
      <DragOverlay adjustScale={false}>
        <div>
          <KanbanItem data={data} isDragging />
        </div>
      </DragOverlay>,
      document.body
    );
}

export default KanbanDragOverlay;
