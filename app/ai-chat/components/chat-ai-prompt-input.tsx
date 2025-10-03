"use client";

import { Button } from "@components/ui";
import {
  PromptInput,
  PromptInputAction,
  PromptInputActions,
  PromptInputTextarea,
} from "@components/ui/prompt-kit";
import { ArrowUp, Square } from "lucide-react";
import { useState } from "react";

type Props = {
  sendMessage: (message: string) => boolean;
  isReady: boolean;
  isProcessing?: boolean;
};

export function ChatAiPromptInput({
  sendMessage,
  isReady,
  isProcessing = false,
}: Props) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    if (!input.trim() || !isReady) return;

    setIsLoading(true);
    const success = sendMessage(input);

    if (success) {
      setInput("");
    }

    // Reset loading state after brief delay
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  const handleValueChange = (value: string) => {
    setInput(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const isDisabled = !isReady || isLoading || isProcessing;

  return (
    <div className="flex w-full items-center justify-center pt-2 px-4 pb-4">
      <PromptInput
        value={input}
        onValueChange={handleValueChange}
        isLoading={isLoading}
        onSubmit={handleSubmit}
        className="w-full"
      >
        <PromptInputTextarea
          data-testid="chat-input"
          placeholder={
            isProcessing
              ? "AI is responding..."
              : !isReady
              ? "Connecting..."
              : "Ask me anything..."
          }
          disabled={isDisabled}
          onKeyDown={handleKeyDown}
        />
        <PromptInputActions className="justify-end pt-2">
          <PromptInputAction
            tooltip={isLoading ? "Stop generation" : "Send message"}
          >
            <Button
              data-testid="send-button"
              variant="default"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={handleSubmit}
              disabled={isDisabled || input.length === 0}
            >
              {isLoading || isProcessing ? (
                <Square className="size-5 fill-current" />
              ) : (
                <ArrowUp className="size-5" />
              )}
            </Button>
          </PromptInputAction>
        </PromptInputActions>
      </PromptInput>
    </div>
  );
}
