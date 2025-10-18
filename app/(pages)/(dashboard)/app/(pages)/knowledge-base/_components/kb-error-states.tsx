/**
 * Knowledge Base Error States Component
 * Provides consistent error handling and recovery options for KB features
 */

"use client";

import { routes } from "@/app/_constants/routes";
import { Alert, AlertDescription, AlertTitle } from "@components/ui/alert";
import { Button } from "@components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import {
  AlertCircle,
  Github,
  Link as LinkIcon,
  RefreshCw,
  Wifi,
  XCircle,
} from "lucide-react";
import Link from "next/link";

export type ErrorType =
  | "github_not_connected"
  | "no_project_repos"
  | "no_kb_repos"
  | "api_error"
  | "network_error"
  | "github_disconnected"
  | "repos_removed";

type KBErrorStateProps = {
  type: ErrorType;
  onRetry?: () => void;
  errorMessage?: string;
  additionalInfo?: React.ReactNode;
};

export function KBErrorState({
  type,
  onRetry,
  errorMessage,
  additionalInfo,
}: KBErrorStateProps) {
  const renderError = () => {
    switch (type) {
      case "github_not_connected":
        return (
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Github className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>GitHub Connection Required</CardTitle>
              <CardDescription>
                Connect your GitHub account to use the Knowledge Base feature
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  The Knowledge Base analyzes your GitHub repositories to
                  generate insights, documentation, and architectural diagrams.
                </AlertDescription>
              </Alert>
              <div className="flex justify-center">
                <Link href={routes.settings.versionControl.github}>
                  <Button size="lg">
                    <Github className="mr-2 h-5 w-5" />
                    Connect GitHub
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        );

      case "no_project_repos":
        return (
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center mb-4">
                <LinkIcon className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle>Link Repositories to Project</CardTitle>
              <CardDescription>
                No repositories are linked to this project yet
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Additional Step Required</AlertTitle>
                <AlertDescription>
                  After connecting GitHub, you need to link specific
                  repositories to this project before using the Knowledge Base.
                </AlertDescription>
              </Alert>

              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <h4 className="text-sm font-semibold">Quick Setup:</h4>
                <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-1">
                  <li>Go to Integrations page</li>
                  <li>Select repositories from your GitHub account</li>
                  <li>Link them to this project</li>
                  <li>Return here to configure Knowledge Base</li>
                </ol>
              </div>

              {additionalInfo}

              <div className="flex justify-center">
                <Link href={routes.settings.versionControl.github}>
                  <Button size="lg">
                    <LinkIcon className="mr-2 h-5 w-5" />
                    Link Repositories
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        );

      case "github_disconnected":
        return (
          <Card className="border-destructive/50">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
                <XCircle className="h-6 w-6 text-destructive" />
              </div>
              <CardTitle>GitHub Disconnected</CardTitle>
              <CardDescription>
                Your GitHub connection was removed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Reconnection Required</AlertTitle>
                <AlertDescription>
                  Your configured repositories and knowledge base data are
                  preserved, but you need to reconnect GitHub to analyze or
                  update your codebase.
                </AlertDescription>
              </Alert>

              <div className="flex justify-center">
                <Link href={routes.settings.versionControl.github}>
                  <Button size="lg" variant="destructive">
                    <Github className="mr-2 h-5 w-5" />
                    Reconnect GitHub
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        );

      case "repos_removed":
        return (
          <Card className="border-orange-500/50">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle>Project Repositories Changed</CardTitle>
              <CardDescription>
                Some or all repositories were unlinked from this project
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Your knowledge base configuration may reference repositories
                  that are no longer linked to this project. Please reconfigure.
                </AlertDescription>
              </Alert>

              <div className="flex gap-2 justify-center">
                <Link href={routes.settings.versionControl.github}>
                  <Button variant="outline">
                    <LinkIcon className="mr-2 h-4 w-4" />
                    Manage Repositories
                  </Button>
                </Link>
                {onRetry && (
                  <Button onClick={onRetry}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Reconfigure
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        );

      case "network_error":
        return (
          <Card className="border-destructive/50">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
                <Wifi className="h-6 w-6 text-destructive" />
              </div>
              <CardTitle>Network Error</CardTitle>
              <CardDescription>Unable to connect to the server</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {errorMessage ||
                    "Please check your internet connection and try again."}
                </AlertDescription>
              </Alert>

              {onRetry && (
                <div className="flex justify-center">
                  <Button onClick={onRetry} variant="outline">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Try Again
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        );

      case "api_error":
        return (
          <Card className="border-destructive/50">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
                <XCircle className="h-6 w-6 text-destructive" />
              </div>
              <CardTitle>Something Went Wrong</CardTitle>
              <CardDescription>
                An error occurred while loading the Knowledge Base
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {errorMessage ||
                    "An unexpected error occurred. Please try again."}
                </AlertDescription>
              </Alert>

              {additionalInfo}

              {onRetry && (
                <div className="flex justify-center">
                  <Button onClick={onRetry} variant="outline">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Try Again
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        );

      default:
        return (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              {errorMessage || "An unknown error occurred"}
            </AlertDescription>
          </Alert>
        );
    }
  };

  return <div className="container mx-auto py-6">{renderError()}</div>;
}
