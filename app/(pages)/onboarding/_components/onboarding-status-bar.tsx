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
import { usePathname } from "next/navigation";
import { useGetOnboardingStatus } from "../_hooks/useGetOnboardingStatus";
import { NextStepButton } from "./next-step-button";

type Step = {
  id: number;
  title: string;
  link: string;
  completed: boolean;
};

export function OnboardingStatusBar() {
  const { data, isLoading } = useGetOnboardingStatus();
  const pathname = usePathname();

  if (isLoading || !data) {
    return (
      <div className="w-full  h-[var(--onboarding-statusbar-height)] bg-muted animate-pulse"></div>
    );
  }

  const { completion_percentage, onboarding_steps } = data.result;

  const steps: Step[] = [
    {
      id: 1,
      title: "Create project",
      link: routes.onboarding.ai,
      completed: onboarding_steps.has_project,
    },
    {
      id: 2,
      title: "Add source code",
      link: routes.onboarding.sourceCode,
      completed: onboarding_steps.is_source_code_added,
    },
    {
      id: 3,
      title: "Add payment method",
      link: routes.onboarding.paymentMethod,
      completed: onboarding_steps.is_payment_method_added,
    },
  ];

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
  const isCurrentStepCompleted = currentStep.completed;

  return (
    <div className="w-full h-[var(--onboarding-statusbar-height)] px-4 sm:px-6 border rounded-lg">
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
                  <Link
                    href={step.link}
                    className={`flex items-center gap-2 ${
                      step.completed || index === activeStepIndex
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {step.completed ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                    <span
                      className={`text-xs hidden sm:inline ${
                        step.completed || index === activeStepIndex
                          ? "font-medium"
                          : ""
                      }`}
                    >
                      {step.title}
                    </span>
                  </Link>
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
          <NextStepButton
            isCurrentStepCompleted={isCurrentStepCompleted}
            nextStepLink={nextStep.link}
            nextStepTitle={nextStep.title}
          />
        )}
      </div>
    </div>
  );
}

const getStepStatus = (step: Step) => {
  if (step.completed) {
    return "Completed";
  }
  return "Incomplete";
};
