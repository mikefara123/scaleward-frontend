"use client";

import { StructuredData } from "../types";
import { ChatAiInteractiveMessage } from "./chat-ai-interactive-message";
import { ChatAiStreamedMessage } from "./chat-ai-streamed-message";

type ChatAiAssistantMessageProps = {
  messageId: string;
  content: string;
  isStreaming?: boolean;
  structuredData?: StructuredData;
  onSendMessage?: (message: string) => void;
  className?: string;
};

export function ChatAiAssistantMessage({
  messageId,
  content,
  isStreaming = false,
  structuredData,
  onSendMessage,
}: ChatAiAssistantMessageProps) {
  // If structured data exists, use its question as the content
  const displayContent = structuredData?.question || content;

  return (
    <div className="space-y-3">
      {/* Show the question text (from structured_data or regular content) */}
      {displayContent && (
        <ChatAiStreamedMessage
          content={displayContent}
          isStreaming={isStreaming}
        />
      )}

      {/* Show interactive options below the question */}
      {structuredData && onSendMessage && (
        <ChatAiInteractiveMessage
          structuredData={structuredData}
          onSelection={onSendMessage}
        />
      )}
    </div>
  );
}
