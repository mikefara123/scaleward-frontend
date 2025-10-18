"use client";

/**
 * Linked Repositories View
 * Displays all GitHub repositories linked to the current project
 * Allows adding more repositories or unlinking existing ones
 */

import type { ProjectLinkedRepository } from "@/app/(pages)/(dashboard)/app/(pages)/settings/(pages)/version-control/(pages)/github/_types";
import { Badge } from "@components/ui/badge";
import { Button } from "@components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@components/ui/dialog";
import { Separator } from "@components/ui/separator";
import { routes } from "@constants/routes";
import { useProjectStore } from "@store/useProjectStore";
import {
  ExternalLink,
  GitBranch,
  Globe,
  Loader2,
  Lock,
  Package,
  Plus,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import {
  useDisconnectGitHub,
  useGetProjectRepositories,
  useGitHubConnection,
  useUnlinkRepository,
} from "../_hooks";

type LinkedRepositoriesViewProps = {
  onAddMore: () => void;
};

export function LinkedRepositoriesView({
  onAddMore,
}: LinkedRepositoriesViewProps) {
  const router = useRouter();
  const currentProject = useProjectStore((state) => state.activeProject);
  const { data: repositories, isLoading, error } = useGetProjectRepositories();
  const { data: connectionData } = useGitHubConnection();
  const unlinkRepository = useUnlinkRepository();
  const disconnectGitHub = useDisconnectGitHub();

  const [repoToUnlink, setRepoToUnlink] =
    useState<ProjectLinkedRepository | null>(null);
  const [showDisconnectConfirm, setShowDisconnectConfirm] = useState(false);

  const handleUnlink = async () => {
    if (!repoToUnlink) return;

    unlinkRepository.mutate(
      {
        repo_id: repoToUnlink.id,
      },
      {
        onSuccess: () => {
          toast.success(
            `Successfully unlinked ${repoToUnlink.github_repo_name}`
          );
          setRepoToUnlink(null);
        },
        onError: (error: unknown) => {
          const errorMessage =
            error &&
            typeof error === "object" &&
            "response" in error &&
            error.response &&
            typeof error.response === "object" &&
            "data" in error.response &&
            error.response.data &&
            typeof error.response.data === "object" &&
            "message" in error.response.data &&
            typeof error.response.data.message === "string"
              ? error.response.data.message
              : "Failed to unlink repository";

          toast.error(errorMessage);
        },
      }
    );
  };

  const handleDisconnect = () => {
    setShowDisconnectConfirm(true);
  };

  const confirmDisconnect = () => {
    disconnectGitHub.mutate(undefined, {
      onSuccess: () => {
        toast.success("GitHub disconnected successfully");
        setShowDisconnectConfirm(false);
      },
      onError: () => {
        toast.error("Failed to disconnect GitHub");
      },
    });
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <Package className="h-12 w-12 text-muted-foreground" />
            <p className="text-sm text-muted-foreground text-center">
              Failed to load repositories. Please try again later.
            </p>
            <Button
              onClick={() => router.push(routes.settings.versionControl.github)}
            >
              Go Back
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!repositories || repositories.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Repositories Linked</CardTitle>
          <CardDescription>
            You haven&apos;t linked any GitHub repositories to this project yet.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <Package className="h-16 w-16 text-muted-foreground" />
            <p className="text-sm text-muted-foreground text-center max-w-md">
              Link your GitHub repositories to enable AI-powered code analysis
              and assistance.
            </p>
            <Button onClick={onAddMore}>
              <Plus className="mr-2 h-4 w-4" />
              Link Repositories
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const githubUsername = connectionData?.github_username;

  return (
    <>
      <div className="space-y-4">
        {/* Header Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <CardTitle>Linked Repositories</CardTitle>
                <CardDescription>
                  {repositories.length}{" "}
                  {repositories.length === 1 ? "repository" : "repositories"}{" "}
                  connected to {currentProject?.name}
                  {githubUsername && (
                    <span className="ml-1">
                      • GitHub: <strong>@{githubUsername}</strong>
                    </span>
                  )}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handleDisconnect}>
                  Disconnect GitHub
                </Button>
                <Button onClick={onAddMore}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add More
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Repositories List */}
        <div className="grid gap-4 md:grid-cols-2">
          {repositories.map((repo) => (
            <RepositoryCard
              key={repo.id}
              repository={repo}
              onUnlink={() => setRepoToUnlink(repo)}
            />
          ))}
        </div>
      </div>

      {/* Unlink Confirmation Dialog */}
      <Dialog open={!!repoToUnlink} onOpenChange={() => setRepoToUnlink(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Unlink Repository?</DialogTitle>
            <DialogDescription>
              Are you sure you want to unlink{" "}
              <strong>{repoToUnlink?.github_repo_full_name}</strong> from this
              project? This action can be reversed by linking the repository
              again.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setRepoToUnlink(null)}
              disabled={unlinkRepository.isPending}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleUnlink}
              disabled={unlinkRepository.isPending}
            >
              {unlinkRepository.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Unlinking...
                </>
              ) : (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Unlink
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Disconnect GitHub Confirmation Dialog */}
      <Dialog
        open={showDisconnectConfirm}
        onOpenChange={setShowDisconnectConfirm}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Disconnect GitHub Account?</DialogTitle>
            <DialogDescription>
              Are you sure you want to disconnect your GitHub account (
              <strong>@{githubUsername}</strong>)? This will unlink all
              repositories from your projects and you&apos;ll need to reconnect
              to access your repositories again.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setShowDisconnectConfirm(false)}
              disabled={disconnectGitHub.isPending}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDisconnect}
              disabled={disconnectGitHub.isPending}
            >
              {disconnectGitHub.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Disconnecting...
                </>
              ) : (
                "Disconnect GitHub"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

type RepositoryCardProps = {
  repository: ProjectLinkedRepository;
  onUnlink: () => void;
};

function RepositoryCard({ repository, onUnlink }: RepositoryCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1 min-w-0">
            <CardTitle className="text-lg truncate">
              {repository.github_repo_name}
            </CardTitle>
            <CardDescription className="truncate">
              {repository.github_repo_full_name}
            </CardDescription>
          </div>
          <Badge
            variant={repository.is_private ? "secondary" : "outline"}
            className="ml-2 flex-shrink-0"
          >
            {repository.is_private ? (
              <>
                <Lock className="mr-1 h-3 w-3" />
                Private
              </>
            ) : (
              <>
                <Globe className="mr-1 h-3 w-3" />
                Public
              </>
            )}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {repository.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {repository.description}
          </p>
        )}

        <Separator />

        <div className="grid grid-cols-2 gap-4 text-sm">
          {repository.language && (
            <div>
              <span className="text-muted-foreground">Language</span>
              <p className="font-medium">{repository.language}</p>
            </div>
          )}
          <div>
            <span className="text-muted-foreground">Branch</span>
            <div className="flex items-center gap-1 font-medium">
              <GitBranch className="h-3 w-3" />
              {repository.default_branch}
            </div>
          </div>
        </div>

        <div className="text-xs text-muted-foreground">
          Linked {new Date(repository.created_at).toLocaleDateString()}
        </div>
      </CardContent>

      <CardFooter className="flex justify-between gap-2">
        <Button variant="outline" size="sm" asChild>
          <a
            href={repository.github_repo_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center"
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            View on GitHub
          </a>
        </Button>
        <Button variant="destructive" size="sm" onClick={onUnlink}>
          <Trash2 className="mr-2 h-4 w-4" />
          Unlink
        </Button>
      </CardFooter>
    </Card>
  );
}
