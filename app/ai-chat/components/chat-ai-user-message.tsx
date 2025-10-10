"use client";

import { MessageContent } from "@components/ui/prompt-kit";
import { cn } from "@lib/utils";

type ChatAiUserMessageProps = {
  content: string;
  className?: string;
};

export function ChatAiUserMessage({
  content,
  className,
}: ChatAiUserMessageProps) {
  return (
    <MessageContent
      className={cn("bg-primary text-primary-foreground", className)}
    >
      {content}
    </MessageContent>
  );
}
