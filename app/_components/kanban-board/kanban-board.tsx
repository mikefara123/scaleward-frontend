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
import { TaskPriority, TaskStatus } from "@/app/(dashboard)/tasks/types";
import KanbanDragOverlay from "./kanban-drag-overlay";
import CustomDndContext from "./custom-dnd-context";
import { User } from "@/app/_types";

export interface KanbanBoardData {
  id: UniqueIdentifier;
  uuid: string;
  title: string;
  description: string;
  status: Exclude<TaskStatus, "clientPending">;
  priority: TaskPriority;
  assignees?: User[];
}

function KanbanBoard<TEditComponentProps>({
  data,
  hasDndPermission = true,
  onStatusChange,
  renderEditComponent,
  onItemClick,
}: Readonly<{
  data: KanbanBoardData[] | undefined;
  hasDndPermission?: boolean;
  renderEditComponent?: (props: TEditComponentProps) => React.ReactNode;
  onItemClick?: (uuid: string) => void;
  onStatusChange: (
    data: {
      uuid: string;
      status: KanbanBoardData["status"];
    },
    options?: { onSuccess: () => void; onError: () => void }
  ) => Promise<void>;
}>) {
  const [items, setItems] = useState<
    Record<KanbanBoardData["status"], KanbanBoardData[]>
  >({
    toDo: data?.filter((item) => item.status === "toDo") ?? [],
    inReview: data?.filter((item) => item.status === "inReview") ?? [],
    pending: data?.filter((item) => item.status === "pending") ?? [],
    inProgress: data?.filter((item) => item.status === "inProgress") ?? [],
    completed: data?.filter((item) => item.status === "completed") ?? [],
    cancelled: data?.filter((item) => item.status === "cancelled") ?? [],
  });
  const containers = Object.keys(items) as KanbanBoardData["status"][];
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [clonedItems, setClonedItems] = useState<Record<
    KanbanBoardData["status"],
    KanbanBoardData[]
  > | null>(null);

  const lastOverId = useRef<UniqueIdentifier | null>(null);
  const recentlyMovedToNewContainer = useRef(false);

  useEffect(() => {
    setItems({
      toDo: data?.filter((item) => item.status === "toDo") ?? [],
      inReview: data?.filter((item) => item.status === "inReview") ?? [],
      pending: data?.filter((item) => item.status === "pending") ?? [],
      inProgress: data?.filter((item) => item.status === "inProgress") ?? [],
      completed: data?.filter((item) => item.status === "completed") ?? [],
      cancelled: data?.filter((item) => item.status === "cancelled") ?? [],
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
      onStatusChange={onStatusChange}
    >
      <>
        <div className="h-full bg-muted relative flex gap-4 overflow-x-auto px-4 pb-6 border-t-2 border-solid border-gray-200">
          <SortableContext items={[...containers]}>
            {containers.map((containerId) => (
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
