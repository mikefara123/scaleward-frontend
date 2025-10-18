/**
 * GitHub Connection Status Badge
 * Shows connection status and repository counts with quick actions
 */

"use client";

import { routes } from "@/app/_constants/routes";
import { Badge } from "@components/ui/badge";
import { Button } from "@components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@components/ui/dropdown-menu";
import { Skeleton } from "@components/ui/skeleton";
import {
  useGetProjectRepositories,
  useGitHubConnection,
} from "@settings/(pages)/version-control/(pages)/github/_hooks";
import { useProjectStore } from "@store/useProjectStore";
import {
  CheckCircle2,
  Github,
  Link as LinkIcon,
  Settings,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useGetKBRepositories } from "../_hooks";

type GitHubConnectionBadgeProps = {
  knowledgeBaseId: number;
};

export function GitHubConnectionBadge({
  knowledgeBaseId,
}: GitHubConnectionBadgeProps) {
  const activeProject = useProjectStore((state) => state.activeProject);
  const { data: connectionData, isLoading: isLoadingConnection } =
    useGitHubConnection();
  const { data: projectRepos, isLoading: isLoadingProjectRepos } =
    useGetProjectRepositories();
  const { data: kbRepos, isLoading: isLoadingKBRepos } = useGetKBRepositories(
    knowledgeBaseId,
    !!knowledgeBaseId
  );

  const isLoading =
    isLoadingConnection || isLoadingProjectRepos || isLoadingKBRepos;
  const isConnected = connectionData?.connected || false;
  const projectRepoCount = projectRepos?.length || 0;
  const kbRepoCount = kbRepos?.length || 0;

  if (isLoading) {
    return <Skeleton className="h-8 w-48" />;
  }

  if (!isConnected) {
    return (
      <Link href={routes.settings.versionControl.github}>
        <Badge
          variant="outline"
          className="gap-2 cursor-pointer hover:bg-muted"
        >
          <XCircle className="h-3 w-3 text-destructive" />
          GitHub Not Connected
        </Badge>
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2 h-8 px-3">
          <Github className="h-4 w-4" />
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1 h-5 px-2">
              <CheckCircle2 className="h-3 w-3 text-green-600" />
              <span className="text-xs">Connected</span>
            </Badge>
            <span className="text-xs text-muted-foreground">
              {kbRepoCount}/{projectRepoCount}
            </span>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex items-center gap-2">
          <Github className="h-4 w-4" />
          GitHub Integration
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        <div className="px-2 py-2 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">GitHub Account:</span>
            <Badge variant="outline" className="gap-1">
              <CheckCircle2 className="h-3 w-3 text-green-600" />
              Connected
            </Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Project Repos:</span>
            <span className="font-medium">{projectRepoCount}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">KB Configured:</span>
            <span className="font-medium">{kbRepoCount}</span>
          </div>
          {connectionData?.github_username && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Username:</span>
              <span className="font-medium">
                {connectionData.github_username}
              </span>
            </div>
          )}
        </div>

        <DropdownMenuSeparator />

        <Link href={routes.settings.versionControl.github}>
          <DropdownMenuItem className="cursor-pointer">
            <LinkIcon className="mr-2 h-4 w-4" />
            Manage Repositories
          </DropdownMenuItem>
        </Link>

        <Link href={routes.settings.versionControl.github}>
          <DropdownMenuItem className="cursor-pointer">
            <Settings className="mr-2 h-4 w-4" />
            GitHub Settings
          </DropdownMenuItem>
        </Link>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
