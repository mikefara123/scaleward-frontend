"use client";

/**
 * GitHub Integration Flow
 * Shows linked repositories if any exist, otherwise shows the integration flow
 */

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@components/ui/card";
import { Loader2 } from "lucide-react";
import { GitHubConnectionStep } from "./github-connection-step";
import { RepositorySelectionStep } from "./repository-selection-step";
import { LinkedRepositoriesView } from "./linked-repositories-view";
import { useGitHubConnection } from "@profile/_hooks";
import { useProjectStore } from "@store/useProjectStore";
import { useGetProjectRepositories } from "../_hooks";

export function GitHubIntegrationFlow() {
  const [forceShowSelection, setForceShowSelection] = useState(false);
  const { data: connectionData, isLoading: isLoadingConnection } = useGitHubConnection();
  const currentProject = useProjectStore((state) => state.activeProject);
  const { data: linkedRepositories, isLoading: isLoadingRepos } = useGetProjectRepositories(currentProject?.id);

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

  // If user wants to add more repositories, show selection
  if (forceShowSelection && isConnected) {
    return (
      <RepositorySelectionStep 
        onBack={() => setForceShowSelection(false)}
        onSuccess={() => setForceShowSelection(false)}
      />
    );
  }

  // If user has linked repositories, show the linked repositories view
  if (hasLinkedRepos) {
    return <LinkedRepositoriesView onAddMore={() => setForceShowSelection(true)} />;
  }

  // If GitHub is connected but no repositories linked, show repository selection
  if (isConnected) {
    return <RepositorySelectionStep />;
  }

  // If GitHub is not connected, show connection step
  return <GitHubConnectionStep onConnected={() => {}} />;
}

