"use client";

import { Loader } from "@components/ui";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Code2, Sparkles } from "lucide-react";
import type { ProcessingEvent } from "../types";

type Props = {
  events: ProcessingEvent[];
  isProcessing: boolean;
};

export function ChatAiProcessingStatus({ events, isProcessing }: Props) {
  if (!isProcessing || events.length === 0) return null;

  return (
    <div className="space-y-2 py-2">
      <AnimatePresence mode="popLayout">
        {events.map((event) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            {/* Icon based on event type and status */}
            {event.type === "processing_started" && (
              <Sparkles className="size-4 animate-pulse" />
            )}
            {event.type === "function_call_started" && (
              <Code2 className="size-4 animate-pulse text-blue-500" />
            )}
            {event.type === "function_call_completed" &&
              event.status === "success" && (
                <CheckCircle2 className="size-4 text-green-500" />
              )}
            {event.type === "function_call_completed" &&
              event.status === "failed" && (
                <AlertCircle className="size-4 text-red-500" />
              )}

            {/* Event message */}
            <span
              className={`flex-1 ${
                event.status === "failed" ? "text-red-500" : ""
              }`}
            >
              {event.message}
            </span>

            {/* Progress indicator */}
            {event.progress && (
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                {event.progress}
                {event.type === "processing_started" && (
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
