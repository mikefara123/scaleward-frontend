"use client";

/**
 * GitHub Integration Flow
 * Shows linked repositories if any exist, otherwise shows the integration flow
 */

import { Card, CardContent, CardHeader, CardTitle } from "@components/ui/card";
import { useProjectStore } from "@store/useProjectStore";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useGetProjectRepositories, useGitHubConnection } from "../_hooks";
import { GitHubConnectionStep } from "./github-connection-step";
import { LinkedRepositoriesView } from "./linked-repositories-view";
import { RepositorySelectionStep } from "./repository-selection-step";

export function GitHubIntegrationFlow() {
  const [forceShowSelection, setForceShowSelection] = useState(false);
  const { data: connectionData, isLoading: isLoadingConnection } =
    useGitHubConnection();
  const currentProject = useProjectStore((state) => state.activeProject);
  const { data: linkedRepositories, isLoading: isLoadingRepos } =
    useGetProjectRepositories();

  const isConnected = connectionData?.connected || false;
  const hasLinkedRepos = linkedRepositories && linkedRepositories.length > 0;
  const isLoading = isLoadingConnection || isLoadingRepos;

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Loading...</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    );
  }

  // If GitHub is not connected, show connection step first
  if (!isConnected) {
    return <GitHubConnectionStep onConnected={() => {}} />;
  }

  // GitHub is connected - now check repository states
  // If user wants to add more repositories, show selection
  if (forceShowSelection) {
    return (
      <RepositorySelectionStep
        onBack={() => setForceShowSelection(false)}
        onSuccess={() => setForceShowSelection(false)}
      />
    );
  }

  // If user has linked repositories, show the linked repositories view
  if (hasLinkedRepos) {
    return (
      <LinkedRepositoriesView onAddMore={() => setForceShowSelection(true)} />
    );
  }

  // If GitHub is connected but no repositories linked, show repository selection
  return <RepositorySelectionStep />;
}
