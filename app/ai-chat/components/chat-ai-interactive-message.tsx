"use client";

import { STRUCTURED_DATA_TYPES } from "../constants";
import { StructuredData } from "../types";
import { ChatAiMultipleChoiceSelector } from "./chat-ai-multiple-choice-selector";

type ChatAiInteractiveMessageProps = {
  structuredData: StructuredData;
  onSelection: (label: string) => void;
  className?: string;
};

export function ChatAiInteractiveMessage({
  structuredData,
  onSelection,
  className,
}: ChatAiInteractiveMessageProps) {
  // Route to appropriate component based on structured data type
  switch (structuredData.type) {
    case STRUCTURED_DATA_TYPES.MULTIPLE_CHOICE:
    case STRUCTURED_DATA_TYPES.CONFIRMATION:
      return (
        <ChatAiMultipleChoiceSelector
          data={structuredData}
          onSelection={onSelection}
          className={className}
        />
      );

    case STRUCTURED_DATA_TYPES.TASK_LIST:
      // TODO: Implement task list selector in future iteration
      return (
        <div className="text-sm text-muted-foreground">
          Task list selector not yet implemented
        </div>
      );

    default:
      // Gracefully handle unknown structured data types
      return null;
  }
}
