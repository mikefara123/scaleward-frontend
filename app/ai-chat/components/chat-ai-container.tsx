"use client";

import { ChatContainer } from "@components/ui/prompt-kit";
import { useEffect, useRef } from "react";
import { useChatAiLogic } from "../hooks/use-chat-ai-logic";
import { ChatAiConnectionStatus } from "./chat-ai-connection-status";
import { ChatAiEmptyState } from "./chat-ai-empty-state";
import { ChatAiMessageList } from "./chat-ai-message-list";
import { ChatAiProcessingStatus } from "./chat-ai-processing-status";
import { ChatAiPromptInput } from "./chat-ai-prompt-input";

export function ChatAiContainer() {
  const {
    messages,
    processingEvents,
    sendMessage,
    isThinking,
    isProcessing,
    isReady,
    connectionStatus,
    isInitialLoad,
    streamingMessageId,
  } = useChatAiLogic();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current && !isInitialLoad) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isInitialLoad]);

  return (
    <>
      {/* Connection Status Banner */}
      <ChatAiConnectionStatus status={connectionStatus} />

      {/* Chat Messages */}
      <ChatContainer
        data-testid="chat-ai-container"
        className="flex-1 space-y-4 py-4"
      >
        {/* Empty State (Loading or Welcome) */}
        {messages.length === 0 && (
          <ChatAiEmptyState isInitialLoad={isInitialLoad} />
        )}

        {/* Messages */}
        <ChatAiMessageList
          messages={messages}
          streamingMessageId={streamingMessageId}
        />

        {/* Scroll anchor */}
        <div ref={messagesEndRef} />
      </ChatContainer>

      {/* Processing Status */}
      <div className="px-4">
        <ChatAiProcessingStatus
          events={processingEvents}
          isProcessing={isProcessing || isThinking}
        />
      </div>

      {/* Input */}
      <ChatAiPromptInput
        sendMessage={sendMessage}
        isReady={isReady}
        isProcessing={isProcessing}
      />
    </>
  );
}
