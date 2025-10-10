"use client";

import { ChatAiStreamedMessage } from "./chat-ai-streamed-message";

type ChatAiAssistantMessageProps = {
  content: string;
  isStreaming?: boolean;
  className?: string;
};

export function ChatAiAssistantMessage({
  content,
  isStreaming = false,
}: ChatAiAssistantMessageProps) {
  return <ChatAiStreamedMessage content={content} isStreaming={isStreaming} />;
}
