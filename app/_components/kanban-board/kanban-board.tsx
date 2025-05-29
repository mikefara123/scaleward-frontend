"use client";

import { statuses } from "@/app/_constants/task-and-request";
import { UniqueIdentifier } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Status } from "@types";
import { useEffect, useRef, useState } from "react";
import CustomDndContext from "./custom-dnd-context";
import DroppableContainer from "./droppable-container";
import { KanbanBoardData, KanbanBoardProps } from "./kanban-board.type";
import KanbanDragOverlay from "./kanban-drag-overlay";
import SortableItem from "./sortable-item";

const defaultOrder: Status[] = [
  "inReview",
  "toDo",
  "pending",
  "inProgress",
  "completed",
  "cancelled",
];

const generateKanbanBoardData = (data: KanbanBoardData[], order: Status[]) => {
  return order.reduce((acc, status) => {
    acc[status] = data.filter((item) => item.status === status) ?? [];
    return acc;
  }, {} as Record<Status, KanbanBoardData[]>);
};

function KanbanBoard<TEditComponentProps>({
  data,
  hasDndPermission = true,
  onStatusChange,
  renderEditComponent,
  onItemClick,
  order = defaultOrder,
}: KanbanBoardProps<TEditComponentProps>) {
  const [items, setItems] = useState<
    Record<KanbanBoardData["status"], KanbanBoardData[]>
  >(generateKanbanBoardData(data, order));
  const containers = Object.keys(items) as KanbanBoardData["status"][];
  console.log(items, containers);
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [clonedItems, setClonedItems] = useState<Record<
    KanbanBoardData["status"],
    KanbanBoardData[]
  > | null>(null);

  const lastOverId = useRef<UniqueIdentifier | null>(null);
  const recentlyMovedToNewContainer = useRef(false);

  useEffect(() => {
    setItems(generateKanbanBoardData(data, order));
  }, [data]);

  return (
    <CustomDndContext
      items={items}
      containers={containers}
      clonedItems={clonedItems}
      activeId={activeId}
      setItems={setItems}
      setClonedItems={setClonedItems}
      setActiveId={setActiveId}
      lastOverId={lastOverId}
      recentlyMovedToNewContainer={recentlyMovedToNewContainer}
      onStatusChange={onStatusChange}
    >
      <>
        <div className="relative flex-1 flex gap-4 overflow-x-auto">
          <SortableContext items={[...containers]}>
            {containers.map((containerId) => (
              <DroppableContainer
                key={containerId}
                id={containerId}
                items={items[containerId]}
                label={statuses[containerId].label}
              >
                <SortableContext
                  items={items[containerId]}
                  strategy={verticalListSortingStrategy}
                >
                  {items[containerId].map((value) => {
                    return (
                      <SortableItem
                        key={value.id}
                        id={value.id}
                        data={value}
                        hasDndPermission={hasDndPermission}
                        renderEditComponent={renderEditComponent}
                        onClick={onItemClick}
                      />
                    );
                  })}
                </SortableContext>
              </DroppableContainer>
            ))}
          </SortableContext>
        </div>

        <KanbanDragOverlay activeId={activeId} items={items} />
      </>
    </CustomDndContext>
  );
}

export default KanbanBoard;
