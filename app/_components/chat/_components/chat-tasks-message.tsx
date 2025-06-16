import { Button, Typography } from "@components/ui";
import { routes } from "@constants/routes";
import { cn } from "@lib/utils";
import { FileScan } from "lucide-react";
import Link from "next/link";
import { ChatTaskProps, Message } from "../types";

type Props = {
  message: Message;
  isSameUser: boolean;
};

const ChatTaskMessage = ({ message, isSameUser }: Props) => {
  const tasks = message?.metadata?.tasks;
  const entity = message?.entity;
  if (!tasks?.length) return <></>;

  const taskUrl = (task: ChatTaskProps) => {
    let url = "";
    switch (entity) {
      case "project":
        url = routes.requests(task.uuid);
        break;
      case "request":
        url = routes.tasks(task.uuid);
        break;
      default:
        url = `#`;
        break;
    }
    return url;
  };
  return (
    <div
      className={cn(
        "my-2 flex flex-col gap-2 bg-white rounded-lg p-2",
        isSameUser && "bg-accent/20"
      )}
    >
      {tasks.map((task) => (
        <Link
          href={taskUrl(task)}
          key={task.uuid}
          className="flex items-center gap-1"
        >
          <Button
            variant="secondary"
            className={cn(
              "rounded-full size-7 bg-primary/10",
              isSameUser && "bg-accent/10 text-white"
            )}
          >
            <FileScan />
          </Button>
          <Typography variant="body_s_regular">{task.title}</Typography>
        </Link>
      ))}
    </div>
  );
};

export default ChatTaskMessage;
