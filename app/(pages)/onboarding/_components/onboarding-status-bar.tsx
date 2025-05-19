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
import { useGetOnboardingStatus } from "../_hooks/useGetOnboardingStatus";

type Step = {
  id: number;
  title: string;
  link: string;
  completed: boolean;
};

export function OnboardingStatusBar() {
  const { data, isLoading } = useGetOnboardingStatus();

  if (isLoading || !data) {
    return (
      <div className="w-full h-12 bg-muted animate-pulse rounded-md"></div>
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

  return (
    <div className="w-full h-[var(--onboarding-statusbar-height)] px-4 sm:px-6 border-b">
      <div className="flex flex-col gap-2 justify-center h-full">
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
                      step.completed ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {step.completed ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                    <span
                      className={`text-xs hidden sm:inline ${
                        step.completed ? "font-medium" : ""
                      }`}
                    >
                      {step.title}
                    </span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent className="sm:hidden">
                  <p>{step.title}</p>
                  <p className="text-xs opacity-80">{getStepStatus(step)}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
        </div>
      </div>
    </div>
  );
}

const getStepStatus = (step: Step) => {
  if (step.completed) {
    return "Completed";
  }
  return "In Progress";
};
