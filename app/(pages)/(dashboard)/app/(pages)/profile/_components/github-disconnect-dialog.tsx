/**
 * GitHub Disconnect Warning Dialog
 * Shows impact on KB features before disconnecting GitHub
 */

"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@components/ui/dialog";
import { Button } from "@components/ui/button";
import { Alert, AlertDescription } from "@components/ui/alert";
import { AlertCircle, Database, GitBranch } from "lucide-react";

type GitHubDisconnectDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  kbCount?: number;
  projectRepoCount?: number;
};

export function GitHubDisconnectDialog({
  open,
  onOpenChange,
  onConfirm,
  kbCount = 0,
  projectRepoCount = 0,
}: GitHubDisconnectDialogProps) {
  const hasKBData = kbCount > 0;
  const hasProjectRepos = projectRepoCount > 0;
  const hasImpact = hasKBData || hasProjectRepos;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-destructive" />
            Disconnect GitHub?
          </DialogTitle>
          <DialogDescription className="space-y-4">
            <p>
              Are you sure you want to disconnect your GitHub account? This action
              will impact several features.
            </p>

            {hasImpact && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-2">
                    <p className="font-semibold">Current Usage:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {hasProjectRepos && (
                        <li className="flex items-center gap-2">
                          <GitBranch className="h-4 w-4" />
                          <span>
                            <strong>{projectRepoCount}</strong> repositories
                            linked to projects
                          </span>
                        </li>
                      )}
                      {hasKBData && (
                        <li className="flex items-center gap-2">
                          <Database className="h-4 w-4" />
                          <span>
                            <strong>{kbCount}</strong> Knowledge Base{kbCount > 1 ? "s" : ""}{" "}
                            configured
                          </span>
                        </li>
                      )}
                    </ul>
                  </div>
                </AlertDescription>
              </Alert>
            )}

            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <h4 className="text-sm font-semibold">What will happen:</h4>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Your GitHub account will be disconnected</li>
                <li>Knowledge Base data will be preserved</li>
                <li>Repository links will remain but become inactive</li>
                <li>Analysis and updates will not work until reconnected</li>
                <li>You can reconnect at any time to restore functionality</li>
              </ul>
            </div>

            <p className="text-sm font-medium">
              Your Knowledge Base configurations and existing data will NOT be deleted.
              You&apos;ll need to reconnect GitHub to analyze or update your codebases.
            </p>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            variant="destructive"
          >
            Disconnect Anyway
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

