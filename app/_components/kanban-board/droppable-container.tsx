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
      className="min-w-50 pb-0 overflow-hidden shadow-none rounded-md"
    >
      <CardHeader className="text-center">
        <CardTitle className="text-muted-foreground">{label}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 relative">
        <div className="absolute top-0 left-0 right-0 bottom-0 overflow-y-auto overflow-x-hidden flex flex-col gap-2 pb-2 px-2">
          {children}
        </div>
      </CardContent>
    </Card>
  );
}

export default DroppableContainer;
