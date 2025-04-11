import { Card, CardContent, CardHeader, CardTitle } from "../ui";
import { Task } from "@/app/(dashboard)/tasks/types";
import { useSortable } from "@dnd-kit/sortable";

interface DroppableContainerProps {
  id: Task["task_status"];
  items: Task[];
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
      className="min-w-120 pb-0 overflow-hidden shadow-none rounded-none bg-transparent border-none m-0"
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
