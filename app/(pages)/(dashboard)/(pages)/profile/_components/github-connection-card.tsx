"use client";

/**
 * GitHub Connection Card Component
 * Displays GitHub connection status and allows connect/disconnect actions
 */

import { useState } from "react";
import { Github, ExternalLink, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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
import { Badge } from "@components/ui/badge";
import { Skeleton } from "@components/ui/skeleton";
import { toast } from "sonner";
import {
  useGitHubConnection,
  useGitHubOAuth,
  useDisconnectGitHub,
} from "../_hooks";

export function GitHubConnectionCard() {
  const [showDisconnectDialog, setShowDisconnectDialog] = useState(false);
  const { data: connection, isLoading, error } = useGitHubConnection();
  const connectGitHub = useGitHubOAuth();
  const disconnectGitHub = useDisconnectGitHub();

  const handleConnect = () => {
    connectGitHub.mutate(
      { redirect_to: "/profile" },
      {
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
              : "Please try again later";

          toast.error("Failed to connect GitHub", {
            description: errorMessage,
          });
        },
      }
    );
  };

  const handleDisconnect = () => {
    disconnectGitHub.mutate(undefined, {
      onSuccess: () => {
        setShowDisconnectDialog(false);
        toast.success("GitHub disconnected", {
          description:
            "Your GitHub account has been disconnected successfully",
        });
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
            : "Please try again later";

        toast.error("Failed to disconnect GitHub", {
          description: errorMessage,
        });
      },
    });
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Github className="h-6 w-6" />
            <div className="flex-1">
              <Skeleton className="h-6 w-48 mb-2" />
              <Skeleton className="h-4 w-64" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-10 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-destructive/50">
        <CardHeader>
          <div className="flex items-center gap-3">
            <AlertCircle className="h-6 w-6 text-destructive" />
            <div>
              <CardTitle>GitHub Connection Error</CardTitle>
              <CardDescription>
                Unable to load GitHub connection status
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Button onClick={() => window.location.reload()} variant="outline">
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  const isConnected = connection?.connected ?? false;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-muted rounded-lg">
              <Github className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="flex items-center gap-2">
                GitHub Integration
                {isConnected && (
                  <Badge variant="default" className="gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    Connected
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>
                {isConnected
                  ? "Your GitHub account is connected"
                  : "Connect your GitHub account to access repositories"}
              </CardDescription>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isConnected && connection ? (
          <div className="space-y-4">
            {/* Connected Account Info */}
            <div className="rounded-lg border bg-muted/50 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">GitHub Username</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono">
                    {connection.github_username}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={() =>
                      window.open(
                        `https://github.com/${connection.github_username}`,
                        "_blank"
                      )
                    }
                  >
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              {connection.github_email && (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Email</span>
                  <span className="text-sm text-muted-foreground">
                    {connection.github_email}
                  </span>
                </div>
              )}
              {connection.created_at && (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Connected Since</span>
                  <span className="text-sm text-muted-foreground">
                    {new Date(connection.created_at).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>

            {/* Disconnect Button */}
            <Button
              variant="destructive"
              className="w-full"
              disabled={disconnectGitHub.isPending}
              onClick={() => setShowDisconnectDialog(true)}
            >
              {disconnectGitHub.isPending
                ? "Disconnecting..."
                : "Disconnect GitHub"}
            </Button>

            {/* Disconnect Confirmation Dialog */}
            <Dialog
              open={showDisconnectDialog}
              onOpenChange={setShowDisconnectDialog}
            >
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Disconnect GitHub?</DialogTitle>
                  <DialogDescription>
                    This will remove access to your GitHub repositories. You
                    can reconnect at any time.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setShowDisconnectDialog(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleDisconnect}
                    disabled={disconnectGitHub.isPending}
                  >
                    {disconnectGitHub.isPending
                      ? "Disconnecting..."
                      : "Disconnect"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Benefits List */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Connecting GitHub allows you to:
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground ml-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Access your repositories
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Import code for projects
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Seamless integration with your workflow
                </li>
              </ul>
            </div>

            {/* Connect Button */}
            <Button
              onClick={handleConnect}
              className="w-full gap-2"
              disabled={connectGitHub.isPending}
            >
              <Github className="h-4 w-4" />
              {connectGitHub.isPending ? "Connecting..." : "Connect GitHub"}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              You&apos;ll be redirected to GitHub to authorize access
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

