import { Card, CardContent, CardHeader, CardTitle } from "@components/ui";
import { useSortable } from "@dnd-kit/sortable";
import { KanbanBoardData } from "./kanban-board.type";

interface DroppableContainerProps {
  id: KanbanBoardData["status"];
  items: KanbanBoardData[];
  label: string;
  children: React.ReactNode;
}

function DroppableContainer({
  id,
  items,
  children,
  label,
}: Readonly<DroppableContainerProps>) {
  const { setNodeRef } = useSortable({
    id,
    data: {
      type: "container",
      children: items,
    },
  });

  return (
    <Card
      ref={setNodeRef}
      className="min-w-75 pb-0 overflow-hidden shadow-none rounded-none bg-transparent border-none m-0"
    >
      <CardHeader className="p-0">
        <CardTitle>{label}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 px-0">
        <div className="flex flex-col gap-2">{children}</div>
      </CardContent>
    </Card>
  );
}

export default DroppableContainer;
