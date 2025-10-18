"use client";

import type { ChatMessage } from "../types";
import { ChatAiAssistantMessage } from "./chat-ai-assistant-message";
import { ChatAiMessage } from "./chat-ai-message";
import { ChatAiUserMessage } from "./chat-ai-user-message";

type ChatAiMessageListProps = {
  messages: ChatMessage[];
  streamingMessageId: string | null;
  onSendMessage?: (message: string) => void;
};

export function ChatAiMessageList({
  messages,
  streamingMessageId,
  onSendMessage,
}: ChatAiMessageListProps) {
  return (
    <>
      {messages.map((message) => {
        const isAssistant = message.role === "assistant";
        const isStreaming = message.message_id === streamingMessageId;

        return (
          <ChatAiMessage
            key={message.message_id}
            role={isAssistant ? "assistant" : "user"}
          >
            {isAssistant ? (
              <ChatAiAssistantMessage
                messageId={message.message_id}
                content={message.content}
                isStreaming={isStreaming}
                structuredData={message.structured_data}
                onSendMessage={onSendMessage}
              />
            ) : (
              <ChatAiUserMessage content={message.content} />
            )}
          </ChatAiMessage>
        );
      })}
    </>
  );
}
