"use client";

import { Loader } from "@components/ui";
import {
  ChatContainer,
  Markdown,
  Message,
  MessageAvatar,
  MessageContent,
} from "@components/ui/prompt-kit";
import { cn } from "@lib/utils";
import { useEffect, useRef } from "react";
import { useChatAiLogic } from "../hooks/use-chat-ai-logic";
import { ChatAiPromptInput } from "./chat-ai-prompt-input";

export function ChatAiContainer() {
  const { messages, sendMessage, isThinking, isReady } = useChatAiLogic();

  const streamIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (streamIntervalRef.current) {
        clearInterval(streamIntervalRef.current);
      }
    };
  }, []);

  return (
    <>
      <ChatContainer
        data-testid="chat-ai-container"
        className="flex-1 space-y-4 py-4"
        ref={chatContainerRef}
      >
        {messages.map((message) => {
          const isAssistant = message.user_info.id === "ai";

          return (
            <Message
              key={message.timestamp}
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
                  <div className="dark:bg-sidebar prose">
                    <Markdown>{message.message}</Markdown>
                  </div>
                ) : (
                  <MessageContent className="bg-primary text-primary-foreground">
                    {message.message}
                  </MessageContent>
                )}
              </div>
            </Message>
          );
        })}
      </ChatContainer>

      <div className={cn("hidden", isThinking && "flex justify-center")}>
        <Loader variant="loading-dots" text="Thinking" size="lg" />
      </div>

      <ChatAiPromptInput sendMessage={sendMessage} isReady={isReady} />
    </>
  );
}
