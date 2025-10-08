"use client";

import { Spinner } from "@components/ui";
import { cn } from "@lib/utils";
import { AlertCircle, CheckCircle2, WifiOff } from "lucide-react";
import { useEffect, useState } from "react";

type ConnectionStatus = "connecting" | "connected" | "disconnected" | "error";

type ChatAiConnectionStatusProps = {
  status: ConnectionStatus;
};

export function ChatAiConnectionStatus({
  status,
}: ChatAiConnectionStatusProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(status !== "connected");

  useEffect(() => {
    if (status !== "connected") {
      setShouldRender(true);
      // Small delay to trigger animation
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
      // Wait for exit animation to complete before unmounting
      setTimeout(() => setShouldRender(false), 500);
    }
  }, [status]);

  if (!shouldRender) return null;

  const statusConfig = {
    connecting: {
      icon: <Spinner className="h-4 w-4 text-yellow-600" />,
      text: "Connecting to AI assistant...",
      bgGradient:
        "bg-gradient-to-r from-yellow-500/10 via-yellow-400/10 to-yellow-500/10",
      borderColor: "border-yellow-500/30",
      textColor: "text-yellow-700 dark:text-yellow-400",
      hasShimmer: true,
    },
    disconnected: {
      icon: <WifiOff className="h-4 w-4 text-red-600 dark:text-red-400" />,
      text: "Connection lost - Reconnecting...",
      bgGradient:
        "bg-gradient-to-r from-red-500/10 via-red-400/10 to-red-500/10",
      borderColor: "border-red-500/30",
      textColor: "text-red-700 dark:text-red-400",
      hasShimmer: false,
    },
    error: {
      icon: <AlertCircle className="h-4 w-4 text-red-700 dark:text-red-500" />,
      text: "Connection error - Please try again",
      bgGradient:
        "bg-gradient-to-r from-red-600/10 via-red-500/10 to-red-600/10",
      borderColor: "border-red-600/30",
      textColor: "text-red-800 dark:text-red-500",
      hasShimmer: false,
    },
    connected: {
      icon: (
        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
      ),
      text: "Connected",
      bgGradient:
        "bg-gradient-to-r from-green-500/10 via-green-400/10 to-green-500/10",
      borderColor: "border-green-500/30",
      textColor: "text-green-700 dark:text-green-400",
      hasShimmer: false,
    },
  };

  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "relative overflow-hidden shadow-lg border-b backdrop-blur-sm rounded-md transition-all duration-500",
        config.bgGradient,
        config.borderColor,
        // Slide animation
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      )}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="relative flex items-center justify-center gap-3 px-4 py-3">
        {/* Icon or Spinner with pulse animation */}
        <div
          className={cn(
            "transition-all duration-300",
            status === "connecting" && "animate-pulse"
          )}
        >
          {config.icon}
        </div>

        {/* Status Text with fade-in animation */}
        <span
          className={cn(
            "text-sm font-medium transition-all duration-300",
            config.textColor,
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
          )}
        >
          {config.text}
        </span>

        {/* Animated dots for connecting state */}
        {status === "connecting" && (
          <div className="flex gap-1">
            <span
              className="h-1 w-1 rounded-full bg-yellow-600 animate-bounce"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="h-1 w-1 rounded-full bg-yellow-600 animate-bounce"
              style={{ animationDelay: "150ms" }}
            />
            <span
              className="h-1 w-1 rounded-full bg-yellow-600 animate-bounce"
              style={{ animationDelay: "300ms" }}
            />
          </div>
        )}
      </div>

      {/* Animated shimmer effect for connecting state */}
      {config.hasShimmer && (
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent",
            "animate-[shimmer_2s_infinite]",
            "-translate-x-full"
          )}
        />
      )}

      {/* Animated progress bar for connecting state */}
      {status === "connecting" && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500/20">
          <div className="h-full bg-yellow-500/50 animate-[shimmer_1.5s_ease-in-out_infinite] w-full" />
        </div>
      )}

      {/* Pulse effect for disconnected state */}
      {status === "disconnected" && (
        <div className="absolute inset-0 animate-pulse bg-red-500/5" />
      )}
    </div>
  );
}
