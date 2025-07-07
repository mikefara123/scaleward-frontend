"use client";

import {
  Progress,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@components/ui";
import { routes } from "@constants/routes";
import { CheckCircle2, Circle } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { useGetOnboardingStatus } from "../_hooks/useGetOnboardingStatus";
import { NextStepButton } from "./next-step-button";

type Step = {
  id: number;
  title: string;
  link: string;
  completed: boolean;
};

const StepLabel = ({
  step,
  index,
  activeStepIndex,
  steps,
}: {
  step: Step;
  index: number;
  activeStepIndex: number;
  steps: Step[];
}) => {
  const isPreviousStepCompleted =
    index === 0 || (index > 0 && steps[index - 1].completed);

  const commonClasses = `flex items-center gap-2 ${
    step.completed || index === activeStepIndex
      ? "text-primary"
      : "text-muted-foreground"
  }`;

  const labelContent = (
    <>
      {step.completed ? (
        <CheckCircle2 className="h-4 w-4" />
      ) : (
        <Circle className="h-4 w-4" />
      )}
      <span
        className={`text-xs hidden sm:inline ${
          step.completed || index === activeStepIndex ? "font-medium" : ""
        }`}
      >
        {step.title}
      </span>
    </>
  );

  if (isPreviousStepCompleted) {
    return (
      <Link href={step.link} className={commonClasses}>
        {labelContent}
      </Link>
    );
  }

  return <div className={commonClasses}>{labelContent}</div>;
};

export function OnboardingStatusBar() {
  const { data, isLoading } = useGetOnboardingStatus();
  const pathname = usePathname();
  const router = useRouter();

  // Define steps here so we can use them in useEffect
  const steps: Step[] = useMemo(() => {
    return data?.result
      ? [
          {
            id: 1,
            title: "Create project",
            link: routes.onboarding.ai,
            completed: data.result.onboarding_steps.has_project,
          },
          {
            id: 2,
            title: "Add source code",
            link: routes.onboarding.sourceCode,
            completed: data.result.onboarding_steps.is_source_code_added,
          },
          {
            id: 3,
            title: "Add payment method",
            link: routes.onboarding.paymentMethod,
            completed: data.result.onboarding_steps.is_payment_method_added,
          },
        ]
      : [];
  }, [data?.result]);

  // Check if the user is trying to access a step they shouldn't
  useEffect(() => {
    // Only run the redirect logic if we have data
    if (!data?.result) return;

    // Get the current step index from pathname
    const currentRouteIndex = steps.findIndex((step) => step.link === pathname);

    // If not found or first step, no redirect needed
    if (currentRouteIndex <= 0) return;

    // Check if previous step is completed
    const isPreviousStepCompleted = steps[currentRouteIndex - 1].completed;

    // If previous step is not completed, redirect to the last completed step
    if (!isPreviousStepCompleted) {
      // Find the last completed step
      const lastCompletedStepIndex = steps
        .map((step, index) => ({ index, completed: step.completed }))
        .filter((item) => item.completed)
        .reduce((max, current) => (current.index > max.index ? current : max), {
          index: -1,
          completed: false,
        }).index;

      // If we found a completed step, redirect to it
      if (lastCompletedStepIndex !== -1) {
        router.push(steps[lastCompletedStepIndex].link);
      } else {
        // If no completed steps, redirect to first step
        router.push(steps[0].link);
      }
    }
  }, [pathname, router, data, steps]);

  if (isLoading || !data) {
    return (
      <div className="w-full  h-[var(--onboarding-statusbar-height)] bg-muted animate-pulse rounded-lg"></div>
    );
  }

  const { completion_percentage } = data.result;

  const getStepStatus = (step: Step) => {
    if (step.completed) {
      return "Completed";
    }
    return "Incomplete";
  };

  // Find current step based on route
  const currentStepIndex = steps.findIndex((step) => step.link === pathname);

  // If current route doesn't match any step, fall back to first incomplete step
  const fallbackCurrentStepIndex = steps.findIndex((step) => !step.completed);

  // Determine current step index
  const activeStepIndex =
    currentStepIndex !== -1
      ? currentStepIndex
      : fallbackCurrentStepIndex !== -1
      ? fallbackCurrentStepIndex
      : steps.length - 1;

  const currentStep = steps[activeStepIndex];
  const nextStepIndex = activeStepIndex + 1;
  const nextStep = nextStepIndex < steps.length ? steps[nextStepIndex] : null;
  // Check if current step is completed
  const isCurrentStepCompleted = currentStep?.completed || false;

  return (
    <div
      data-testid="onboarding-status-bar"
      className="w-full h-[var(--onboarding-statusbar-height)] px-4 sm:px-6 border rounded-lg"
    >
      <div className="flex flex-col gap-2 justify-center h-full relative pb-6">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-medium">Onboarding Progress</h3>
          <span className="text-sm text-muted-foreground">
            {completion_percentage}% Complete
          </span>
        </div>

        <Progress value={completion_percentage} className="h-2" />

        <div className="flex justify-between mt-2">
          <TooltipProvider>
            {steps.map((step, index) => (
              <Tooltip key={step.id}>
                <TooltipTrigger asChild>
                  <StepLabel
                    step={step}
                    index={index}
                    steps={steps}
                    activeStepIndex={activeStepIndex}
                  />
                </TooltipTrigger>
                <TooltipContent className="sm:hidden">
                  <p>{step.title}</p>
                  <p className="text-xs opacity-80">
                    {index === activeStepIndex
                      ? "Current Step"
                      : getStepStatus(step)}
                  </p>
                </TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
        </div>

        {nextStep && (
          <div data-testid="next-recommended-action">
            <NextStepButton
              isCurrentStepCompleted={isCurrentStepCompleted}
              nextStepLink={nextStep.link}
              nextStepTitle={nextStep.title}
            />
          </div>
        )}
      </div>
    </div>
  );
}
