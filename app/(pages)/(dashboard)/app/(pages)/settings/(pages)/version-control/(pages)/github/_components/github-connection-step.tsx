"use client";

/**
 * GitHub Connection Step
 * First step: Connect GitHub account
 */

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
import { CheckCircle2, Github, Loader2, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  useDisconnectGitHub,
  useGitHubConnection,
  useGitHubOAuth,
} from "../_hooks";

type GitHubConnectionStepProps = {
  onConnected: () => void;
};

export function GitHubConnectionStep({
  onConnected,
}: GitHubConnectionStepProps) {
  const { data: connectionData, isLoading: isLoadingConnection } =
    useGitHubConnection();
  const connectGitHub = useGitHubOAuth();
  const disconnectGitHub = useDisconnectGitHub();
  const router = useRouter();
  const isConnected = connectionData?.connected || false;
  const githubUsername = connectionData?.github_username;
  const githubEmail = connectionData?.github_email;

  const handleConnect = () => {
    connectGitHub.mutate(undefined, {
      onSuccess: (data) => {
        router.push(data.authorization_url);
      },
    });
  };

  const handleDisconnect = () => {
    if (confirm("Are you sure you want to disconnect your GitHub account?")) {
      disconnectGitHub.mutate(undefined, {
        onSuccess: () => {
          toast.success("GitHub disconnected successfully");
        },
        onError: () => {
          toast.error("Failed to disconnect GitHub");
        },
      });
    }
  };

  if (isLoadingConnection) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center h-40">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <Github className="h-5 w-5" />
              GitHub Connection
            </CardTitle>
            <CardDescription>
              Connect your GitHub account to access your repositories
            </CardDescription>
          </div>
          {isConnected ? (
            <Badge variant="default" className="bg-green-500">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Connected
            </Badge>
          ) : (
            <Badge variant="secondary">
              <XCircle className="h-3 w-3 mr-1" />
              Not Connected
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {isConnected ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <p className="text-sm text-green-700 dark:text-green-300">
                Your GitHub account is connected and ready to use.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between py-2 border-b">
                <span className="text-sm font-medium">GitHub Username</span>
                <span className="text-sm text-muted-foreground">
                  {githubUsername}
                </span>
              </div>
              {githubEmail && (
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm font-medium">Email</span>
                  <span className="text-sm text-muted-foreground">
                    {githubEmail}
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Connect your GitHub account to get started. You&apos;ll be
              redirected to GitHub to authorize access to your repositories.
            </p>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between">
        {isConnected ? (
          <>
            <Button
              variant="outline"
              onClick={handleDisconnect}
              disabled={disconnectGitHub.isPending}
            >
              {disconnectGitHub.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Disconnecting...
                </>
              ) : (
                "Disconnect"
              )}
            </Button>
            <Button onClick={onConnected}>
              Continue to Repository Selection →
            </Button>
          </>
        ) : (
          <Button
            onClick={handleConnect}
            disabled={connectGitHub.isPending}
            className="w-full"
          >
            {connectGitHub.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Github className="mr-2 h-4 w-4" />
                Connect GitHub Account
              </>
            )}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
