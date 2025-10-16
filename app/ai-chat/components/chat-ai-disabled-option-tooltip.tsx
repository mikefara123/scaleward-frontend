"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@components/ui/tooltip";
import { InfoIcon } from "lucide-react";

type ChatAiDisabledOptionTooltipProps = {
  reason: string;
  children: React.ReactNode;
};

export function ChatAiDisabledOptionTooltip({
  reason,
  children,
}: ChatAiDisabledOptionTooltipProps) {
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="relative">
            {children}
            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <InfoIcon className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          align="center"
          className="max-w-xs text-center"
        >
          <p className="text-sm">{reason}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
