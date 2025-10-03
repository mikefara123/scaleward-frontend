/**
 * GitHub Integration Page
 * Handles GitHub connection and repository selection for projects
 */

import { Suspense } from "react";
import { Skeleton } from "@components/ui/skeleton";
import { PagesLayout } from "@/app/_layouts/pages-layout";
import { GitHubIntegrationFlow } from "./_components/github-integration-flow";

export default function GitHubIntegrationPage() {
  return (
    <PagesLayout 
      title="GitHub Integration" 
      description="Connect your GitHub account and link repositories to your projects"
    >
      <Suspense fallback={<Skeleton className="h-[600px] w-full" />}>
        <GitHubIntegrationFlow />
      </Suspense>
    </PagesLayout>
  );
}

