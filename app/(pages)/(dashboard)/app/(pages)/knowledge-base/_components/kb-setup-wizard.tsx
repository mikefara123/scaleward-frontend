/**
 * Knowledge Base Setup Wizard
 * Step-by-step guided flow for setting up GitHub integration and Knowledge Base
 */

"use client";

import { routes } from "@/app/_constants/routes";
import { Badge } from "@components/ui/badge";
import { Button } from "@components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Progress } from "@components/ui/progress";
import {
  useGetProjectRepositories,
  useGitHubConnection,
} from "@settings/(pages)/version-control/(pages)/github/_hooks";
import {
  Check,
  ChevronRight,
  GitBranch,
  Github,
  Link as LinkIcon,
} from "lucide-react";
import Link from "next/link";
import { useGetKBRepositories } from "../_hooks";

type SetupStep = "connect" | "link" | "configure" | "complete";

type KBSetupWizardProps = {
  knowledgeBaseId: number;
  onComplete?: () => void;
};

export function KBSetupWizard({
  knowledgeBaseId,
  onComplete,
}: KBSetupWizardProps) {
  const { data: connectionData } = useGitHubConnection();
  const { data: projectRepos } = useGetProjectRepositories();
  const { data: kbRepos } = useGetKBRepositories(
    knowledgeBaseId,
    !!knowledgeBaseId
  );

  const isConnected = connectionData?.connected || false;
  const hasProjectRepos = projectRepos && projectRepos.length > 0;
  const hasKBRepos = kbRepos && kbRepos.length > 0;

  // Determine current step
  const getCurrentStep = (): SetupStep => {
    if (!isConnected) return "connect";
    if (!hasProjectRepos) return "link";
    if (!hasKBRepos) return "configure";
    return "complete";
  };

  const currentStep = getCurrentStep();

  const steps = [
    {
      id: "connect",
      title: "Connect GitHub",
      description: "Link your GitHub account",
      icon: Github,
      completed: isConnected,
    },
    {
      id: "link",
      title: "Link Repositories",
      description: "Select repos for this project",
      icon: LinkIcon,
      completed: hasProjectRepos,
    },
    {
      id: "configure",
      title: "Configure Knowledge Base",
      description: "Choose repos to analyze",
      icon: GitBranch,
      completed: hasKBRepos,
    },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Setup Knowledge Base</CardTitle>
        <CardDescription>
          Follow these steps to start analyzing your codebase
        </CardDescription>
        <div className="mt-4">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted-foreground mt-2">
            Step {currentStepIndex + 1} of {steps.length}
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Steps List */}
        <div className="space-y-3">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            const isCurrent = step.id === currentStep;
            const isPast = index < currentStepIndex;

            return (
              <div
                key={step.id}
                className={`flex items-start gap-4 p-4 rounded-lg border-2 transition-colors ${
                  isCurrent
                    ? "border-primary bg-primary/5"
                    : isPast
                    ? "border-green-500/50 bg-green-500/5"
                    : "border-muted bg-muted/30"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    step.completed
                      ? "bg-green-500 text-white"
                      : isCurrent
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.completed ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <StepIcon className="h-5 w-5" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold">{step.title}</h3>
                    {step.completed && (
                      <Badge variant="secondary" className="text-xs">
                        Complete
                      </Badge>
                    )}
                    {isCurrent && (
                      <Badge variant="default" className="text-xs">
                        Current
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {step.description}
                  </p>

                  {/* Action Button */}
                  {isCurrent && (
                    <div className="mt-3">
                      {step.id === "connect" && (
                        <Link href={routes.settings.versionControl.github}>
                          <Button size="sm">
                            <Github className="mr-2 h-4 w-4" />
                            Connect GitHub
                            <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </Link>
                      )}
                      {step.id === "link" && (
                        <Link href={routes.settings.versionControl.github}>
                          <Button size="sm">
                            <LinkIcon className="mr-2 h-4 w-4" />
                            Link Repositories
                            <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        </Link>
                      )}
                      {step.id === "configure" && (
                        <Button size="sm" onClick={onComplete}>
                          <GitBranch className="mr-2 h-4 w-4" />
                          Configure Now
                          <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        {currentStep !== "complete" && (
          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold mb-2">Why these steps?</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>Connect GitHub to access your repositories securely</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>
                  Link specific repositories to keep your projects organized
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>
                  Configure up to 4 repositories for comprehensive analysis
                </span>
              </li>
            </ul>
          </div>
        )}

        {/* Completion State */}
        {currentStep === "complete" && (
          <div className="text-center py-6">
            <div className="mx-auto w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Setup Complete!</h3>
            <p className="text-sm text-muted-foreground">
              Your Knowledge Base is ready. Click &quot;Analyze Codebase&quot;
              to start the analysis.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
