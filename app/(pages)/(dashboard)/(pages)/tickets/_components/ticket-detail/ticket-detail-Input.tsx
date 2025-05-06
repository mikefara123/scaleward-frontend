import { useRef, useState } from "react";
import { Button, Input } from "@components/ui";
import { Paperclip, SendHorizonal } from "lucide-react";
import TicketDetailFilePreview from "./ticket-detail-file-preview";
import { useSubmitTicketMessage } from "@tickets/_hooks";

function TicketDetailInput({ uuid }: { uuid: string }) {
  const [inputMessage, setInputMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { mutate: submitTicketMessage } = useSubmitTicketMessage();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSendMessage = () => {
    submitTicketMessage(
      {
        ticket_uuid: uuid,
        content: inputMessage,
        attachment: selectedFile,
      },
      {
        onSuccess: () => {
          setInputMessage("");
          setSelectedFile(null);
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
        },
      }
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (inputMessage.trim()) {
        handleSendMessage();
      }
    }
  };
  return (
    <div className="w-full">
      <TicketDetailFilePreview
        file={selectedFile}
        onRemove={handleRemoveFile}
      />

      <div className="bg-foreground/10 px-2 py-1 rounded-lg w-full flex gap-1 items-center">
        <div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
            accept="image/*"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => fileInputRef.current?.click()}
          >
            <Paperclip />
          </Button>
        </div>

        <div className="flex-1">
          <Input
            placeholder="Type a message..."
            className="bg-transparent border-0 outline-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-2"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
          >
            <SendHorizonal className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TicketDetailInput;
