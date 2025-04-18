import {
  Badge,
  Button,
  Checkbox,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui";
import { ListTodo } from "lucide-react";
import { ChatTaskProps } from "../types";

type Props = {
  tasks: ChatTaskProps[];
  onSelectTask: (task: ChatTaskProps) => void;
  selectedTasks: ChatTaskProps[];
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
      <PopoverContent>
        <div className="flex flex-col gap-2">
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
