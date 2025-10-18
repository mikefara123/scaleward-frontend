"use client";

/**
 * GitHub Repositories Dialog Component
 * Shows list of user's GitHub repositories
 */

import { Badge } from "@components/ui/badge";
import { Button } from "@components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@components/ui/dialog";
import { Input } from "@components/ui/input";
import { ScrollArea } from "@components/ui/scroll-area";
import { Skeleton } from "@components/ui/skeleton";
import { ExternalLink, Github, Lock, Star } from "lucide-react";
import { useState } from "react";
import { useGitHubRepositories } from "../_hooks";

export function GitHubRepositoriesDialog() {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { data: repositories, isLoading } = useGitHubRepositories({
    enabled: open,
  });

  const filteredRepos = repositories?.filter(
    (repo) =>
      repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Github className="h-4 w-4" />
          View Repositories
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Your GitHub Repositories</DialogTitle>
          <DialogDescription>
            Browse and manage your GitHub repositories
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search */}
          <Input
            placeholder="Search repositories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {/* Repository List */}
          <ScrollArea className="h-[400px] pr-4">
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="border rounded-lg p-4 space-y-2">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <div className="flex gap-2">
                      <Skeleton className="h-5 w-16" />
                      <Skeleton className="h-5 w-16" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredRepos && filteredRepos.length > 0 ? (
              <div className="space-y-3">
                {filteredRepos.map((repo) => (
                  <div
                    key={repo.id}
                    className="border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        {/* Repository Name */}
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm flex items-center gap-2">
                            {repo.name}
                            {repo.private && (
                              <Lock className="h-3 w-3 text-muted-foreground" />
                            )}
                          </h4>
                          <Badge variant="outline" className="text-xs">
                            {repo.default_branch}
                          </Badge>
                        </div>

                        {/* Description */}
                        {repo.description && (
                          <p className="text-sm text-muted-foreground">
                            {repo.description}
                          </p>
                        )}

                        {/* Metadata */}
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          {repo.language && (
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-primary" />
                              {repo.language}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {repo.stargazers_count}
                          </span>
                          <span>
                            Updated{" "}
                            {new Date(repo.updated_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1"
                        onClick={() => window.open(repo.html_url, "_blank")}
                      >
                        <ExternalLink className="h-3 w-3" />
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[200px] text-center">
                <Github className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">
                  {searchQuery
                    ? "No repositories found matching your search"
                    : "No repositories found"}
                </p>
              </div>
            )}
          </ScrollArea>

          {/* Stats Footer */}
          {repositories && repositories.length > 0 && (
            <div className="border-t pt-4 flex items-center justify-between text-sm text-muted-foreground">
              <span>
                Showing {filteredRepos?.length || 0} of {repositories.length}{" "}
                repositories
              </span>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
