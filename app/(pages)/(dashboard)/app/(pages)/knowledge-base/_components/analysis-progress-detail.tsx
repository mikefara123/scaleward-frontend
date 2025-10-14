/**
 * Detailed Analysis Progress Component
 * Shows per-repository analysis progress during codebase analysis
 */

"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@components/ui/card";
import { Progress } from "@components/ui/progress";
import { Badge } from "@components/ui/badge";
import { 
  Check, 
  Loader2, 
  GitBranch, 
  FileCode, 
  Brain,
  BookOpen,
  Clock
} from "lucide-react";
import type { AnalysisStatus as AnalysisStatusType } from "../_types";

type Repository = {
  id: number;
  repo_name: string;
  branch: string;
  repository_type: string;
  is_primary: boolean;
};

type AnalysisProgressDetailProps = {
  status: AnalysisStatusType;
  progress: number;
  currentStep: string;
  repositories: Repository[];
  startedAt?: string;
};

const statusSteps = [
  { key: "pending", label: "Queued", icon: Clock, phase: 1 },
  { key: "cloning", label: "Cloning Repositories", icon: GitBranch, phase: 1 },
  { key: "parsing", label: "Quick Analysis", icon: FileCode, phase: 1, description: "Detecting components & structure" },
  { key: "analyzing", label: "AI Analysis", icon: Brain, phase: 2, description: "Deep analysis & insights" },
  { key: "generating_docs", label: "Generating Documentation", icon: BookOpen, phase: 2 },
  { key: "completed", label: "Complete", icon: Check, phase: 2 },
];

export function AnalysisProgressDetail({
  status,
  progress,
  currentStep,
  repositories,
  startedAt,
}: AnalysisProgressDetailProps) {
  const currentStepIndex = statusSteps.findIndex(s => s.key === status);
  
  // Client-side timer that always counts (even if backend doesn't update)
  const [localElapsed, setLocalElapsed] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setLocalElapsed(prev => prev + 1);
    }, 1000); // Update every second
    
    return () => clearInterval(timer);
  }, []); // Always running while component mounted
  
  // Use backend time if available, otherwise use local timer
  const elapsedTime = startedAt 
    ? Math.round((Date.now() - new Date(startedAt).getTime()) / 1000)
    : localElapsed;
  const elapsedMinutes = Math.floor(elapsedTime / 60);
  const elapsedSeconds = elapsedTime % 60;

  // Smooth progress animation
  const [displayProgress, setDisplayProgress] = useState(progress);
  
  useEffect(() => {
    // Smoothly animate to target progress
    const interval = setInterval(() => {
      setDisplayProgress(prev => {
        if (prev < progress) {
          return Math.min(prev + 1, progress);
        } else if (prev > progress) {
          return progress; // Jump down immediately
        }
        return prev;
      });
    }, 30); // 30ms for smooth animation
    
    return () => clearInterval(interval);
  }, [progress]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
              Analyzing Codebase
            </CardTitle>
            <CardDescription>{currentStep || "Initializing..."}</CardDescription>
          </div>
          <div className="text-sm text-muted-foreground">
            <Clock className="inline h-4 w-4 mr-1" />
            {elapsedMinutes}:{elapsedSeconds.toString().padStart(2, '0')}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium">Overall Progress</span>
            <span className="text-muted-foreground">{displayProgress}%</span>
          </div>
          <Progress value={displayProgress} className="h-3" />
        </div>

        {/* Repository List */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold flex items-center gap-2">
            <GitBranch className="h-4 w-4" />
            Repositories ({repositories.length})
          </h4>
          <div className="space-y-2">
            {repositories.map((repo, index) => (
              <div
                key={repo.id}
                className="flex items-center justify-between p-3 rounded-lg border bg-muted/30"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-sm flex items-center gap-2">
                      {repo.repo_name}
                      {repo.is_primary && (
                        <Badge variant="secondary" className="text-xs">Primary</Badge>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <GitBranch className="h-3 w-3" />
                      {repo.branch}
                      {repo.repository_type !== "unknown" && (
                        <span className="ml-1">• {repo.repository_type}</span>
                      )}
                    </div>
                  </div>
                </div>
                {status === "completed" && (
                  <Check className="h-5 w-5 text-green-600" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Analysis Steps - Two Phase */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold">Analysis Steps</h4>
            {status === "analyzing" || status === "generating_docs" ? (
              <Badge variant="default" className="text-xs">
                <Brain className="h-3 w-3 mr-1" />
                AI Analysis Running
              </Badge>
            ) : status === "parsing" ? (
              <Badge variant="secondary" className="text-xs">
                <FileCode className="h-3 w-3 mr-1" />
                Quick Analysis
              </Badge>
            ) : null}
          </div>
          
          <div className="space-y-2">
            {statusSteps.map((step, index) => {
              const StepIcon = step.icon;
              const isComplete = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;
              const isPending = index > currentStepIndex;

              // Show phase separator
              const showPhaseSeparator = index > 0 && step.phase !== statusSteps[index - 1].phase;

              return (
                <div key={step.key}>
                  {showPhaseSeparator && (
                    <div className="my-3 flex items-center gap-2">
                      <div className="h-px flex-1 bg-border" />
                      <span className="text-xs text-muted-foreground font-medium">
                        Phase {step.phase}: {step.phase === 2 ? "AI Analysis (Background)" : "Quick Analysis"}
                      </span>
                      <div className="h-px flex-1 bg-border" />
                    </div>
                  )}
                  
                  <div
                    className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                      isCurrent ? "bg-primary/10 border border-primary/20" : ""
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full flex-shrink-0 ${
                        isComplete
                          ? "bg-green-600 text-white"
                          : isCurrent
                            ? "bg-primary text-primary-foreground animate-pulse"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {isComplete ? (
                        <Check className="h-4 w-4" />
                      ) : isCurrent ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <StepIcon className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-sm ${
                          isCurrent ? "font-semibold text-foreground" : isComplete ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {step.label}
                      </div>
                      {step.description && (
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {step.description}
                        </div>
                      )}
                    </div>
                    {isCurrent && step.phase === 2 && (
                      <Badge variant="outline" className="text-xs whitespace-nowrap">
                        Optional
                      </Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-sm">
          <p className="text-muted-foreground">
            <strong>Phase 1 (Quick Analysis):</strong> Completes in ~30-60 seconds. Shows components, APIs, and basic structure.
          </p>
          <p className="text-muted-foreground">
            <strong>Phase 2 (AI Analysis):</strong> Runs in background (~5-10 min). Adds detailed insights, documentation, and audit reports.
          </p>
          <p className="text-muted-foreground text-xs mt-2">
            You can view Phase 1 results immediately and navigate away - Phase 2 will continue in the background.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

