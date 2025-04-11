"use client";

import { useEffect, useRef, useState } from "react";
import { UniqueIdentifier } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import DroppableContainer from "./droppable-container";
import SortableItem from "./sortable-item";
import { taskStatusesLabels } from "@/app/(dashboard)/tasks/constants";
import { Task } from "@/app/(dashboard)/tasks/types";
import KanbanDragOverlay from "./kanban-drag-overlay";
import CustomDndContext from "./custom-dnd-context";

function KanbanBoard({ data }: Readonly<{ data: Task[] }>) {
  const [items, setItems] = useState<Record<Task["task_status"], Task[]>>({
    toDo: [],
    inReview: [],
    pending: [],
    inProgress: [],
    completed: [],
    cancelled: [],
    clientPending: [],
  });
  const containers = Object.keys(items) as Task["task_status"][];
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [clonedItems, setClonedItems] = useState<Record<
    Task["task_status"],
    Task[]
  > | null>(null);
  const lastOverId = useRef<UniqueIdentifier | null>(null);
  const recentlyMovedToNewContainer = useRef(false);

  useEffect(() => {
    if (data && data.length > 0)
      setItems({
        toDo: data.filter((item) => item.task_status === "toDo") ?? [],
        inReview:
          data.filter(
            (item) =>
              item.task_status === "clientPending" ||
              item.task_status === "inReview"
          ) ?? [],
        pending: data.filter((item) => item.task_status === "pending") ?? [],
        inProgress:
          data.filter((item) => item.task_status === "inProgress") ?? [],
        completed:
          data.filter((item) => item.task_status === "completed") ?? [],
        cancelled:
          data.filter((item) => item.task_status === "cancelled") ?? [],
        clientPending: [],
      });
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
    >
      <>
        <div className="h-full bg-muted relative flex gap-4 overflow-x-auto px-4 pb-6 border-t-2 border-solid border-gray-200">
          <SortableContext items={[...containers]}>
            {containers.map(
              (containerId) =>
                containerId !== "clientPending" && (
                  <DroppableContainer
                    key={containerId}
                    id={containerId}
                    items={items[containerId]}
                    label={taskStatusesLabels[containerId]}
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
                            // isClient={isClient}
                          />
                        );
                      })}
                    </SortableContext>
                  </DroppableContainer>
                )
            )}
          </SortableContext>
        </div>

        <KanbanDragOverlay activeId={activeId} items={items} />
      </>
    </CustomDndContext>
  );
}

export default KanbanBoard;
