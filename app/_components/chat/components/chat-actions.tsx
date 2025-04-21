import { Button } from "@/components/ui";
import { Paperclip, SendHorizonal } from "lucide-react";
import { ChatTaskProps } from "../types";
import ChatTaskPopover from "./chat-task-popover";

type Props = {
  onAttachmentClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  fileInputRef: React.RefObject<HTMLInputElement>;
  handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  inputMessage: string;
  setInputMessage: (value: string) => void;
  sendMessage: () => void;
  isSendButtonDisabled: boolean;
  selectedTasks: ChatTaskProps[];
  tasks: ChatTaskProps[];
  onSelectTask: (task: ChatTaskProps) => void;
};

const ChatActions = ({
  onAttachmentClick,
  fileInputRef,
  handleFileChange,
  inputMessage,
  setInputMessage,
  sendMessage,
  isSendButtonDisabled,
  selectedTasks,
  tasks,
  onSelectTask,
}: Props) => {
  return (
    <form className="bg-foreground/10 px-2 py-1 rounded-lg w-full flex gap-1 items-center">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*,.pdf,.doc,.docx,.zip"
        style={{ display: "none" }}
      />
      <Button variant="ghost" size="icon" onClick={onAttachmentClick}>
        <Paperclip size={24} />
      </Button>

      <ChatTaskPopover
        tasks={tasks}
        onSelectTask={onSelectTask}
        selectedTasks={selectedTasks}
      />
      <input
        onChange={(e) => setInputMessage(e.target.value)}
        data-testid="chat-input"
        placeholder="Type a message..."
        className="flex-1 bg-transparent border-none outline-none"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            sendMessage();
          }
        }}
        value={inputMessage}
      />

      <Button
        onClick={sendMessage}
        size="icon"
        data-testid="chat-send-button"
        variant="ghost"
        disabled={isSendButtonDisabled}
      >
        <SendHorizonal size={24} />
      </Button>
    </form>
  );
};

export default ChatActions;
