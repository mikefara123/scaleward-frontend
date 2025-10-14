/**
 * Visual Timeline Component
 * Shows analysis progress with animated steps
 */

import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { cn } from "@/app/_lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@components/ui/card";

type TimelineStep = {
  label: string;
  description?: string;
  status: "completed" | "in_progress" | "pending";
};

type ProgressTimelineProps = {
  steps: TimelineStep[];
  currentStep?: string;
};

export function ProgressTimeline({ steps, currentStep }: ProgressTimelineProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Analysis Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((step, index) => {
            const isCompleted = step.status === "completed";
            const isInProgress = step.status === "in_progress";
            const isPending = step.status === "pending";
            const isLast = index === steps.length - 1;

            return (
              <div key={index} className="relative">
                {/* Timeline line */}
                {!isLast && (
                  <div
                    className={cn(
                      "absolute left-[11px] top-6 h-full w-0.5",
                      isCompleted ? "bg-primary" : "bg-muted"
                    )}
                  />
                )}

                {/* Step content */}
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div
                    className={cn(
                      "relative z-10 mt-1 flex h-6 w-6 items-center justify-center rounded-full",
                      isCompleted && "bg-primary text-primary-foreground",
                      isInProgress && "bg-primary/20",
                      isPending && "bg-muted"
                    )}
                  >
                    {isCompleted && <CheckCircle2 className="h-4 w-4" />}
                    {isInProgress && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
                    {isPending && <Circle className="h-3 w-3 text-muted-foreground" />}
                  </div>

                  {/* Text */}
                  <div className="flex-1 pt-0.5">
                    <div
                      className={cn(
                        "font-medium",
                        isCompleted && "text-foreground",
                        isInProgress && "text-primary font-semibold",
                        isPending && "text-muted-foreground"
                      )}
                    >
                      {step.label}
                    </div>
                    {step.description && (
                      <div className="text-sm text-muted-foreground mt-0.5">
                        {step.description}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

