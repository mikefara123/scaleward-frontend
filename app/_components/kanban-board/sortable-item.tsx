import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useRouter } from "next/navigation";
import KanbanItem from "./kanban-item";
import { Task } from "@/app/(dashboard)/tasks/types";
import { KanbanBoardData } from "./kanban-board";

// import { routes } from "routes/routes";

function SortableItem({
  id,
  data,
}: // isClient,
Readonly<{
  id: number | string;
  data: KanbanBoardData;
  // isClient?: boolean;
}>) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // opacity: !isClient && isDragging ? 0.4 : 1,
    opacity: isDragging ? 0.4 : 1,
  };

  // const { push } = useRouter();

  return (
    <div
      // ref={isClient ? undefined : setNodeRef}
      ref={setNodeRef}
      style={style}
      // onClick={() => {
      //   push(routes.pages.tasks(data.uuid));
      // }}
      {...attributes}
      {...listeners}
    >
      <KanbanItem data={data} />
    </div>
  );
}

export default SortableItem;
