"use client";

import { Loader } from "@components/ui";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Code2, Sparkles } from "lucide-react";
import type { ProcessingEvent } from "../types";

type Props = {
  events: ProcessingEvent[];
  isProcessing: boolean;
};

export function ChatAiProcessingStatus({ events, isProcessing }: Props) {
  if (!isProcessing || events.length === 0) return null;

  // Filter out stale thinking events - they should only show when actively thinking
  const activeEvents = events.filter((event) => {
    // Always show non-thinking events
    if (event.type !== "thinking") return true;
    // Only show thinking events if we're actually processing
    return isProcessing;
  });

  if (activeEvents.length === 0) return null;

  return (
    <div className="space-y-2 py-2">
      <AnimatePresence mode="popLayout">
        {activeEvents.map((event) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            {/* Icon based on event type */}

            {event.type === "function_call" && event.status === "started" && (
              <Code2 className="size-4 animate-pulse" />
            )}
            {event.type === "function_call" && event.status === "completed" && (
              <CheckCircle2 className="size-4 text-green-500" />
            )}
            {event.type === "assistant_processing" &&
              event.status === "streaming" && (
                <Sparkles className="size-4 animate-pulse" />
              )}

            {/* Event message */}

            <span className="flex-1">{event.message}</span>

            {/* Progress indicator */}
            {event.progress && (
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                {event.progress}
                {event.type === "thinking" && (
                  <Loader variant="loading-dots" size="sm" text="" />
                )}
              </span>
            )}

            {/* Execution time */}
            {event.execution_time && (
              <span className="text-xs text-muted-foreground">
                {event.execution_time.toFixed(2)}s
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
