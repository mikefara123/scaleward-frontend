"use client";

/**
 * Repository Selection Step
 * Second step: Select repositories to link to the current project
 */

import type { GitHubRepository } from "@/app/(pages)/(dashboard)/app/(pages)/settings/(pages)/version-control/(pages)/github/_types";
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
import { Checkbox } from "@components/ui/checkbox";
import { Input } from "@components/ui/input";
import { useProjectStore } from "@store/useProjectStore";
import {
  AlertCircle,
  CheckCircle2,
  GitFork,
  Globe,
  Loader2,
  Lock,
  Search,
  Star,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useGitHubRepositories, useLinkRepositories } from "../_hooks";

type RepositorySelectionStepProps = {
  onBack?: () => void;
  onSuccess?: () => void;
};

export function RepositorySelectionStep({
  onBack,
  onSuccess,
}: RepositorySelectionStepProps = {}) {
  const router = useRouter();
  const { data: repositories, isLoading, error } = useGitHubRepositories();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRepos, setSelectedRepos] = useState<Set<number>>(new Set());
  const currentProject = useProjectStore((state) => state.activeProject);
  const linkRepositories = useLinkRepositories();

  const filteredRepositories =
    repositories?.filter(
      (repo) =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        repo.description?.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

  // Debug button state
  const isButtonDisabled =
    selectedRepos.size === 0 || linkRepositories.isPending || !currentProject;
  console.log("🔘 Button State:", {
    selectedReposCount: selectedRepos.size,
    isPending: linkRepositories.isPending,
    hasProject: !!currentProject,
    isDisabled: isButtonDisabled,
  });

  const toggleRepository = (repoId: number) => {
    const newSelected = new Set(selectedRepos);
    if (newSelected.has(repoId)) {
      newSelected.delete(repoId);
    } else {
      newSelected.add(repoId);
    }
    setSelectedRepos(newSelected);
  };

  const selectAll = () => {
    setSelectedRepos(new Set(filteredRepositories.map((r) => r.id)));
  };

  const deselectAll = () => {
    setSelectedRepos(new Set());
  };

  const handleLinkRepositories = async () => {
    console.log("🔗 Link Repositories Button Clicked!");
    console.log("📦 Current Project:", currentProject);
    console.log("📚 Selected Repos:", Array.from(selectedRepos));
    console.log("📂 All Repositories:", repositories);

    if (!currentProject) {
      console.error("❌ No active project selected");
      toast.error("No active project selected");
      return;
    }

    if (selectedRepos.size === 0) {
      console.error("❌ No repositories selected");
      toast.error("Please select at least one repository");
      return;
    }

    if (!repositories) {
      console.error("❌ No repositories available");
      toast.error("No repositories available");
      return;
    }

    console.log("✅ All validation checks passed, proceeding with API call...");

    // Get full repository data for selected repos
    const selectedRepositoryData = repositories
      .filter((repo) => selectedRepos.has(repo.id))
      .map((repo) => ({
        github_repo_id: repo.id,
        github_repo_name: repo.name,
        github_repo_full_name: repo.full_name,
        github_repo_url: repo.html_url,
        clone_url: repo.clone_url,
        default_branch: repo.default_branch,
        is_private: repo.private,
        language: repo.language || undefined,
        description: repo.description || undefined,
      }));

    console.log("📤 Sending data to API:", {
      project_id: currentProject.id,
      repositories: selectedRepositoryData,
    });

    linkRepositories.mutate(
      {
        project_id: currentProject.id,
        repositories: selectedRepositoryData,
      },
      {
        onSuccess: (data) => {
          console.log("✅ API Success Response:", data);
          toast.success(
            `Successfully linked ${data.total} ${
              data.total === 1 ? "repository" : "repositories"
            } to ${currentProject.name}`
          );

          // Clear selection
          setSelectedRepos(new Set());

          // Show details if there were any errors
          if (data.errors && data.errors.length > 0) {
            toast.warning(`${data.errors.length} repositories had errors`);
          }

          // Call onSuccess callback if provided (to reset forceShowSelection)
          if (onSuccess) {
            onSuccess();
          }

          // The page will automatically update to show linked repositories
          // because the parent component checks for linked repos and forceShowSelection is reset
        },
        onError: (error: unknown) => {
          console.error("❌ API Error:", error);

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
              : "Failed to link repositories";

          console.error("❌ Error Message:", errorMessage);
          toast.error(errorMessage);
        },
      }
    );
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center justify-center h-60 space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Loading your GitHub repositories...
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700 dark:text-red-300">
              Failed to load repositories. Please try reconnecting your GitHub
              account.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!repositories || repositories.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Repositories Found</CardTitle>
          <CardDescription>
            You don&apos;t have any repositories in your GitHub account yet.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle>Select Repositories</CardTitle>
            <CardDescription>
              Choose repositories to link with your current project:{" "}
              <strong>{currentProject?.name || "No project selected"}</strong>
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{selectedRepos.size} selected</Badge>
            <Badge variant="outline">{repositories.length} total</Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Search and Bulk Actions */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search repositories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={selectAll}
            disabled={filteredRepositories.length === 0}
          >
            Select All
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={deselectAll}
            disabled={selectedRepos.size === 0}
          >
            Deselect All
          </Button>
        </div>

        {/* Repository List */}
        <div className="border rounded-lg divide-y max-h-[500px] overflow-y-auto">
          {filteredRepositories.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              No repositories match your search.
            </div>
          ) : (
            filteredRepositories.map((repo) => (
              <RepositoryItem
                key={repo.id}
                repository={repo}
                isSelected={selectedRepos.has(repo.id)}
                onToggle={() => toggleRepository(repo.id)}
              />
            ))
          )}
        </div>
      </CardContent>

      <CardFooter className="flex justify-between">
        <p className="text-sm text-muted-foreground">
          {selectedRepos.size === 0
            ? "Select repositories to continue"
            : `${selectedRepos.size} ${
                selectedRepos.size === 1 ? "repository" : "repositories"
              } selected`}
        </p>
        <Button
          onClick={(e) => {
            console.log("🖱️ Button click event triggered!", e);
            handleLinkRepositories();
          }}
          disabled={isButtonDisabled}
        >
          {linkRepositories.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Linking...
            </>
          ) : (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Link Selected Repositories
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}

type RepositoryItemProps = {
  repository: GitHubRepository;
  isSelected: boolean;
  onToggle: () => void;
};

function RepositoryItem({
  repository,
  isSelected,
  onToggle,
}: RepositoryItemProps) {
  return (
    <div
      className={`p-4 hover:bg-muted/50 transition-colors cursor-pointer ${
        isSelected ? "bg-muted/30" : ""
      }`}
      onClick={onToggle}
    >
      <div className="flex items-start gap-3">
        <Checkbox
          checked={isSelected}
          onCheckedChange={onToggle}
          className="mt-1"
          onClick={(e) => e.stopPropagation()}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-sm truncate">{repository.name}</h4>
            {repository.private ? (
              <Lock className="h-3 w-3 text-muted-foreground flex-shrink-0" />
            ) : (
              <Globe className="h-3 w-3 text-muted-foreground flex-shrink-0" />
            )}
            {repository.language && (
              <Badge variant="outline" className="text-xs">
                {repository.language}
              </Badge>
            )}
          </div>
          {repository.description && (
            <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
              {repository.description}
            </p>
          )}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3" />
              {repository.stargazers_count}
            </span>
            <span className="flex items-center gap-1">
              <GitFork className="h-3 w-3" />
              {repository.default_branch}
            </span>
            <span className="truncate">
              Updated {new Date(repository.updated_at).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
