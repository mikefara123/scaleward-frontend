import { Task } from "@/app/(dashboard)/tasks/types";
import {
  AvatarFallback,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui";
import { Avatar } from "../ui";
import {
  TaskPriorityIcons,
  TaskTypeIcons,
} from "@/app/(dashboard)/tasks/constants";

function KanbanItem({
  data,
  isDragging,
}: Readonly<{
  data: Task;
  isDragging?: boolean;
}>) {
  return (
    <Card
      className={`p-3 gap-2 ${
        isDragging ? "cursor-grabbing" : "cursor-pointer"
      }`}
    >
      <CardHeader className="px-0">
        <CardTitle className="line-clamp-2 text-sm">{data.title}</CardTitle>
      </CardHeader>
      <CardContent className="text-xs font-medium px-0">
        <div className="flex justify-between items-center">
          <div className="flex gap-1">
            {/* Priority:{" "}
            <span className="!text-muted-foreground">{data.priority}</span> */}
            {TaskPriorityIcons[data.priority]}
            {TaskTypeIcons[data.task_type]}
          </div>
          <div className="flex items-center">
            {data.assignees.map((item) => (
              <Avatar
                key={item.id}
                className="h-6 w-6 rounded-full shadow-md inset-shadow-muted-foreground border-solid -ml-3.5"
              >
                {/* <AvatarImage src={item?.avatar} alt={item.first_name} /> */}
                <AvatarFallback>
                  {String(item.first_name)?.slice(0, 1).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default KanbanItem;
