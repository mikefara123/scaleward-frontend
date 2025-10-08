"use client";

import { Loader } from "@components/ui";
import {
  ChatContainer,
  Message,
  MessageAvatar,
  MessageContent,
} from "@components/ui/prompt-kit";
import { useEffect, useRef } from "react";
import { useChatAiLogic } from "../hooks/use-chat-ai-logic";
import { ChatAiConnectionStatus } from "./chat-ai-connection-status";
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
      <ChatAiConnectionStatus status={connectionStatus} />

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

        {/* Initial Welcome Message */}
        {!isInitialLoad && messages.length === 0 && (
          <Message className="justify-start">
            <MessageAvatar
              src="/avatars/ai.png"
              alt="AI Assistant"
              fallback="AI"
            />
            <div className="max-w-[85%] sm:max-w-[75%]">
              <div className="bg-muted text-muted-foreground rounded-lg p-4 space-y-2">
                <p className="font-medium text-foreground">
                  👋 Hello! I&apos;m your AI assistant.
                </p>
                <p className="text-sm">
                  I can help you with creating requests, managing tasks,
                  organizing projects, and much more. Just ask me anything!
                </p>
                <div className="mt-3 pt-3 border-t border-border/50">
                  <p className="text-xs text-muted-foreground font-medium mb-2">
                    Try asking:
                  </p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>
                      • &ldquo;Create a new request for authentication
                      feature&rdquo;
                    </li>
                    <li>• &ldquo;Show me my recent tasks&rdquo;</li>
                    <li>• &ldquo;Help me organize my project&rdquo;</li>
                  </ul>
                </div>
              </div>
            </div>
          </Message>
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
