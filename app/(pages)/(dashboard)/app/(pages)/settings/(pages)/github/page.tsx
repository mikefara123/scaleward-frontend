/**
 * GitHub Integration Page
 * Handles GitHub connection and repository selection for projects
 */

import { Skeleton } from "@components/ui/skeleton";
import { Suspense } from "react";
import { GitHubIntegrationFlow } from "./_components/github-integration-flow";

export default function GitHubIntegrationPage() {
  return (
    <Suspense fallback={<Skeleton className="h-[600px] w-full" />}>
      <GitHubIntegrationFlow />
    </Suspense>
  );
}
