"use client";

import { Message, MessageAvatar } from "@components/ui/prompt-kit";
import { cn } from "@lib/utils";
import type { ReactNode } from "react";

type ChatAiMessageProps = {
  role: "user" | "assistant";
  children: ReactNode;
  className?: string;
  showAvatar?: boolean;
};

export function ChatAiMessage({
  role,
  children,
  className,
  showAvatar = true,
}: ChatAiMessageProps) {
  const isAssistant = role === "assistant";

  return (
    <Message
      className={cn(isAssistant ? "justify-start" : "justify-end", className)}
    >
      {isAssistant && showAvatar && (
        <MessageAvatar src="/avatars/ai.png" alt="AI Assistant" fallback="AI" />
      )}
      <div className="max-w-[85%] sm:max-w-[75%]">{children}</div>
    </Message>
  );
}
