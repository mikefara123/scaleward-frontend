/**
 * Dual Analysis Progress Component
 * Shows two separate cards for Quick Analysis and AI Analysis with independent progress tracking
 */

"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@components/ui/card";
import { Progress } from "@components/ui/progress";
import { Badge } from "@components/ui/badge";
import { 
  Check, 
  Loader2, 
  Zap,
  Sparkles,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Info
} from "lucide-react";
import type { AnalysisStatus as AnalysisStatusType } from "../_types";

type Repository = {
  id: number;
  repo_name: string;
  branch: string;
  repository_type: string;
  is_primary: boolean;
};

type DualAnalysisProgressProps = {
  status: AnalysisStatusType;
  progress: number;
  currentStep: string;
  staticComplete: boolean;
  aiStatus: string;
  repositories: Repository[];
  startedAt?: string;
  filesAnalyzed?: number;
  componentsFound?: number;
};

export function DualAnalysisProgress({
  status,
  progress,
  currentStep,
  staticComplete,
  aiStatus,
  repositories,
  startedAt,
  filesAnalyzed = 0,
  componentsFound = 0,
}: DualAnalysisProgressProps) {
  // Client-side timer that always counts
  const [localElapsed, setLocalElapsed] = useState(0);
  
  useEffect(() => {
    if (!startedAt || staticComplete) return;
    
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - new Date(startedAt).getTime()) / 1000);
      setLocalElapsed(elapsed);
    }, 1000);
    
    return () => clearInterval(interval);
  }, [startedAt, staticComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Determine Quick Analysis progress (0-65% maps to 0-100%)
  const quickProgress = staticComplete ? 100 : Math.min(100, Math.round((progress / 65) * 100));
  
  // Determine AI Analysis progress (65-100% maps to 0-100%)
  const aiProgress = !staticComplete ? 0 : Math.min(100, Math.round(((progress - 65) / 35) * 100));
  
  const quickAnalysisStatuses = ["pending", "cloning", "parsing"];
  const isQuickAnalyzing = quickAnalysisStatuses.includes(status) && !staticComplete;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Quick Analysis Card */}
      <Card className={staticComplete ? "border-green-500/50" : isQuickAnalyzing ? "border-primary" : ""}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {staticComplete ? (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              ) : isQuickAnalyzing ? (
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
              ) : (
                <Clock className="h-5 w-5 text-muted-foreground" />
              )}
              <CardTitle className="text-lg">Quick Analysis</CardTitle>
            </div>
            <Badge variant={staticComplete ? "default" : isQuickAnalyzing ? "secondary" : "outline"}>
              {staticComplete ? "Complete" : isQuickAnalyzing ? "In Progress" : "Pending"}
            </Badge>
          </div>
          <CardDescription>
            {staticComplete 
              ? `Completed in ${formatTime(localElapsed)}`
              : "Detecting structure, components & APIs"
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{quickProgress}%</span>
            </div>
            <Progress value={quickProgress} className="h-2" />
            {isQuickAnalyzing && (
              <p className="text-xs text-muted-foreground">{currentStep}</p>
            )}
          </div>

          {/* Stats */}
          {(filesAnalyzed > 0 || componentsFound > 0) && (
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Files Analyzed</p>
                <p className="text-2xl font-bold">{filesAnalyzed}</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Components Found</p>
                <p className="text-2xl font-bold">{componentsFound}</p>
              </div>
            </div>
          )}

          {/* Repositories */}
          {repositories.length > 0 && (
            <div className="space-y-2 pt-2">
              <p className="text-xs font-medium text-muted-foreground">Analyzing {repositories.length} repository(ies)</p>
              {repositories.map((repo) => (
                <div key={repo.id} className="flex items-center gap-2 text-xs">
                  <Zap className="h-3 w-3 text-primary" />
                  <span className="font-mono">{repo.repo_name}</span>
                  {repo.is_primary && (
                    <Badge variant="secondary" className="text-xs">Primary</Badge>
                  )}
                </div>
              ))}
            </div>
          )}

          {staticComplete && (
            <div className="flex items-center gap-2 rounded-lg bg-green-500/10 p-3 text-sm text-green-700 dark:text-green-400">
              <Check className="h-4 w-4" />
              <span>Results available below</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* AI Analysis Card */}
      <Card className={
        aiStatus === "completed" ? "border-purple-500/50" : 
        aiStatus === "in_progress" ? "border-purple-500" : 
        aiStatus === "failed" ? "border-red-500/50" :
        ""
      }>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {aiStatus === "completed" ? (
                <CheckCircle2 className="h-5 w-5 text-purple-500" />
              ) : aiStatus === "in_progress" ? (
                <Sparkles className="h-5 w-5 animate-pulse text-purple-500" />
              ) : aiStatus === "failed" ? (
                <XCircle className="h-5 w-5 text-red-500" />
              ) : aiStatus === "skipped" ? (
                <Info className="h-5 w-5 text-yellow-500" />
              ) : staticComplete ? (
                <Clock className="h-5 w-5 text-muted-foreground" />
              ) : (
                <AlertCircle className="h-5 w-5 text-muted-foreground" />
              )}
              <CardTitle className="text-lg">AI Analysis</CardTitle>
            </div>
            <Badge 
              variant={
                aiStatus === "completed" ? "default" : 
                aiStatus === "in_progress" ? "secondary" :
                aiStatus === "failed" ? "destructive" :
                aiStatus === "skipped" ? "secondary" :
                "outline"
              }
              className={
                aiStatus === "in_progress" ? "bg-purple-500" :
                aiStatus === "skipped" ? "bg-yellow-500" :
                ""
              }
            >
              {aiStatus === "completed" ? "Complete" : 
               aiStatus === "in_progress" ? "In Progress" :
               aiStatus === "failed" ? "Failed" :
               aiStatus === "skipped" ? "Skipped" :
               staticComplete ? "Queued" : "Waiting"}
            </Badge>
          </div>
          <CardDescription>
            {aiStatus === "completed" 
              ? "Enhanced insights & documentation ready"
              : aiStatus === "in_progress"
              ? "Adding AI-powered insights..."
              : aiStatus === "failed"
              ? "AI analysis encountered errors. Quick Analysis results are available."
              : aiStatus === "skipped"
              ? "AI analysis skipped. Configure API keys to enable."
              : staticComplete
              ? "Starting AI analysis..."
              : "Starts after Quick Analysis"
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{aiProgress}%</span>
            </div>
            <Progress value={aiProgress} className="h-2" />
            {aiStatus === "in_progress" && status === "analyzing" && (
              <p className="text-xs text-muted-foreground">{currentStep}</p>
            )}
          </div>

          {/* What AI Adds */}
          <div className="space-y-2 rounded-lg bg-purple-500/10 p-3">
            <p className="text-xs font-medium text-purple-700 dark:text-purple-300">AI Analysis Includes:</p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-purple-500" />
                Detailed architecture insights
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-purple-500" />
                Feature descriptions & flows
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-purple-500" />
                API documentation
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-purple-500" />
                Code quality recommendations
              </li>
            </ul>
          </div>

          {!staticComplete && (
            <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground">
              <AlertCircle className="h-4 w-4" />
              <span>Waiting for Quick Analysis to complete</span>
            </div>
          )}

          {aiStatus === "completed" && (
            <div className="flex items-center gap-2 rounded-lg bg-purple-500/10 p-3 text-sm text-purple-700 dark:text-purple-400">
              <Check className="h-4 w-4" />
              <span>Enhanced data available in tabs</span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

