import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
} from "../ui";
import { taskPriorities } from "@/app/(dashboard)/tasks/constants";
import { Edit } from "lucide-react";
import Assignees from "./assignees";
import { KanbanBoardData } from "./kanban-board";
import { DialogTitle } from "@radix-ui/react-dialog";

function KanbanItem({
  data,
  isDragging,
}: Readonly<{
  data: KanbanBoardData;
  isDragging?: boolean;
}>) {
  return (
    <Card
      className={`p-3 gap-4 shadow-none ${
        isDragging ? "cursor-move" : "cursor-pointer"
      }`}
    >
      <CardHeader className="px-0">
        <div className="flex flex-row gap-2 justify-between items-center">
          <CardTitle className="line-clamp-1 text-sm">{data.title}</CardTitle>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost">
                <Edit className="fill-muted-foreground" color="white" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{data.title}</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>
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
