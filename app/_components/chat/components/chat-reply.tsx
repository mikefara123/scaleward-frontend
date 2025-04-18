import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Typography,
} from "@/components/ui";
import { CircleX } from "lucide-react";
import { Message } from "../types";

type Props = {
  message: Message;
  closeReply: () => void;
};

const ChatReply = ({ message, closeReply }: Props) => {
  return (
    <div className="flex items-center justify-between gap-2 bg-foreground/10 rounded-lg p-1 my-2">
      <span className="flex items-center gap-1">
        <Typography variant="body_s_regular" className="text-gray-500">
          Replying to
        </Typography>
        <Popover>
          <PopoverTrigger asChild>
            <span>{message?.user_info?.full_name}</span>
          </PopoverTrigger>
          <PopoverContent>
            <div className="flex flex-col gap-2">
              {message.file_url && (
                <div>
                  {message.file_type.startsWith("image") && (
                    <img
                      src={message.file_url}
                      alt={message.file_name}
                      className="rounded-lg w-full h-20 object-cover"
                    />
                  )}
                </div>
              )}
              <Typography variant="body_s_regular">
                {message.message}
              </Typography>
            </div>
          </PopoverContent>
        </Popover>
      </span>
      <Button variant="ghost" size="icon" onClick={closeReply}>
        <CircleX />
      </Button>
    </div>
  );
};

export default ChatReply;
