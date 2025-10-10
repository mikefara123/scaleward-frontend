"use client";

import { Message, MessageAvatar } from "@components/ui/prompt-kit";

type WelcomePrompt = {
  text: string;
};

type ChatAiWelcomeMessageProps = {
  title?: string;
  description?: string;
  prompts?: WelcomePrompt[];
};

const defaultPrompts: WelcomePrompt[] = [
  { text: "Create a new request for authentication feature" },
  { text: "Show me my recent tasks" },
  { text: "Help me organize my project" },
];

export function ChatAiWelcomeMessage({
  title = "👋 Hello! I'm your AI assistant.",
  description = "I can help you with creating requests, managing tasks, organizing projects, and much more. Just ask me anything!",
  prompts = defaultPrompts,
}: ChatAiWelcomeMessageProps) {
  return (
    <Message className="justify-start">
      <MessageAvatar src="/avatars/ai.png" alt="AI Assistant" fallback="AI" />
      <div className="max-w-[85%] sm:max-w-[75%]">
        <div className="bg-muted text-muted-foreground rounded-lg p-4 space-y-2">
          <p className="font-medium text-foreground">{title}</p>
          <p className="text-sm">{description}</p>

          {prompts.length > 0 && (
            <div className="mt-3 pt-3 border-t border-border/50">
              <p className="text-xs text-muted-foreground font-medium mb-2">
                Try asking:
              </p>
              <ul className="text-xs text-muted-foreground space-y-1">
                {prompts.map((prompt, index) => (
                  <li key={index}>• &ldquo;{prompt.text}&rdquo;</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Message>
  );
}
