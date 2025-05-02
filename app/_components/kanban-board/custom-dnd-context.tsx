import { useCallback } from "react";
import {
  closestCenter,
  CollisionDetection,
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  getFirstCollision,
  MeasuringStrategy,
  MouseSensor,
  pointerWithin,
  rectIntersection,
  TouchSensor,
  UniqueIdentifier,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { KanbanBoardData } from "./kanban-board.type";

interface CustomDndContextProps {
  children: React.ReactNode;
  activeId: UniqueIdentifier | null;
  items: Record<KanbanBoardData["status"], KanbanBoardData[]>;
  lastOverId: React.RefObject<UniqueIdentifier | null>;
  recentlyMovedToNewContainer: React.RefObject<boolean | null>;
  containers: KanbanBoardData["status"][];
  clonedItems: Record<KanbanBoardData["status"], KanbanBoardData[]> | null;
  setActiveId: React.Dispatch<React.SetStateAction<UniqueIdentifier | null>>;
  setClonedItems: React.Dispatch<
    React.SetStateAction<Record<
      KanbanBoardData["status"],
      KanbanBoardData[]
    > | null>
  >;
  setItems: React.Dispatch<
    React.SetStateAction<Record<KanbanBoardData["status"], KanbanBoardData[]>>
  >;
  onStatusChange?: (
    data: {
      uuid: string;
      status: KanbanBoardData["status"];
    },
    options?: { onSuccess: () => void; onError: () => void }
  ) => Promise<void>;
}

function CustomDndContext({
  children,
  activeId,
  items,
  lastOverId,
  recentlyMovedToNewContainer,
  containers,
  clonedItems,
  setActiveId,
  setClonedItems,
  setItems,
  onStatusChange,
}: Readonly<CustomDndContextProps>) {
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    })
  );

  const collisionDetectionStrategy: CollisionDetection = useCallback(
    (args) => {
      if (activeId && activeId in items) {
        return closestCenter({
          ...args,
          droppableContainers: args.droppableContainers.filter(
            (container) => container.id in items
          ),
        });
      }

      // Start by finding any intersecting droppable
      const pointerIntersections = pointerWithin(args);
      const intersections =
        pointerIntersections.length > 0
          ? // If there are droppables intersecting with the pointer, return those
            pointerIntersections
          : rectIntersection(args);
      let overId = getFirstCollision(intersections, "id");

      if (overId != null) {
        if (overId in items) {
          const containerItems = items[overId as KanbanBoardData["status"]];

          // If a container is matched and it contains items (columns 'A', 'B', 'C')
          if (containerItems.length > 0) {
            // Return the closest droppable within that container
            overId = closestCenter({
              ...args,
              droppableContainers: args.droppableContainers.filter(
                (container) =>
                  container.id !== overId &&
                  !!containerItems.find((item) => item.id === container.id)
              ),
            })[0]?.id;
          }
        }

        lastOverId.current = overId;

        return [{ id: overId }];
      }

      // When a draggable item moves to a new container, the layout may shift
      // and the `overId` may become `null`. We manually set the cached `lastOverId`
      // to the id of the draggable item that was moved to the new container, otherwise
      // the previous `overId` will be returned which can cause items to incorrectly shift positions
      if (recentlyMovedToNewContainer.current) {
        lastOverId.current = activeId;
      }

      // If no droppable is matched, return the last match
      return lastOverId.current ? [{ id: lastOverId.current }] : [];
    },
    [activeId, items]
  );

  const measuring = {
    droppable: {
      strategy: MeasuringStrategy.Always,
    },
  };

  const findContainer = (
    id: UniqueIdentifier
  ): KanbanBoardData["status"] | undefined => {
    if (id in items) return id as KanbanBoardData["status"];

    return containers.find(
      (key) => !!items[key].find((item) => item.id === id)
    );
  };

  const handleDragStart = ({ active }: DragStartEvent) => {
    // if (isClient) return;

    setActiveId(active.id);
    setClonedItems(items);
  };

  const handleDragOver = ({ active, over }: DragOverEvent) => {
    // if (isClient) return;

    const overId = over?.id;

    if (overId == null || active.id in items) {
      return;
    }

    const overContainer = findContainer(overId);
    const activeContainer = findContainer(active.id);

    if (!overContainer || !activeContainer) {
      return;
    }

    if (overContainer === activeContainer) {
      setItems((items) => {
        const containerItems = items[overContainer];
        const overIndex = containerItems.findIndex(
          (item) => item.id === overId
        );
        const activeIndex = containerItems.findIndex(
          (item) => item.id === active.id
        );

        return {
          ...items,
          [overContainer]: arrayMove(
            items[overContainer],
            activeIndex,
            overIndex
          ),
        };
      });
    }

    if (activeContainer !== overContainer) {
      setItems((items) => {
        const activeItems = items[activeContainer];
        const overItems = items[overContainer];
        const overIndex = overItems.findIndex((item) => item.id === overId);
        const activeIndex = activeItems.findIndex(
          (item) => item.id === active.id
        );

        let newIndex: number;

        if (overId in items) {
          newIndex = overItems.length + 1;
        } else {
          const isBelowOverItem =
            over &&
            active.rect.current.translated &&
            active.rect.current.translated.top >
              over.rect.top + over.rect.height;

          const modifier = isBelowOverItem ? 1 : 0;

          newIndex =
            overIndex >= 0 ? overIndex + modifier : overItems.length + 1;
        }

        recentlyMovedToNewContainer.current = true;

        return {
          ...items,
          [activeContainer]: items[activeContainer].filter(
            (item) => item.id !== active.id
          ),
          [overContainer]: [
            ...items[overContainer].slice(0, newIndex),
            items[activeContainer][activeIndex],
            ...items[overContainer].slice(
              newIndex,
              items[overContainer].length
            ),
          ],
        };
      });
    }
  };

  const handleDragEnd = async ({ active, over }: DragEndEvent) => {
    // if (isClient) return;

    const activeContainer = findContainer(active.id);

    if (!activeContainer) {
      setActiveId(null);
      return;
    }

    const isInOwnContainer =
      items[activeContainer].find((item) => item.id === active.id)?.status ===
      activeContainer;
    const activeItem = items[activeContainer].find(
      (item) => item.id === active.id
    );

    if (!isInOwnContainer && activeItem && onStatusChange) {
      await onStatusChange(
        {
          uuid: activeItem.uuid,
          status: activeContainer,
        },
        {
          onSuccess: () => {
            setActiveId(null);
          },
          onError: () => {
            handleDragCancel();
          },
        }
      );
      return;
    }

    const overId = over?.id;

    if (overId == null) {
      setActiveId(null);
      return;
    }

    const overContainer = findContainer(overId);

    if (overContainer) {
      const activeIndex = items[activeContainer].findIndex(
        (item) => item.id === active.id
      );
      const overIndex = items[overContainer].findIndex(
        (item) => item.id === overId
      );

      if (activeIndex !== overIndex) {
        setItems((items) => ({
          ...items,
          [overContainer]: arrayMove(
            items[overContainer],
            activeIndex,
            overIndex
          ),
        }));
      }
    }

    setActiveId(null);
  };

  const handleDragCancel = () => {
    // if (isClient) return;

    // Reset items to their original state in case items have been
    // Dragged across containers
    if (clonedItems) setItems(clonedItems);

    setActiveId(null);
    setClonedItems(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetectionStrategy}
      measuring={measuring}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      {children}
    </DndContext>
  );
}

export default CustomDndContext;
