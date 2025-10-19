"use client";

/**
 * Knowledge Base Main Page
 * Visual-first approach with interactive diagrams and metrics
 */

import queryKeys from "@/app/_services/query-keys";
import { Alert, AlertDescription, AlertTitle } from "@components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@components/ui/alert-dialog";
import { Button } from "@components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Progress } from "@components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@components/ui/tabs";
import { useProjectStore } from "@store/useProjectStore";
import { AlertCircle, Brain, Loader2, RefreshCw, Sparkles } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import {
  useCreateDocument,
  useGetAnalysisStatus,
  useGetArtifacts,
  useGetDocuments,
  useGetKBRepositories,
  useGetKnowledgeBase,
  useSemanticSearch,
  useTriggerAnalysis,
} from "./_hooks";
// Manual AI analysis trigger - will be recreated
import axios from "@/app/_services/axios";
import endpoints from "@/app/_services/endpoints";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  AILoadingCard,
  ApiEndpointMap,
  ArchitectureDiagram,
  AuditDashboard,
  CodeMetricsDashboard,
  CustomDocumentEditor,
  FeatureFlowCanvas,
  GitHubConnectionBadge,
  KBRepoConnectionGuard,
  RepoArchitectureDiagram,
  TechStackVisual,
  VisualOverviewDashboard,
  VisualSearchPanel,
} from "./_components";
import type {
  AnalysisStatus,
  ApiDocumentation,
  ArchitectureDiagram as ArchitectureDiagramType,
  AuditReport,
  CodeMetrics,
  FeatureMap,
  RepoArchitecture,
  TechStack,
} from "./_types";

export default function KnowledgeBasePage() {
  const activeProject = useProjectStore((state) => state.activeProject);
  const [activeTab, setActiveTab] = useState("overview");
  const [showAIConfirmDialog, setShowAIConfirmDialog] = useState(false);
  const queryClient = useQueryClient();
  const previousStatusRef = useRef<string | null>(null);
  const previousAIStatusRef = useRef<string | null>(null);

  // Fetch knowledge base for current project
  const {
    data: kbData,
    isLoading: isLoadingKB,
    error: kbError,
  } = useGetKnowledgeBase({
    projectId: activeProject?.id || 0,
    enabled: !!activeProject?.id,
  });

  const knowledgeBase = kbData?.knowledge_base;

  // Fetch current analysis status
  const { data: analysisStatus, isLoading: isLoadingStatus } =
    useGetAnalysisStatus({
      knowledgeBaseId: knowledgeBase?.id || 0,
      enabled: !!knowledgeBase?.id,
      refetchInterval: 1000, // Optional: Custom polling interval (3 seconds)
    });

  // Trigger analysis mutation
  const triggerAnalysis = useTriggerAnalysis(knowledgeBase?.id || 0);

  // Get configured repositories
  const { data: kbRepositories = [] } = useGetKBRepositories(
    knowledgeBase?.id || 0,
    !!knowledgeBase?.id
  );

  // Check if repos are configured and analysis exists
  const hasConfiguredRepos = kbRepositories.length > 0;
  const hasAnalysis =
    analysisStatus &&
    "status" in analysisStatus &&
    analysisStatus.status !== "no_analysis";

  // Check two-phase completion using dedicated status fields
  const staticAnalysisStatus = (
    analysisStatus && "static_analysis_status" in analysisStatus
      ? analysisStatus.static_analysis_status
      : "not_started"
  ) as string;
  const aiAnalysisStatus = (
    analysisStatus && "ai_analysis_status" in analysisStatus
      ? analysisStatus.ai_analysis_status
      : "not_started"
  ) as string;

  // Check if analysis is running (either static or AI phase)
  const isAnalyzing =
    (analysisStatus &&
      "status" in analysisStatus &&
      [
        "pending",
        "cloning",
        "parsing",
        "analyzing",
        "generating_docs",
      ].includes(analysisStatus.status)) ||
    aiAnalysisStatus === "in_progress" || // AI analysis is running
    aiAnalysisStatus === "pending"; // AI analysis is queued

  const isAnalysisComplete =
    analysisStatus &&
    "status" in analysisStatus &&
    analysisStatus.status === "completed" &&
    aiAnalysisStatus === "completed"; // Both phases must be completed

  // UI Phase Logic - Show different UI based on current phase
  const isStaticAnalyzing = staticAnalysisStatus === "in_progress"; // Static analysis is actively running
  const staticAnalysisComplete = staticAnalysisStatus === "completed"; // Static analysis finished
  const isAIAnalyzing = aiAnalysisStatus === "in_progress"; // AI analysis running
  const isAIComplete = aiAnalysisStatus === "completed"; // AI analysis complete
  const isFullyComplete = staticAnalysisComplete && isAIComplete; // Both phases complete

  // Log analysis statuses for debugging
  useEffect(() => {
    console.log("📊 Analysis Status Check:", {
      staticStatus: staticAnalysisStatus,
      aiStatus: aiAnalysisStatus,
      isStaticAnalyzing,
      isAIAnalyzing,
      staticComplete: staticAnalysisComplete,
      aiComplete: isAIComplete,
    });

    if (isAIAnalyzing && aiAnalysisStatus !== "in_progress") {
      console.warn(
        "⚠️ Mismatch detected: isAIAnalyzing true but aiAnalysisStatus is",
        aiAnalysisStatus
      );
    }
  }, [
    staticAnalysisStatus,
    aiAnalysisStatus,
    isStaticAnalyzing,
    isAIAnalyzing,
    staticAnalysisComplete,
    isAIComplete,
  ]); // Log when statuses change

  // Data availability check - consider static complete as having data even if counts are 0
  const hasStaticData =
    analysisStatus &&
    "files_analyzed" in analysisStatus &&
    staticAnalysisComplete; // If static analysis is complete, we have data (even if counts are 0)

  // Loading states
  const isInTransition = staticAnalysisComplete && !isAnalysisComplete; // Static done but overall not complete
  const isLoadingStaticResults = isInTransition && !hasStaticData; // Show loading card during transition without data

  // AI trigger logic - show as soon as static is complete and we have data
  const canTriggerAI =
    staticAnalysisComplete &&
    hasStaticData &&
    aiAnalysisStatus === "not_started" &&
    !isAIAnalyzing;

  // Show tabs and content when we have actual data to display
  const showQuickResults =
    (staticAnalysisComplete && hasStaticData) || isFullyComplete;

  // Only fetch static artifacts if static analysis is complete
  const shouldFetchStaticArtifacts =
    !!knowledgeBase?.id && hasConfiguredRepos && staticAnalysisComplete;

  // Only fetch AI artifacts if AI analysis is complete
  const shouldFetchAIArtifacts =
    !!knowledgeBase?.id &&
    hasConfiguredRepos &&
    aiAnalysisStatus === "completed";

  // Static artifacts (available after static analysis)
  const { data: metricsArtifact } = useGetArtifacts({
    knowledgeBaseId: knowledgeBase?.id || 0,
    artifactType: "metrics",
    enabled: shouldFetchStaticArtifacts,
  });

  const { data: techStackArtifact } = useGetArtifacts({
    knowledgeBaseId: knowledgeBase?.id || 0,
    artifactType: "tech_stack",
    enabled: shouldFetchStaticArtifacts,
  });

  const { data: repoArchitectureArtifact } = useGetArtifacts({
    knowledgeBaseId: knowledgeBase?.id || 0,
    artifactType: "repo_architecture",
    enabled: shouldFetchStaticArtifacts,
  });

  // Architecture is now available after static analysis (with ReactFlow format)
  const { data: architectureArtifact } = useGetArtifacts({
    knowledgeBaseId: knowledgeBase?.id || 0,
    artifactType: "architecture",
    enabled: shouldFetchStaticArtifacts,
  });

  // AI-dependent artifacts (only fetch when AI is done)

  const { data: featureMapArtifact } = useGetArtifacts({
    knowledgeBaseId: knowledgeBase?.id || 0,
    artifactType: "feature_map",
    enabled: shouldFetchAIArtifacts,
  });

  const { data: apiDocsArtifact } = useGetArtifacts({
    knowledgeBaseId: knowledgeBase?.id || 0,
    artifactType: "api_documentation",
    enabled: shouldFetchAIArtifacts,
  });

  const { data: auditArtifact } = useGetArtifacts({
    knowledgeBaseId: knowledgeBase?.id || 0,
    artifactType: "audit_report",
    enabled: shouldFetchAIArtifacts,
  });

  // Auto-invalidate artifact cache when analysis completes
  useEffect(() => {
    const currentStatus =
      analysisStatus && "status" in analysisStatus
        ? analysisStatus.status
        : null;
    const previousStatus = previousStatusRef.current;

    const currentAIStatus =
      analysisStatus && "ai_analysis_status" in analysisStatus
        ? analysisStatus.ai_analysis_status
        : null;
    const previousAIStatus = previousAIStatusRef.current;

    // Detect transition to completed state
    const justCompleted =
      previousStatus !== "completed" && currentStatus === "completed";

    // Detect static analysis completion (Quick Analysis done)
    const staticJustCompleted =
      analysisStatus &&
      "static_analysis_complete" in analysisStatus &&
      analysisStatus.static_analysis_complete === true &&
      previousStatus !== "completed";

    // ✅ NEW: Detect AI analysis completion
    const aiJustCompleted =
      previousAIStatus !== "completed" && currentAIStatus === "completed";

    if (justCompleted || staticJustCompleted || aiJustCompleted) {
      // Invalidate all artifact queries to force refetch
      const reason = aiJustCompleted
        ? "AI analysis completed"
        : staticJustCompleted
        ? "Static analysis completed"
        : "Overall analysis completed";
      console.log(`🔄 ${reason} - invalidating artifact cache`);
      
      queryClient.invalidateQueries({
        queryKey: queryKeys.knowledgeBase.artifacts.all,
      });

      // Also invalidate the analysis status to ensure we have the latest data
      queryClient.invalidateQueries({
        queryKey: queryKeys.knowledgeBase.status(knowledgeBase?.id || 0),
      });
    }

    // Update refs for next comparison
    previousStatusRef.current = currentStatus;
    previousAIStatusRef.current = currentAIStatus;
  }, [analysisStatus, queryClient, knowledgeBase?.id]);

  // Fetch custom documents (only if repos are configured)
  const { data: documents = [] } = useGetDocuments(
    knowledgeBase?.id || 0,
    !!knowledgeBase?.id && hasConfiguredRepos
  );

  // Document mutations
  const createDocument = useCreateDocument();
  const semanticSearch = useSemanticSearch(knowledgeBase?.id || 0);

  // Manual AI analysis trigger with confirmation
  const triggerAIAnalysis = useMutation({
    mutationFn: async () => {
      console.log("✅ User confirmed - starting AI analysis");
      const response = await axios.post(
        endpoints.knowledgeBase.comprehensiveAudit(knowledgeBase?.id || 0)
      );
      return response.data;
    },
    onMutate: async () => {
      // Show immediate loading feedback by optimistically updating the cache
      await queryClient.cancelQueries({
        queryKey: queryKeys.knowledgeBase.status(knowledgeBase?.id || 0),
      });

      // Get the previous value
      const previousStatus = queryClient.getQueryData(
        queryKeys.knowledgeBase.status(knowledgeBase?.id || 0)
      );

      // Optimistically update to show loading state immediately
      if (
        previousStatus &&
        typeof previousStatus === "object" &&
        "ai_analysis_status" in previousStatus
      ) {
        queryClient.setQueryData(
          queryKeys.knowledgeBase.status(knowledgeBase?.id || 0),
          {
            ...previousStatus,
            ai_analysis_status: "in_progress",
            current_step: "Starting AI analysis...",
          }
        );
      }

      return { previousStatus };
    },
    onSuccess: () => {
      toast.success("AI Analysis Started", {
        description:
          "Comprehensive AI analysis is now running. This may take several minutes.",
      });
      // Invalidate status to get fresh data from server
      queryClient.invalidateQueries({
        queryKey: queryKeys.knowledgeBase.status(knowledgeBase?.id || 0),
      });
      // Force immediate refetch to ensure polling starts
      queryClient.refetchQueries({
        queryKey: queryKeys.knowledgeBase.status(knowledgeBase?.id || 0),
      });
    },
    onError: (error: Error, variables, context) => {
      // Rollback optimistic update on error
      if (context?.previousStatus) {
        queryClient.setQueryData(
          queryKeys.knowledgeBase.status(knowledgeBase?.id || 0),
          context.previousStatus
        );
      }

      toast.error("Failed to Start AI Analysis", {
        description:
          error.message || "An error occurred while starting AI analysis",
      });
    },
  });

  // Handle manual analysis trigger
  const handleTriggerAnalysis = () => {
    triggerAnalysis.mutate({
      analysis_type: "manual",
      include_embeddings: true,
      include_audit: true,
    });
  };

  // Get timeline steps based on current status
  const getTimelineSteps = () => {
    if (!analysisStatus || !("status" in analysisStatus)) return [];

    const currentStatus = analysisStatus.status as AnalysisStatus;
    const steps = [
      { label: "Cloning Repository", description: "Fetching code from GitHub" },
      { label: "Parsing Structure", description: "Analyzing file structure" },
      {
        label: "AI Analysis",
        description: "Identifying components and features",
      },
      {
        label: "Generating Documentation",
        description: "Creating comprehensive docs",
      },
      { label: "Completed", description: "Analysis finished successfully" },
    ];

    const statusOrder: AnalysisStatus[] = [
      "pending",
      "cloning",
      "parsing",
      "analyzing",
      "generating_docs",
      "completed",
    ];

    const currentIndex = statusOrder.indexOf(currentStatus);

    return steps.map((step, index) => ({
      ...step,
      status:
        index < currentIndex
          ? ("completed" as const)
          : index === currentIndex
          ? ("in_progress" as const)
          : ("pending" as const),
    }));
  };

  // Loading state
  if (isLoadingKB) {
    return (
      <div className="flex h-[600px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  // Error state
  if (kbError) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Failed to load knowledge base: {kbError.message}
        </AlertDescription>
      </Alert>
    );
  }

  // No active project
  if (!activeProject) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>No Project Selected</AlertTitle>
        <AlertDescription>
          Please select a project to view its knowledge base.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="container mx-auto py-6">
      <KBRepoConnectionGuard knowledgeBaseId={knowledgeBase?.id || 0}>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight">
                  Knowledge Base
                </h1>
                {knowledgeBase?.id && (
                  <GitHubConnectionBadge knowledgeBaseId={knowledgeBase.id} />
                )}
              </div>
              <p className="text-muted-foreground mt-1">
                AI-powered codebase analysis and documentation for{" "}
                <span className="font-medium">{activeProject.name}</span>
              </p>
            </div>
            <Button
              onClick={handleTriggerAnalysis}
              disabled={
                isStaticAnalyzing || isAIAnalyzing || triggerAnalysis.isPending
              }
              size="lg"
              variant={isFullyComplete ? "outline" : "default"}
            >
              {isStaticAnalyzing || triggerAnalysis.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Static Analysis Running...
                </>
              ) : isAIAnalyzing ? (
                <>
                  <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
                  AI Analysis Running...
                </>
              ) : isFullyComplete ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Re-analyze Codebase
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  {hasAnalysis ? "Re-analyze" : "Start Static Analysis"}
                </>
              )}
            </Button>
          </div>

          {/* Static Analysis Progress - Only during static analysis */}
          {isStaticAnalyzing &&
            analysisStatus &&
            "progress_percentage" in analysisStatus && (
              <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-50 dark:border-blue-800 dark:from-blue-950/50 dark:to-cyan-950/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                    <RefreshCw className="h-5 w-5 animate-spin" />
                    Static Analysis Running
                  </CardTitle>
                  <CardDescription>
                    Analyzing code structure, components, and dependencies
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{analysisStatus.progress_percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
                        style={{
                          width: `${analysisStatus.progress_percentage}%`,
                        }}
                      />
                    </div>
                  </div>
                  {analysisStatus.current_step && (
                    <div className="text-sm text-muted-foreground">
                      <strong>Current step:</strong>{" "}
                      {analysisStatus.current_step}
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {analysisStatus.files_analyzed || 0}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Files Analyzed
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {analysisStatus.components_found || 0}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Components Found
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

          {/* Loading Static Results - Between static completion and data availability (only if AI is NOT running) */}
          {isLoadingStaticResults && !isAIAnalyzing && (
            <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-50 dark:border-blue-800 dark:from-blue-950/50 dark:to-cyan-950/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Loading Analysis Results
                </CardTitle>
                <CardDescription>
                  Static analysis completed, loading detailed results...
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center space-y-2">
                    <div className="w-12 h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mx-auto" />
                    <div className="text-xs text-muted-foreground">
                      Files Analyzed
                    </div>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="w-8 h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mx-auto" />
                    <div className="text-xs text-muted-foreground">
                      Components Found
                    </div>
                  </div>
                </div>
                <div className="text-sm text-blue-600 dark:text-blue-400 text-center">
                  ⏳ Preparing static analysis data for display...
                </div>
              </CardContent>
            </Card>
          )}

          {/* Analysis Complete State */}
          {isFullyComplete && (
            <Card className="border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 dark:border-green-800 dark:from-green-950/50 dark:to-emerald-950/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-300">
                  ✅ Analysis Complete
                </CardTitle>
                <CardDescription>
                  Both static and AI analysis have completed successfully
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {analysisStatus && "files_analyzed" in analysisStatus
                        ? analysisStatus.files_analyzed || 0
                        : 0}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Files Analyzed
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {analysisStatus && "components_found" in analysisStatus
                        ? analysisStatus.components_found || 0
                        : 0}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Components Found
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {analysisStatus && "features_identified" in analysisStatus
                        ? analysisStatus.features_identified || 0
                        : 0}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Features Mapped
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {analysisStatus && "api_endpoints_found" in analysisStatus
                        ? analysisStatus.api_endpoints_found || 0
                        : 0}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      API Endpoints
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Manual AI Analysis Trigger */}
          {canTriggerAI && !isAIAnalyzing && (
            <Card className="border-purple-200 bg-gradient-to-r from-purple-50 to-indigo-50 dark:border-purple-800 dark:from-purple-950/50 dark:to-indigo-950/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
                  <Sparkles className="h-5 w-5" />
                  Ready for AI Analysis
                </CardTitle>
                <CardDescription>
                  Static analysis is complete! You can now run comprehensive AI
                  analysis for deeper insights.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-sm text-muted-foreground">
                    AI analysis will provide:
                  </div>
                  <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                    <li>Detailed architecture insights</li>
                    <li>Feature descriptions & business flows</li>
                    <li>API documentation generation</li>
                    <li>Code quality recommendations & security audit</li>
                  </ul>
                  <Button
                    onClick={() => {
                      console.log(
                        "🎯 AI Analysis button clicked - will show confirmation"
                      );
                      setShowAIConfirmDialog(true);
                    }}
                    disabled={triggerAIAnalysis.isPending || isAIAnalyzing}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                  >
                    {triggerAIAnalysis.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Starting AI Analysis...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Start AI Analysis
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* AI Progress Card - Show ONLY when static is complete AND AI is running */}
          {isAIAnalyzing && staticAnalysisComplete && !isStaticAnalyzing && (
            <Card className="border-purple-500 bg-gradient-to-br from-purple-50 to-transparent dark:from-purple-950/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
                  <Brain className="h-5 w-5 animate-pulse" />
                  AI Analysis In Progress
                </CardTitle>
                <CardDescription>
                  Analyzing your codebase with AI -{" "}
                  {analysisStatus && "current_step" in analysisStatus
                    ? analysisStatus.current_step
                    : "Processing..."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-semibold">
                      {analysisStatus && "progress_percentage" in analysisStatus
                        ? analysisStatus.progress_percentage
                        : 0}
                      %
                    </span>
                  </div>
                  <Progress
                    value={
                      analysisStatus && "progress_percentage" in analysisStatus
                        ? analysisStatus.progress_percentage
                        : 0
                    }
                    className="h-2"
                  />
                  <p className="text-xs text-muted-foreground">
                    This usually takes 2-5 minutes. You can continue working
                    while we analyze.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Main Tabs - Show after Quick Analysis completes */}
          {showQuickResults && (
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="space-y-4"
            >
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                {showQuickResults && (
                  <TabsTrigger value="architecture">
                    Architecture
                    {!isAIComplete && (
                      <Sparkles
                        className={`ml-2 h-3 w-3 ${
                          isAIAnalyzing
                            ? "animate-pulse text-purple-500"
                            : canTriggerAI
                            ? "text-yellow-500"
                            : "text-gray-400"
                        }`}
                      />
                    )}
                  </TabsTrigger>
                )}
                {showQuickResults && (
                  <TabsTrigger value="features">
                    Features & Flows
                    {!isAIComplete && (
                      <Sparkles
                        className={`ml-2 h-3 w-3 ${
                          isAIAnalyzing
                            ? "animate-pulse text-purple-500"
                            : canTriggerAI
                            ? "text-yellow-500"
                            : "text-gray-400"
                        }`}
                      />
                    )}
                  </TabsTrigger>
                )}
                {showQuickResults && (
                  <TabsTrigger value="api">
                    API Explorer
                    {!isAIComplete && (
                      <Sparkles
                        className={`ml-2 h-3 w-3 ${
                          isAIAnalyzing
                            ? "animate-pulse text-purple-500"
                            : canTriggerAI
                            ? "text-yellow-500"
                            : "text-gray-400"
                        }`}
                      />
                    )}
                  </TabsTrigger>
                )}
                {showQuickResults && (
                  <TabsTrigger value="metrics">Code Insights</TabsTrigger>
                )}
                {isAIComplete && auditArtifact && (
                  <TabsTrigger value="audit">Audit Dashboard</TabsTrigger>
                )}
                {isAIComplete && (
                  <TabsTrigger value="search">Search</TabsTrigger>
                )}
                {hasConfiguredRepos && (
                  <TabsTrigger value="documents">Custom Knowledge</TabsTrigger>
                )}
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-4">
                <VisualOverviewDashboard
                  analysis={
                    analysisStatus && "id" in analysisStatus
                      ? analysisStatus
                      : null
                  }
                  isLoading={isLoadingStaticResults}
                />

                {/* Repository Architecture (Quick Analysis) */}
                {
                  (repoArchitectureArtifact?.data?.data && (
                    <>
                      <RepoArchitectureDiagram
                        data={
                          repoArchitectureArtifact.data
                            .data as unknown as RepoArchitecture
                        }
                      />
                    </>
                  )) as React.ReactNode
                }

                {/* Tech Stack Section */}
                {
                  (techStackArtifact?.data?.data && (
                    <TechStackVisual
                      techStack={
                        techStackArtifact.data.data as unknown as TechStack
                      }
                    />
                  )) as React.ReactNode
                }

                {!hasAnalysis && !isAnalyzing && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Get Started</CardTitle>
                      <CardDescription>
                        Analyze your codebase to generate comprehensive
                        documentation and insights
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        Click the &quot;Analyze Codebase&quot; button to start
                        the AI-powered analysis. This process will:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        <li>Clone and parse your repository structure</li>
                        <li>
                          Identify components, features, and architecture
                          patterns
                        </li>
                        <li>Generate embeddings for semantic search</li>
                        <li>Create comprehensive documentation</li>
                        <li>Perform code quality and security audits</li>
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Architecture Tab */}
              <TabsContent value="architecture" className="space-y-4">
                {/* Repository Architecture (Multi-repo) */}
                {repoArchitectureArtifact?.data?.data ? (
                  <RepoArchitectureDiagram
                    data={
                      repoArchitectureArtifact.data
                        .data as unknown as RepoArchitecture
                    }
                  />
                ) : null}

                {/* Component Architecture (Single-repo) */}
                {architectureArtifact?.data?.data
                  ? (() => {
                      const archData = architectureArtifact.data
                        .data as unknown as ArchitectureDiagramType;
                      return Array.isArray(archData.nodes) &&
                        archData.nodes.length > 0 ? (
                        <ArchitectureDiagram data={archData} />
                      ) : null;
                    })()
                  : null}
                {!architectureArtifact?.data?.data &&
                !repoArchitectureArtifact?.data?.data ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>System Architecture</CardTitle>
                      <CardDescription>
                        No architecture data available
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                        <p>Run analysis to generate architecture diagram</p>
                      </div>
                    </CardContent>
                  </Card>
                ) : null}
              </TabsContent>

              {/* Features Tab */}
              <TabsContent value="features" className="space-y-4">
                {featureMapArtifact?.data?.data ? (
                  <FeatureFlowCanvas
                    featureMap={featureMapArtifact.data.data as FeatureMap}
                  />
                ) : isAIAnalyzing ? (
                  <AILoadingCard
                    title="Features & Business Flows"
                    description="AI is identifying features and mapping business flows"
                    estimatedTime="3-7 minutes"
                  />
                ) : canTriggerAI ? (
                  <Card className="border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-yellow-700 dark:text-yellow-300">
                        <Sparkles className="h-5 w-5" />
                        Features & Business Flows
                      </CardTitle>
                      <CardDescription>
                        AI analysis required to identify business features and
                        user flows
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Start AI analysis to identify business features, user
                        flows, and functional requirements from your codebase.
                      </p>
                      <Button
                        onClick={() => {
                          console.log(
                            "🎯 [Features Tab] AI Analysis button clicked - will show confirmation"
                          );
                          setShowAIConfirmDialog(true);
                        }}
                        disabled={triggerAIAnalysis.isPending || isAIAnalyzing}
                        variant="outline"
                        className="border-yellow-300 text-yellow-700 hover:bg-yellow-100 dark:border-yellow-700 dark:text-yellow-300"
                      >
                        <Sparkles className="mr-2 h-4 w-4" />
                        Start AI Analysis
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle>Features & Business Flows</CardTitle>
                      <CardDescription>
                        Visual representation of application features
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                        Run static analysis first to identify features
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* API Explorer Tab */}
              <TabsContent value="api" className="space-y-4">
                {apiDocsArtifact?.data?.data ? (
                  <ApiEndpointMap
                    apiDocs={apiDocsArtifact.data.data as ApiDocumentation}
                  />
                ) : isAIAnalyzing ? (
                  <AILoadingCard
                    title="API Explorer"
                    description="AI is discovering endpoints and generating API documentation"
                    estimatedTime="2-4 minutes"
                  />
                ) : canTriggerAI ? (
                  <Card className="border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-yellow-700 dark:text-yellow-300">
                        <Sparkles className="h-5 w-5" />
                        API Explorer
                      </CardTitle>
                      <CardDescription>
                        AI analysis required to generate comprehensive API
                        documentation
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Start AI analysis to discover API endpoints, generate
                        documentation, and create interactive API explorer.
                      </p>
                      <Button
                        onClick={() => {
                          console.log(
                            "🎯 [API Tab] AI Analysis button clicked - will show confirmation"
                          );
                          setShowAIConfirmDialog(true);
                        }}
                        disabled={triggerAIAnalysis.isPending || isAIAnalyzing}
                        variant="outline"
                        className="border-yellow-300 text-yellow-700 hover:bg-yellow-100 dark:border-yellow-700 dark:text-yellow-300"
                      >
                        <Sparkles className="mr-2 h-4 w-4" />
                        Start AI Analysis
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle>API Explorer</CardTitle>
                      <CardDescription>
                        Interactive API documentation and endpoint explorer
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                        Run static analysis first to discover API endpoints
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Code Insights Tab */}
              <TabsContent value="metrics" className="space-y-4">
                {metricsArtifact?.data?.data ? (
                  <CodeMetricsDashboard
                    metrics={metricsArtifact.data.data as CodeMetrics}
                  />
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle>Code Insights</CardTitle>
                      <CardDescription>
                        Visual metrics and quality indicators
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                        {hasAnalysis
                          ? "Loading metrics data..."
                          : "Run analysis to generate code metrics"}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Audit Dashboard Tab */}
              <TabsContent value="audit" className="space-y-4">
                {auditArtifact?.data?.data ? (
                  <AuditDashboard
                    audit={auditArtifact.data.data as AuditReport}
                  />
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle>Audit Dashboard</CardTitle>
                      <CardDescription>
                        Security and quality audit results with visualizations
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[400px] flex flex-col items-center justify-center text-center">
                        <p className="text-muted-foreground">
                          {hasAnalysis
                            ? "Comprehensive audit will be available when AI analysis completes..."
                            : "Run analysis to generate audit report"}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Semantic Search Tab */}
              <TabsContent value="search" className="space-y-4">
                {hasAnalysis ? (
                  <VisualSearchPanel
                    knowledgeBaseId={knowledgeBase?.id || 0}
                    onSearch={async (query) => {
                      const result = await semanticSearch.mutateAsync({
                        query,
                        n_results: 5,
                      });
                      return result;
                    }}
                  />
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle>Semantic Search</CardTitle>
                      <CardDescription>
                        Search your codebase using natural language
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                        Run analysis first to enable semantic search
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Custom Knowledge Tab */}
              <TabsContent value="documents" className="space-y-4">
                <CustomDocumentEditor
                  documents={documents}
                  knowledgeBaseId={knowledgeBase?.id || 0}
                  onCreateDocument={(data) => createDocument.mutate(data)}
                  isCreating={createDocument.isPending}
                />
              </TabsContent>
            </Tabs>
          )}
        </div>
      </KBRepoConnectionGuard>

      {/* AI Analysis Confirmation Dialog */}
      <AlertDialog
        open={showAIConfirmDialog}
        onOpenChange={setShowAIConfirmDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              Start AI Analysis?
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-3">
              <p>
                This will perform comprehensive AI-powered analysis including:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Detailed architecture insights</li>
                <li>Feature descriptions & business flows</li>
                <li>API documentation generation</li>
                <li>Code quality recommendations & security audit</li>
              </ul>
              <p className="text-sm font-medium text-muted-foreground">
                This may take several minutes. Continue?
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                console.log("✅ User confirmed - triggering AI analysis");
                triggerAIAnalysis.mutate();
              }}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Start AI Analysis
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
