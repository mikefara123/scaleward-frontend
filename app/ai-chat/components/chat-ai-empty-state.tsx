"use client";

import { Loader } from "@components/ui";
import { ChatAiWelcomeMessage } from "./chat-ai-welcome-message";

type ChatAiEmptyStateProps = {
  isInitialLoad: boolean;
};

export function ChatAiEmptyState({ isInitialLoad }: ChatAiEmptyStateProps) {
  if (isInitialLoad) {
    return (
      <div className="flex justify-center py-8">
        <Loader variant="pulse" size="lg" text="Loading conversation..." />
      </div>
    );
  }

  return <ChatAiWelcomeMessage />;
}
