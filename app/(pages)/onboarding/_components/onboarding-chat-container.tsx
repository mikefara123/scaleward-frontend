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
import { useOnboardingLogic } from "../_hooks/useOnboardingLogic";
import { OnboardingPromptInput } from "./onboarding-prompt-input";

export function OnboardingChatContainer() {
  const { messages, sendMessage, isThinking, isReady } = useOnboardingLogic();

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
        data-testid="onboarding-chat-container"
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
                  <div className="bg-gray-100 dark:bg-sidebar prose rounded-lg p-4">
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

      <OnboardingPromptInput sendMessage={sendMessage} isReady={isReady} />
    </>
  );
}
