import { FileDown } from "lucide-react";
import { ChatMediaProps } from "../types";

const ChatMedia = ({ messages }: ChatMediaProps) => {
  const downloadFile = (fileUrl: string, fileName: string) => {
    const downloadLink = document.createElement("a");
    downloadLink.setAttribute("href", fileUrl);
    downloadLink.setAttribute("download", fileName);
    downloadLink.click();
  };

  const mediaMessages = messages.filter(
    (message) => message.file_url && message.file_type.startsWith("image")
  );
  return (
    <div className="grid grid-cols-3 gap-2 p-2">
      {mediaMessages.map((message) => (
        <div
          className="rounded-md overflow-hidden shadow-sm"
          key={message.id}
          onClick={() => downloadFile(message.file_url, message.file_name)}
        >
          {message.file_url && (
            <>
              {message.file_type.startsWith("image") && (
                <img
                  src={message.file_url}
                  alt={message.file_name}
                  className="rounded-4 w-full h-40 object-cover"
                />
              )}
              {message.file_type.startsWith("application/") && (
                <>
                  <FileDown size={18} />
                  <div>{message.file_name}</div>
                </>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default ChatMedia;
