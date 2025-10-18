/**
 * Knowledge Base Repository Card
 * Displays a single configured repository with branch and type
 */

import { Badge } from "@components/ui/badge";
import { Button } from "@components/ui/button";
import { Card, CardContent } from "@components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select";
import type { ProjectLinkedRepository } from "@settings/(pages)/version-control/(pages)/github/_types";
import { GitBranch, Star, X } from "lucide-react";
import type { RepositoryType } from "../_types";

type KBRepoCardProps = {
  repository: ProjectLinkedRepository;
  branch: string;
  isPrimary?: boolean;
  order: number;
  availableBranches?: string[];
  onBranchChange: (branch: string) => void;
  onRemove: () => void;
  detectedType?: RepositoryType;
  detectionConfidence?: number;
};

const getTypeColor = (type: RepositoryType) => {
  const colors: Record<RepositoryType, string> = {
    frontend: "bg-blue-500 text-white",
    backend: "bg-green-500 text-white",
    mobile: "bg-purple-500 text-white",
    monorepo: "bg-orange-500 text-white",
    fullstack: "bg-indigo-500 text-white",
    library: "bg-pink-500 text-white",
    other: "bg-gray-500 text-white",
    unknown: "bg-gray-400 text-white",
  };
  return colors[type] || colors.unknown;
};

export function KBRepoCard({
  repository,
  branch,
  isPrimary,
  order,
  availableBranches = ["main", "master", "develop"],
  onBranchChange,
  onRemove,
  detectedType,
  detectionConfidence,
}: KBRepoCardProps) {
  return (
    <Card className="relative">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between gap-4">
          {/* Left: Repo Info */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary text-sm font-medium">
                {order + 1}
              </div>
              <div>
                <div className="font-semibold flex items-center gap-2">
                  {repository.github_repo_full_name}
                  {isPrimary && (
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  {repository.github_repo_url}
                </div>
              </div>
            </div>

            {/* Branch Selector */}
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-muted-foreground" />
              <Select value={branch} onValueChange={onBranchChange}>
                <SelectTrigger className="w-[200px] h-8">
                  <SelectValue placeholder="Select branch" />
                </SelectTrigger>
                <SelectContent>
                  {availableBranches.map((branchName) => (
                    <SelectItem key={branchName} value={branchName}>
                      {branchName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Auto-detected Type (shown after analysis) */}
            {detectedType && detectedType !== "unknown" && (
              <div className="flex items-center gap-2">
                <Badge className={getTypeColor(detectedType)}>
                  {detectedType.charAt(0).toUpperCase() + detectedType.slice(1)}
                </Badge>
                {detectionConfidence !== undefined && (
                  <span className="text-xs text-muted-foreground">
                    {Math.round(detectionConfidence * 100)}% confidence
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Right: Remove Button */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={onRemove}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
