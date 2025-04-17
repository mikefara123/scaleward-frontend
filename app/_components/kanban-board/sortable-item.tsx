import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
// import { useRouter } from "next/navigation";
import KanbanItem from "./kanban-item";
import { KanbanBoardData } from "./kanban-board";

// import { routes } from "routes/routes";

function SortableItem<TEditComponentProps>({
  id,
  data,
  renderEditComponent,
  hasDndPermission,
  onClick,
}: Readonly<{
  id: number | string;
  data: KanbanBoardData;
  renderEditComponent?: (props: TEditComponentProps) => React.ReactNode;
  hasDndPermission?: boolean;
  onClick?: (uuid: string) => void;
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
    opacity: hasDndPermission && isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={hasDndPermission ? setNodeRef : undefined}
      style={style}
      onClick={() => onClick?.(data.uuid)}
      {...attributes}
      {...listeners}
    >
      <KanbanItem data={data} renderEditComponent={renderEditComponent} />
    </div>
  );
}

export default SortableItem;
