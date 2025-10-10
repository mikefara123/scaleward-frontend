"use client";

import { Markdown } from "@components/ui/prompt-kit";

type ChatAiStreamedMessageProps = {
  content: string;
  isStreaming?: boolean;
};

export function ChatAiStreamedMessage({
  content,
  isStreaming = false,
}: ChatAiStreamedMessageProps) {
  return (
    <div className="prose dark:prose-invert dark:bg-sidebar">
      <Markdown>{content}</Markdown>
      {/* Streaming cursor indicator */}
      {isStreaming && (
        <span className="ml-1 inline-block h-5 w-1 animate-pulse bg-primary" />
      )}
    </div>
  );
}
