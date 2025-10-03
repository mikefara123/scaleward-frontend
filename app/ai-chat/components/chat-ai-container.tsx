"use client";

import { Loader } from "@components/ui";
import {
  ChatContainer,
  Message,
  MessageAvatar,
  MessageContent,
} from "@components/ui/prompt-kit";
import { cn } from "@lib/utils";
import { useEffect, useRef } from "react";
import { useChatAiLogic } from "../hooks/use-chat-ai-logic";
import { ChatAiProcessingStatus } from "./chat-ai-processing-status";
import { ChatAiPromptInput } from "./chat-ai-prompt-input";
import { ChatAiStreamedMessage } from "./chat-ai-streamed-message";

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
      {connectionStatus !== "connected" && (
        <div
          className={cn(
            "px-4 py-2 text-center text-sm",
            connectionStatus === "connecting" &&
              "bg-yellow-500/10 text-yellow-600",
            connectionStatus === "disconnected" && "bg-red-500/10 text-red-600",
            connectionStatus === "error" && "bg-red-500/20 text-red-700"
          )}
        >
          {connectionStatus === "connecting" && "Connecting..."}
          {connectionStatus === "disconnected" && "Disconnected"}
          {connectionStatus === "error" && "Connection Error"}
        </div>
      )}

      {/* Chat Messages */}
      <ChatContainer
        data-testid="chat-ai-container"
        className="flex-1 space-y-4 py-4"
      >
        {/* Initial Loading */}
        {isInitialLoad && (
          <div className="flex justify-center py-8">
            <Loader variant="pulse" size="lg" text="Loading conversation..." />
          </div>
        )}

        {/* Messages */}
        {messages.map((message) => {
          const isAssistant = message.type === "assistant_message";
          const isStreaming = message.metadata?.is_streaming;
          // History messages are those without streaming metadata or with is_final but no streaming_complete
          const isHistoryMessage =
            isAssistant && message.metadata?.is_historical === true;

          return (
            <Message
              key={message.message_id}
              className={isAssistant ? "justify-start" : "justify-end"}
            >
              {isAssistant && (
                <MessageAvatar
                  src="/avatars/ai.png"
                  alt="AI Assistant"
                  fallback="AI"
                />
              )}
              <div className="max-w-[85%] sm:max-w-[75%]">
                {isAssistant ? (
                  <ChatAiStreamedMessage
                    content={message.content}
                    isStreaming={isStreaming}
                    isHistoryMessage={isHistoryMessage}
                  />
                ) : (
                  <MessageContent className="bg-primary text-primary-foreground">
                    {message.content}
                  </MessageContent>
                )}
              </div>
            </Message>
          );
        })}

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
