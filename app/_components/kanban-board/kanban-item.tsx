import { Task } from "@/app/(dashboard)/tasks/types";
import {
  AvatarFallback,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui";
import { Avatar } from "../ui";
import {
  taskPriorities,
  TaskTypeIcons,
} from "@/app/(dashboard)/tasks/constants";
import { Check, Clock, Edit, X } from "lucide-react";
import { formatDistanceToNowStrict } from "date-fns";
import Assignees from "./assignees";

function KanbanItem({
  data,
  isDragging,
}: Readonly<{
  data: Task;
  isDragging?: boolean;
}>) {
  return (
    <Card
      className={`p-3 gap-4 shadow-none ${
        isDragging ? "cursor-grabbing" : "cursor-pointer"
      }`}
    >
      <CardHeader className="px-0">
        <div className="flex flex-row gap-2 justify-between items-center">
          <CardTitle className="line-clamp-1 text-sm">{data.title}</CardTitle>
          <Button variant="ghost">
            <Edit className="fill-muted-foreground" color="white" />
          </Button>
        </div>

        {data.description && (
          <CardDescription className="line-clamp-2">
            {data.description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="text-xs font-medium px-0">
        <div className="flex justify-between items-center">
          <div>
            <Assignees data={data.assignees} />
          </div>

          {data.priority && (
            <span
              className={`px-4 py-2 rounded-lg  flex items-center gap-2 text-xs ${
                taskPriorities[data.priority].bgColor
              } ${taskPriorities[data.priority].textColor}`}
            >
              {taskPriorities[data.priority].icon}
              {taskPriorities[data.priority].label}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default KanbanItem;
