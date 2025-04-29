import { Button, Skeleton, Typography } from "@components/ui";
import { FileDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Message } from "../types";

type Props = {
  message: Message;
};

const ChatFileMessage = ({ message }: Props) => {
  const [isImageLoading, setIsImageLoading] = useState(true);

  const downloadFile = (link: string, fileName: string) => {
    const downloadLink = document.createElement("a");
    downloadLink.setAttribute("href", link);
    downloadLink.setAttribute("download", fileName);
    downloadLink.click();
  };

  return (
    <>
      {message.file_url && (
        <div className="my-2">
          {message.file_type.startsWith("image") && (
            <div className="relative">
              {isImageLoading && (
                <Skeleton className="w-[300px] bg-accent/10 h-[200px] rounded-lg" />
              )}
              <Image
                src={message.file_url}
                alt={message.file_name}
                className="rounded-lg w-auto max-w-[300px] max-h-full"
                loading="lazy"
                width={300}
                height={300}
                onLoadingComplete={() => setIsImageLoading(false)}
              />
            </div>
          )}
          {message.file_type.startsWith("application/") && (
            <div className="flex items-center gap-1 bg-white rounded-lg p-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  downloadFile(message.file_url, message.file_name)
                }
              >
                <FileDown size={18} />
              </Button>
              <div>
                <Typography variant="body_s_regular">
                  {message.file_name}
                </Typography>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ChatFileMessage;
