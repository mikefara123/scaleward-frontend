"use client";

/**
 * Knowledge Base Main Page
 * Visual-first approach with interactive diagrams and metrics
 */

import { useState } from "react";
import { useProjectStore } from "@store/useProjectStore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@components/ui/card";
import { Button } from "@components/ui/button";
import { Loader2, RefreshCw, AlertCircle, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@components/ui/alert";
import {
  useGetKnowledgeBase,
  useGetAnalysisStatus,
  useTriggerAnalysis,
  useGetArtifacts,
  useGetDocuments,
  useCreateDocument,
  useUpdateDocument,
  useDeleteDocument,
  useTriggerComprehensiveAudit,
  useSemanticSearch,
  useGetKBRepositories,
} from "./_hooks";
import {
  VisualOverviewDashboard,
  ArchitectureDiagram,
  CodeMetricsDashboard,
  TechStackVisual,
  ProgressTimeline,
  AuditDashboard,
  ApiEndpointMap,
  FeatureFlowCanvas,
  CustomDocumentEditor,
  VisualSearchPanel,
  KBRepoConnectionGuard,
  GitHubConnectionBadge,
  DualAnalysisProgress,
  AILoadingCard,
  AILoadingIndicator,
  RepoArchitectureDiagram,
} from "./_components";
import type {
  ArchitectureDiagram as ArchitectureDiagramType,
  CodeMetrics,
  TechStack,
  AnalysisStatus,
  AuditReport,
  ApiDocumentation,
  FeatureMap,
  RepoArchitecture,
} from "./_types";

export default function KnowledgeBasePage() {
  const activeProject = useProjectStore((state) => state.activeProject);
  const [activeTab, setActiveTab] = useState("overview");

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
  const {
    data: analysisStatus,
    isLoading: isLoadingStatus,
  } = useGetAnalysisStatus({
    knowledgeBaseId: knowledgeBase?.id || 0,
    enabled: !!knowledgeBase?.id,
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
  const hasAnalysis = analysisStatus && "status" in analysisStatus && analysisStatus.status !== "no_analysis";
  const isAnalyzing = analysisStatus && "status" in analysisStatus && 
    ["pending", "cloning", "parsing", "analyzing", "generating_docs"].includes(analysisStatus.status);
  const isAnalysisComplete = analysisStatus && "status" in analysisStatus && analysisStatus.status === "completed";
  
  // Check two-phase completion
  const staticAnalysisComplete = Boolean(analysisStatus && "static_analysis_complete" in analysisStatus && analysisStatus.static_analysis_complete);
  const aiAnalysisStatus = (analysisStatus && "ai_analysis_status" in analysisStatus ? analysisStatus.ai_analysis_status : "pending") as string;
  
  // Show Quick Analysis results as soon as static analysis completes
  const showQuickResults = staticAnalysisComplete || isAnalysisComplete;

  // Only fetch static artifacts if static analysis is complete
  const shouldFetchStaticArtifacts = 
    !!knowledgeBase?.id && 
    hasConfiguredRepos && 
    staticAnalysisComplete;

  // Only fetch AI artifacts if AI analysis is complete
  const shouldFetchAIArtifacts = 
    !!knowledgeBase?.id && 
    hasConfiguredRepos && 
    (aiAnalysisStatus === "completed");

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

  // AI-dependent artifacts (only fetch when AI is done)
  const { data: architectureArtifact } = useGetArtifacts({
    knowledgeBaseId: knowledgeBase?.id || 0,
    artifactType: "architecture",
    enabled: shouldFetchAIArtifacts,
  });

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

  // Fetch custom documents (only if repos are configured)
  const { data: documents = [] } = useGetDocuments(
    knowledgeBase?.id || 0,
    !!knowledgeBase?.id && hasConfiguredRepos
  );

  // Document mutations
  const createDocument = useCreateDocument();
  const comprehensiveAudit = useTriggerComprehensiveAudit(knowledgeBase?.id || 0);
  const semanticSearch = useSemanticSearch(knowledgeBase?.id || 0);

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
      { label: "AI Analysis", description: "Identifying components and features" },
      { label: "Generating Documentation", description: "Creating comprehensive docs" },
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
            <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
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
          disabled={isAnalyzing || triggerAnalysis.isPending}
          size="lg"
        >
          {isAnalyzing || triggerAnalysis.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              {hasAnalysis ? "Re-analyze" : "Analyze Codebase"}
            </>
          )}
        </Button>
      </div>

      {/* Dual Analysis Progress Cards */}
      {isAnalyzing && analysisStatus && "progress_percentage" in analysisStatus && (
        <DualAnalysisProgress
          status={analysisStatus.status}
          progress={analysisStatus.progress_percentage}
          currentStep={analysisStatus.current_step}
          staticComplete={staticAnalysisComplete}
          aiStatus={aiAnalysisStatus}
          repositories={kbRepositories.map((repo) => ({
            id: repo.id,
            repo_name: repo.repo_name,
            branch: repo.branch,
            repository_type: repo.repository_type_display,
            is_primary: repo.is_primary,
          }))}
          startedAt={analysisStatus.started_at || undefined}
          filesAnalyzed={analysisStatus.files_analyzed}
          componentsFound={analysisStatus.components_found}
        />
      )}

      {/* Main Tabs - Show after Quick Analysis completes */}
      {showQuickResults && (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">
              Overview
              {aiAnalysisStatus !== "completed" && !isAnalysisComplete && (
                <Sparkles className="ml-2 h-3 w-3 animate-pulse text-purple-500" />
              )}
            </TabsTrigger>
            {showQuickResults && (
              <TabsTrigger value="architecture">
                Architecture
                {aiAnalysisStatus !== "completed" && (
                  <Sparkles className="ml-2 h-3 w-3 animate-pulse text-purple-500" />
                )}
              </TabsTrigger>
            )}
            {showQuickResults && (
              <TabsTrigger value="features">
                Features & Flows
                {aiAnalysisStatus !== "completed" && (
                  <Sparkles className="ml-2 h-3 w-3 animate-pulse text-purple-500" />
                )}
              </TabsTrigger>
            )}
            {showQuickResults && (
              <TabsTrigger value="api">
                API Explorer
                {aiAnalysisStatus !== "completed" && (
                  <Sparkles className="ml-2 h-3 w-3 animate-pulse text-purple-500" />
                )}
              </TabsTrigger>
            )}
            {showQuickResults && (
              <TabsTrigger value="metrics">Code Insights</TabsTrigger>
            )}
            {isAnalysisComplete && auditArtifact && (
              <TabsTrigger value="audit">Audit Dashboard</TabsTrigger>
            )}
            {isAnalysisComplete && (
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
              analysisStatus && "id" in analysisStatus ? analysisStatus : null
            }
          />

          {/* Repository Architecture (Quick Analysis) */}
          {repoArchitectureArtifact?.data && (
            <RepoArchitectureDiagram data={repoArchitectureArtifact.data as RepoArchitecture} />
          )}

          {/* Tech Stack Section */}
          {techStackArtifact?.data && (
            <TechStackVisual techStack={techStackArtifact.data as TechStack} />
          )}

          {!hasAnalysis && !isAnalyzing && (
            <Card>
              <CardHeader>
                <CardTitle>Get Started</CardTitle>
                <CardDescription>
                  Analyze your codebase to generate comprehensive documentation
                  and insights
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Click the &quot;Analyze Codebase&quot; button to start the AI-powered
                  analysis. This process will:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Clone and parse your repository structure</li>
                  <li>Identify components, features, and architecture patterns</li>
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
          {architectureArtifact?.data ? (
            <ArchitectureDiagram
              data={architectureArtifact.data as ArchitectureDiagramType}
            />
          ) : aiAnalysisStatus !== "completed" && staticAnalysisComplete ? (
            <AILoadingCard
              title="Architecture Diagram"
              description="AI is analyzing system architecture and component relationships"
              estimatedTime="2-5 minutes"
            />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Architecture Diagram</CardTitle>
                <CardDescription>
                  Interactive visualization of system architecture
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                  {hasAnalysis
                    ? "Loading architecture data..."
                    : "Run analysis to generate architecture diagram"}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Features Tab */}
        <TabsContent value="features" className="space-y-4">
          {featureMapArtifact?.data ? (
            <FeatureFlowCanvas featureMap={featureMapArtifact.data as FeatureMap} />
          ) : aiAnalysisStatus !== "completed" && staticAnalysisComplete ? (
            <AILoadingCard
              title="Features & Business Flows"
              description="AI is identifying features and mapping business flows"
              estimatedTime="3-7 minutes"
            />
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
                  {hasAnalysis
                    ? "Loading feature data..."
                    : "Run analysis to identify features"}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* API Explorer Tab */}
        <TabsContent value="api" className="space-y-4">
          {apiDocsArtifact?.data ? (
            <ApiEndpointMap apiDocs={apiDocsArtifact.data as ApiDocumentation} />
          ) : aiAnalysisStatus !== "completed" && staticAnalysisComplete ? (
            <AILoadingCard
              title="API Explorer"
              description="AI is discovering endpoints and generating API documentation"
              estimatedTime="2-4 minutes"
            />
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
                  {hasAnalysis
                    ? "Loading API data..."
                    : "Run analysis to discover API endpoints"}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Code Insights Tab */}
        <TabsContent value="metrics" className="space-y-4">
          {metricsArtifact?.data ? (
            <CodeMetricsDashboard metrics={metricsArtifact.data as CodeMetrics} />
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
          {auditArtifact?.data ? (
            <AuditDashboard
              audit={auditArtifact.data as AuditReport}
              onTriggerComprehensiveAudit={() => comprehensiveAudit.mutate()}
              isComprehensiveAuditLoading={comprehensiveAudit.isPending}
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
                      ? "Loading audit data..."
                      : "Run analysis to generate audit report"}
                  </p>
                  {hasAnalysis && (
                    <Button
                      className="mt-4"
                      onClick={() => comprehensiveAudit.mutate()}
                      disabled={comprehensiveAudit.isPending}
                    >
                      {comprehensiveAudit.isPending
                        ? "Running Comprehensive Audit..."
                        : "Get Comprehensive Audit"}
                    </Button>
                  )}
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
                const result = await semanticSearch.mutateAsync({ query, n_results: 5 });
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
    </div>
  );
}
