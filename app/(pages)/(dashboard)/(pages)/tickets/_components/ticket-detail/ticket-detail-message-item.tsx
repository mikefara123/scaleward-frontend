import { cn } from "@lib/utils";
import { formatDistanceToNow } from "date-fns";
import React from "react";
import { TicketMessage } from "@tickets/_types";
import Image from "next/image";
import Link from "next/link";

function TicketDetailMessage({
  message,
  isCurrentUser,
}: {
  message: TicketMessage;
  isCurrentUser: boolean;
}) {
  return (
    <div
      className={cn("flex", isCurrentUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-lg p-4",
          isCurrentUser
            ? "bg-primary text-primary-foreground rounded-br-none"
            : "bg-muted rounded-bl-none dark:bg-gray-50/10"
        )}
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium">
            {isCurrentUser ? "You" : "Admin"}
          </span>
          <span className="text-xs opacity-70">
            {message.created_at &&
              formatDistanceToNow(new Date(message.created_at), {
                addSuffix: true,
              })}
          </span>
        </div>
        <p className="text-sm whitespace-pre-wrap break-words">
          {message.content}
        </p>
        {message.attachment && (
          <Link href={message.attachment} target="_blank">
            <div className="mt-2 bg-background/20 rounded-md">
              <Image
                src={message.attachment}
                width={300}
                height={300}
                alt="Attachment"
                className="rounded-md"
              />
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}

export default TicketDetailMessage;
