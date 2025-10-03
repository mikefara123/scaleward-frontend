"use client";

import { Markdown } from "@components/ui/prompt-kit";
import { useTextStream } from "@components/ui/prompt-kit/response-stream";
import { useEffect } from "react";

type ChatAiStreamedMessageProps = {
  content: string;
  isStreaming?: boolean;
  isHistoryMessage?: boolean;
};

export function ChatAiStreamedMessage({
  content,
  isStreaming = false,
  isHistoryMessage = false,
}: ChatAiStreamedMessageProps) {
  const { displayedText, startStreaming } = useTextStream({
    textStream: content,
    mode: "typewriter",
    speed: 40,
  });

  useEffect(() => {
    // Only start streaming for non-history messages
    if (!isHistoryMessage) {
      startStreaming();
    }
  }, [startStreaming, isHistoryMessage]);

  // For history messages, show content immediately
  const textToDisplay = isHistoryMessage ? content : displayedText;

  return (
    <div className="prose dark:prose-invert dark:bg-sidebar">
      <Markdown>{textToDisplay}</Markdown>
      {/* Streaming cursor indicator */}
      {isStreaming &&
        !isHistoryMessage &&
        displayedText.length < content.length && (
          <span className="ml-1 inline-block h-5 w-1 animate-pulse bg-primary" />
        )}
    </div>
  );
}
