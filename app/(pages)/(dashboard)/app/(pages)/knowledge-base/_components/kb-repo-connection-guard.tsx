/**
 * Knowledge Base Repository Connection Guard
 * Checks for GitHub connection and configured repositories
 * Shows appropriate flow based on state
 */

"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@components/ui/card";
import { Button } from "@components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@components/ui/alert";
import { Loader2, Github, AlertCircle, GitBranch, ArrowRight } from "lucide-react";
import { KBRepoSelector } from "./kb-repo-selector";
import { KBErrorState } from "./kb-error-states";
import { useGitHubConnection } from "@profile/_hooks";
import { useGetKBRepositories } from "../_hooks";
import { useGetProjectRepositories } from "@integrations/github/_hooks";
import { useProjectStore } from "@store/useProjectStore";
import { Badge } from "@components/ui/badge";
import Link from "next/link";

type KBRepoConnectionGuardProps = {
  knowledgeBaseId: number;
  children: React.ReactNode;
  onRepositoriesConfigured?: () => void;
};

export function KBRepoConnectionGuard({
  knowledgeBaseId,
  children,
  onRepositoriesConfigured,
}: KBRepoConnectionGuardProps) {
  const [showSelector, setShowSelector] = useState(false);
  const activeProject = useProjectStore((state) => state.activeProject);

  // Check GitHub connection
  const { data: connectionData, isLoading: isLoadingConnection } = useGitHubConnection();

  // Check project repositories (linked in integrations)
  const { data: projectRepos, isLoading: isLoadingProjectRepos } = useGetProjectRepositories(
    activeProject?.id
  );

  // Check configured repositories for this KB
  const { data: kbRepos, isLoading: isLoadingRepos, refetch: refetchRepos } = useGetKBRepositories(
    knowledgeBaseId,
    !!knowledgeBaseId
  );

  const isConnected = connectionData?.connected || false;
  const hasProjectRepos = projectRepos && projectRepos.length > 0;
  const hasConfiguredRepos = kbRepos && kbRepos.length > 0;

  const handleSelectorComplete = () => {
    setShowSelector(false);
    refetchRepos();
    if (onRepositoriesConfigured) {
      onRepositoriesConfigured();
    }
  };

  // Loading state
  if (isLoadingConnection || isLoadingProjectRepos || isLoadingRepos) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  // Scenario 1: GitHub not connected
  if (!isConnected) {
    return <KBErrorState type="github_not_connected" />;
  }

  // Scenario 2: GitHub connected but no project repos linked
  if (!hasProjectRepos) {
    return (
      <KBErrorState
        type="no_project_repos"
        additionalInfo={
          <div className="text-sm text-muted-foreground text-center">
            <p>
              You have <strong>{projectRepos?.length || 0}</strong> repositories
              linked to this project.
            </p>
          </div>
        }
      />
    );
  }

  // Scenario 3: Connected, has project repos, but no KB repos configured
  if (!hasConfiguredRepos && !showSelector) {
    return (
      <div className="container mx-auto py-6">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <GitBranch className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Select Repositories to Analyze</CardTitle>
            <CardDescription>
              Choose 1-4 repositories from {projectRepos?.length || 0} linked to this project
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Multi-Repository Support:</strong> You can analyze up to 4
                repositories together. This is perfect for projects with separate
                frontend and backend repos, or microservices architecture.
              </AlertDescription>
            </Alert>

            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <h4 className="text-sm font-semibold">What happens next:</h4>
              <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-1">
                <li>Select your repositories and branches</li>
                <li>Click &quot;Analyze Codebase&quot;</li>
                <li>System automatically detects repository types</li>
                <li>Watch real-time progress across all repos</li>
                <li>Explore combined insights and visualizations</li>
              </ol>
            </div>

            <div className="flex justify-center pt-4">
              <Button size="lg" onClick={() => setShowSelector(true)}>
                Select Repositories
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show repository selector
  if (showSelector) {
    return (
      <div className="container mx-auto py-6">
        <KBRepoSelector
          knowledgeBaseId={knowledgeBaseId}
          onComplete={handleSelectorComplete}
        />
      </div>
    );
  }

  // Scenario 4: Repos configured - show main content with repo info
  return (
    <div className="space-y-4">
      {/* Configured Repos Header */}
      <Card className="bg-muted/30">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h4 className="text-sm font-medium">
                Analyzing {kbRepos?.length || 0} Repository(ies)
              </h4>
              <div className="flex flex-wrap gap-2">
                {kbRepos?.map((repo) => (
                  <Badge key={repo.id} variant="secondary" className="gap-1">
                    {repo.repo_name}
                    <span className="text-xs text-muted-foreground">
                      /{repo.branch}
                    </span>
                    {repo.repository_type !== "unknown" && (
                      <span className="ml-1 text-xs">
                        • {repo.repository_type}
                      </span>
                    )}
                  </Badge>
                ))}
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSelector(true)}
            >
              Re-configure
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      {children}
    </div>
  );
}

