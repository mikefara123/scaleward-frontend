"use client";

import { Button } from "@components/ui/button";
import { Card, CardContent } from "@components/ui/card";
import { CheckCircle2Icon } from "lucide-react";
import { useState } from "react";
import {
  ConfirmationData,
  InteractiveOption,
  MultipleChoiceQuestionData,
} from "../types";
import { ChatAiDisabledOptionTooltip } from "./chat-ai-disabled-option-tooltip";

type ChatAiMultipleChoiceSelectorProps = {
  data: MultipleChoiceQuestionData | ConfirmationData;
  onSelection: (label: string) => void;
  className?: string;
};

export function ChatAiMultipleChoiceSelector({
  data,
  onSelection,
  className,
}: ChatAiMultipleChoiceSelectorProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const isConfirmation = data.type === "confirmation";

  // Get variant style for buttons
  const getButtonVariant = (
    option: InteractiveOption,
    isSelected: boolean
  ): "default" | "outline" | "destructive" => {
    if (isConfirmed && selectedId === option.id) {
      return "default";
    }

    if (isConfirmation && data.variant === "error") {
      return isSelected ? "destructive" : "outline";
    }

    if (isConfirmation && data.variant === "warning") {
      return isSelected ? "default" : "outline";
    }

    return isSelected ? "default" : "outline";
  };

  function handleOptionClick(option: InteractiveOption) {
    if (isConfirmed || option.disabled) return;

    // Always single choice - send label as chat message
    setSelectedId(option.id);
    setIsConfirmed(true);
    onSelection(option.label);
  }

  return (
    <Card className={className}>
      <CardContent className="pt-6 space-y-2">
        {/* Options */}
        <div className="flex flex-col gap-2">
          {data.options.map((option) => {
            const isSelected = selectedId === option.id;
            const showCheckmark = isConfirmed && isSelected;

            const buttonContent = (
              <Button
                key={option.id}
                variant={getButtonVariant(option, isSelected)}
                size="sm"
                className="w-full justify-start relative group"
                disabled={option.disabled || isConfirmed}
                onClick={() => handleOptionClick(option)}
              >
                <span className="flex-1 text-left">{option.label}</span>
                {showCheckmark && (
                  <CheckCircle2Icon className="h-4 w-4 ml-2 text-green-500 shrink-0" />
                )}
              </Button>
            );

            // Wrap with tooltip if disabled
            if (option.disabled && option.disabledReason) {
              return (
                <ChatAiDisabledOptionTooltip
                  key={option.id}
                  reason={option.disabledReason}
                >
                  {buttonContent}
                </ChatAiDisabledOptionTooltip>
              );
            }

            return buttonContent;
          })}
        </div>

        {/* Confirmed state message */}
        {isConfirmed && (
          <div className="pt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2Icon className="h-4 w-4 text-green-500 shrink-0" />
            <span>Option selected</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
