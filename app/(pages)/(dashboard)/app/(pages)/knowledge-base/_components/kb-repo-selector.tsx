/**
 * Knowledge Base Repository Selector
 * Multi-step flow for selecting 1-4 repositories with branches
 */

"use client";

import { routes } from "@/app/_constants/routes";
import { Alert, AlertDescription } from "@components/ui/alert";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select";
import { Skeleton } from "@components/ui/skeleton";
import { useGetProjectRepositories } from "@settings/(pages)/version-control/(pages)/github/_hooks";
import type { ProjectLinkedRepository } from "@settings/(pages)/version-control/(pages)/github/_types";
import { useProjectStore } from "@store/useProjectStore";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Link as LinkIcon,
  Plus,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useConfigureKBRepos } from "../_hooks";
import { KBRepoCard } from "./kb-repo-card";

type SelectedRepo = {
  repository: ProjectLinkedRepository;
  branch: string;
  isPrimary: boolean;
};

type KBRepoSelectorProps = {
  knowledgeBaseId: number;
  onComplete: () => void;
};

export function KBRepoSelector({
  knowledgeBaseId,
  onComplete,
}: KBRepoSelectorProps) {
  const activeProject = useProjectStore((state) => state.activeProject);
  const {
    data: projectRepos,
    isLoading,
    error,
    refetch,
  } = useGetProjectRepositories();
  const configureRepos = useConfigureKBRepos(knowledgeBaseId);

  const [selectedRepos, setSelectedRepos] = useState<SelectedRepo[]>([]);
  const [currentRepoId, setCurrentRepoId] = useState<string>("");
  const [currentBranch, setCurrentBranch] = useState("main");
  const [step, setStep] = useState<"select" | "review">("select");

  const availableRepos =
    projectRepos?.filter(
      (repo: ProjectLinkedRepository) =>
        !selectedRepos.find(
          (sr) => sr.repository.github_repo_id === repo.github_repo_id
        )
    ) || [];

  const canAddMore = selectedRepos.length < 4;
  const hasMinimum = selectedRepos.length >= 1;

  const handleAddRepository = () => {
    if (!currentRepoId) return;

    const repository = projectRepos?.find(
      (r: ProjectLinkedRepository) =>
        r.github_repo_id.toString() === currentRepoId
    );

    if (!repository) return;

    setSelectedRepos([
      ...selectedRepos,
      {
        repository,
        branch: currentBranch,
        isPrimary: selectedRepos.length === 0, // First repo is primary
      },
    ]);

    // Reset selection
    setCurrentRepoId("");
    setCurrentBranch("main");
  };

  const handleRemoveRepository = (index: number) => {
    const newRepos = selectedRepos.filter((_, i) => i !== index);
    // If we removed the primary, make the first one primary
    if (newRepos.length > 0 && !newRepos.some((r) => r.isPrimary)) {
      newRepos[0].isPrimary = true;
    }
    setSelectedRepos(newRepos);
  };

  const handleBranchChange = (index: number, newBranch: string) => {
    const newRepos = [...selectedRepos];
    newRepos[index].branch = newBranch;
    setSelectedRepos(newRepos);
  };

  const handleConfigure = async () => {
    const payload = {
      repositories: selectedRepos.map((sr, index) => ({
        github_repo_id: sr.repository.github_repo_id,
        branch: sr.branch,
        is_primary: sr.isPrimary,
      })),
    };

    configureRepos.mutate(payload, {
      onSuccess: () => {
        onComplete();
      },
    });
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-64" />
          <Skeleton className="h-4 w-96 mt-2" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <div className="text-center text-sm text-muted-foreground mt-4">
            Loading your project repositories...
          </div>
        </CardContent>
      </Card>
    );
  }

  // Error state
  if (error) {
    return (
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-5 w-5" />
            Failed to Load Repositories
          </CardTitle>
          <CardDescription>
            Unable to fetch project repositories
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {error instanceof Error
                ? error.message
                : "An unexpected error occurred"}
            </AlertDescription>
          </Alert>
          <div className="flex gap-2 justify-center">
            <Button onClick={() => refetch()} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Link href={routes.settings.versionControl.github}>
              <Button variant="default">
                <LinkIcon className="mr-2 h-4 w-4" />
                Go to Integrations
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!projectRepos || projectRepos.length === 0) {
    return (
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center mb-4">
            <LinkIcon className="h-6 w-6 text-orange-600" />
          </div>
          <CardTitle>No Repositories Available</CardTitle>
          <CardDescription>
            No GitHub repositories are linked to this project
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Before you can configure the Knowledge Base, you need to link
              GitHub repositories to your project through the Integrations page.
            </AlertDescription>
          </Alert>

          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <h4 className="text-sm font-semibold">What to do next:</h4>
            <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-1">
              <li>Go to the Integrations page</li>
              <li>Browse your GitHub repositories</li>
              <li>Select and link repositories to this project</li>
              <li>Return here to configure Knowledge Base</li>
            </ol>
          </div>

          <div className="flex justify-center">
            <Link href={routes.settings.versionControl.github}>
              <Button size="lg">
                <LinkIcon className="mr-2 h-5 w-5" />
                Link Repositories Now
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (step === "select") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            {selectedRepos.length === 0
              ? "Select Repositories to Analyze"
              : `Selected ${selectedRepos.length} Repository(ies)`}
          </CardTitle>
          <CardDescription>
            Choose 1-4 repositories for comprehensive analysis. The system will
            automatically detect repository types.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Selected Repositories */}
          {selectedRepos.length > 0 && (
            <div className="space-y-3">
              {selectedRepos.map((sr, index) => (
                <KBRepoCard
                  key={sr.repository.github_repo_id}
                  repository={sr.repository}
                  branch={sr.branch}
                  isPrimary={sr.isPrimary}
                  order={index}
                  onBranchChange={(branch) => handleBranchChange(index, branch)}
                  onRemove={() => handleRemoveRepository(index)}
                />
              ))}
            </div>
          )}

          {/* Add Repository Section */}
          {canAddMore && availableRepos.length > 0 && (
            <div className="space-y-3 pt-4 border-t">
              <h4 className="text-sm font-medium">
                {selectedRepos.length === 0
                  ? "Select your first repository"
                  : "Add another repository"}
              </h4>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Repository</label>
                  <Select
                    value={currentRepoId}
                    onValueChange={setCurrentRepoId}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose repository" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableRepos.map((repo: ProjectLinkedRepository) => (
                        <SelectItem
                          key={repo.github_repo_id}
                          value={repo.github_repo_id.toString()}
                        >
                          {repo.github_repo_full_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Branch</label>
                  <Select
                    value={currentBranch}
                    onValueChange={setCurrentBranch}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">main</SelectItem>
                      <SelectItem value="master">master</SelectItem>
                      <SelectItem value="develop">develop</SelectItem>
                      <SelectItem value="dev">dev</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button
                onClick={handleAddRepository}
                disabled={!currentRepoId}
                variant="outline"
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Repository
              </Button>
            </div>
          )}

          {/* Info Alert */}
          {selectedRepos.length === 0 && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Select at least one repository to continue. You can add up to 4
                repositories for combined analysis (e.g., frontend + backend).
              </AlertDescription>
            </Alert>
          )}
        </CardContent>

        <CardFooter className="flex justify-between">
          <div className="text-sm text-muted-foreground">
            {selectedRepos.length}/4 repositories selected
          </div>
          <Button onClick={() => setStep("review")} disabled={!hasMinimum}>
            Continue to Review
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    );
  }

  // Review Step
  return (
    <Card>
      <CardHeader>
        <CardTitle>Review Selected Repositories</CardTitle>
        <CardDescription>
          Confirm your repository selection before analysis
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-3">
          {selectedRepos.map((sr, index) => (
            <KBRepoCard
              key={sr.repository.id}
              repository={sr.repository}
              branch={sr.branch}
              isPrimary={sr.isPrimary}
              order={index}
              onBranchChange={(branch) => handleBranchChange(index, branch)}
              onRemove={() => handleRemoveRepository(index)}
            />
          ))}
        </div>

        <Alert>
          <Check className="h-4 w-4" />
          <AlertDescription>
            The system will automatically detect repository types (frontend,
            backend, mobile, etc.) during analysis.
          </AlertDescription>
        </Alert>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={() => setStep("select")}>
          Back
        </Button>
        <Button onClick={handleConfigure} disabled={configureRepos.isPending}>
          {configureRepos.isPending ? (
            <>
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
              Configuring...
            </>
          ) : (
            <>
              <Check className="mr-2 h-4 w-4" />
              Configure & Continue
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
