"use client";

import type { ChatMessage } from "../types";
import { ChatAiAssistantMessage } from "./chat-ai-assistant-message";
import { ChatAiMessage } from "./chat-ai-message";
import { ChatAiUserMessage } from "./chat-ai-user-message";

type ChatAiMessageListProps = {
  messages: ChatMessage[];
  streamingMessageId: string | null;
};

export function ChatAiMessageList({
  messages,
  streamingMessageId,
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
                content={message.content}
                isStreaming={isStreaming}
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
