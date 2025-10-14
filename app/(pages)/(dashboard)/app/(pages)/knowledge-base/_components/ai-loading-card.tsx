/**
 * AI Loading Card Component
 * Shows a loading state for components waiting for AI analysis to complete
 */

"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@components/ui/card";
import { Skeleton } from "@components/ui/skeleton";
import { Sparkles, Brain, Loader2 } from "lucide-react";

type AILoadingCardProps = {
  title: string;
  description: string;
  icon?: React.ComponentType<{ className?: string }>;
  estimatedTime?: string;
};

export function AILoadingCard({
  title,
  description,
  icon: Icon,
  estimatedTime = "2-5 minutes",
}: AILoadingCardProps) {
  return (
    <Card className="border-purple-500/30 bg-gradient-to-br from-purple-500/5 to-transparent">
      <CardHeader>
        <div className="flex items-center gap-2">
          {Icon ? <Icon className="h-5 w-5 text-purple-500" /> : <Brain className="h-5 w-5 text-purple-500" />}
          <CardTitle className="text-lg">{title}</CardTitle>
          <div className="ml-auto">
            <Sparkles className="h-5 w-5 animate-pulse text-purple-500" />
          </div>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* AI Processing Indicator */}
        <div className="flex items-center gap-3 rounded-lg bg-purple-500/10 p-4">
          <Loader2 className="h-5 w-5 animate-spin text-purple-500" />
          <div className="flex-1">
            <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
              AI Analysis in Progress
            </p>
            <p className="text-xs text-muted-foreground">
              Estimated time: {estimatedTime}
            </p>
          </div>
        </div>

        {/* Skeleton Content */}
        <div className="space-y-3">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <div className="pt-2">
            <Skeleton className="h-24 w-full" />
          </div>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        </div>

        {/* Info Message */}
        <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 p-3">
          <p className="text-xs text-muted-foreground">
            <Sparkles className="mr-1 inline h-3 w-3 text-purple-500" />
            AI is analyzing your codebase to generate detailed insights. 
            You&apos;ll see results here once the analysis completes.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * Compact AI Loading Indicator (for smaller cards/sections)
 */
export function AILoadingIndicator({ message = "AI Analysis in progress..." }: { message?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-purple-500/20 bg-purple-500/5 p-4">
      <div className="relative">
        <Sparkles className="h-5 w-5 animate-pulse text-purple-500" />
        <div className="absolute inset-0 animate-ping">
          <Sparkles className="h-5 w-5 text-purple-500 opacity-75" />
        </div>
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
          {message}
        </p>
        <p className="text-xs text-muted-foreground">
          Results will appear here when ready
        </p>
      </div>
    </div>
  );
}

