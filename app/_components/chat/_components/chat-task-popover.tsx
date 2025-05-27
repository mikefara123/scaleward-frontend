import {
  Badge,
  Button,
  Checkbox,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Typography,
} from "@components/ui";
import { ListTodo } from "lucide-react";
import { RoomTask } from "../types";

type Props = {
  tasks: RoomTask[];
  onSelectTask: (task: RoomTask) => void;
  selectedTasks: RoomTask[];
};

const ChatTaskPopover = ({ tasks, onSelectTask, selectedTasks }: Props) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button className="relative" variant="ghost" size="icon">
          <div
            className="absolute"
            style={{
              top: "-15px",
              right: "-15px",
            }}
          >
            {selectedTasks?.length > 0 && <Badge>{selectedTasks.length}</Badge>}
          </div>
          <ListTodo />
        </Button>
      </PopoverTrigger>
      <PopoverContent side="top" sideOffset={20}>
        <div className="flex flex-col gap-2">
          {tasks?.length === 0 && (
            <div className="flex items-center justify-center h-full">
              <Typography variant="body_s_regular">No tasks found</Typography>
            </div>
          )}
          {tasks.map((task) => (
            <div key={task.uuid} className="flex items-center gap-2">
              <Checkbox
                id={task.uuid}
                checked={selectedTasks.includes(task)}
                onCheckedChange={() => onSelectTask(task)}
              />
              <Label
                htmlFor={task.uuid}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {task.title}
              </Label>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ChatTaskPopover;
