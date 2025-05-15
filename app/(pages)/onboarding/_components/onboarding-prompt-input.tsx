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
  sendMessage: (message: string) => void;
  isReady: boolean;
};
export function OnboardingPromptInput({ sendMessage, isReady }: Props) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    setIsLoading(true);
    sendMessage(input);
    setTimeout(() => {
      setIsLoading(false);
      setInput("");
    }, 2000);
  };

  const handleValueChange = (value: string) => {
    setInput(value);
  };

  return (
    <div className="flex w-full items-center justify-center p-2">
      <PromptInput
        value={input}
        onValueChange={handleValueChange}
        isLoading={isLoading}
        onSubmit={handleSubmit}
        className="w-full max-w-(--breakpoint-md)"
      >
        <PromptInputTextarea
          placeholder="Ask About the Project..."
          disabled={!isReady}
        />
        <PromptInputActions className="justify-end pt-2">
          <PromptInputAction
            tooltip={isLoading ? "Stop generation" : "Send message"}
          >
            <Button
              variant="default"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={handleSubmit}
              disabled={isLoading || input.length === 0 || !isReady}
            >
              {isLoading ? (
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
