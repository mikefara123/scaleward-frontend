"use client";

import { Button } from "@components/ui";
import {
  PromptInput,
  PromptInputAction,
  PromptInputActions,
  PromptInputTextarea,
} from "@components/ui/prompt-kit";
import { ArrowUp, Square } from "lucide-react";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";

type Props = {
  sendMessage: (message: string) => boolean;
  isReady: boolean;
  isProcessing?: boolean;
};

export type ChatAiPromptInputRef = {
  focus: () => void;
};

export const ChatAiPromptInput = forwardRef<ChatAiPromptInputRef, Props>(
  ({ sendMessage, isReady, isProcessing = false }, ref) => {
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Expose focus method via ref
    useImperativeHandle(ref, () => ({
      focus: () => {
        textareaRef.current?.focus();
      },
    }));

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
            ref={textareaRef}
            data-testid="chat-input"
            placeholder={
              isProcessing
                ? "AI is responding..."
                : !isReady
                ? "Connecting..."
                : "Ask me anything..."
            }
            disabled={isDisabled}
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
);

ChatAiPromptInput.displayName = "ChatAiPromptInput";
