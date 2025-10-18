"use client";

/**
 * GitHub OAuth Callback Page
 * Handles the redirect from GitHub OAuth flow
 */

import { routes } from "@/app/_constants/routes";
import { Button } from "@components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@components/ui/card";
import { AlertCircle, CheckCircle2, Loader } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useGitHubOAuthCallback } from "../_hooks";

function GitHubCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const callback = useGitHubOAuthCallback();

  useEffect(() => {
    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");

    // Handle OAuth errors
    if (error) {
      setStatus("error");
      setErrorMessage(
        error === "access_denied"
          ? "You denied access to GitHub"
          : "An error occurred during authorization"
      );
      return;
    }

    // Validate required parameters
    if (!code || !state) {
      setStatus("error");
      setErrorMessage("Invalid callback parameters");
      return;
    }

    // Prevent multiple calls - only call if we're still in loading state
    if (status !== "loading") {
      return;
    }

    // Complete the OAuth flow
    callback.mutate(
      { code, state },
      {
        onSuccess: () => {
          setStatus("success");
          // Redirect to profile after a short delay
          setTimeout(() => {
            router.push(routes.settings.versionControl.github);
          }, 2000);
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
              : "Failed to connect GitHub account";

          setStatus("error");
          setErrorMessage(errorMessage);
        },
      }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">GitHub Connection</CardTitle>
        </CardHeader>
        <CardContent>
          {status === "loading" && (
            <div className="flex flex-col items-center gap-4 py-8">
              <Loader className="h-12 w-12 animate-spin text-primary" />
              <div className="text-center">
                <p className="font-medium">Connecting to GitHub...</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Please wait while we complete the connection
                </p>
              </div>
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col items-center gap-4 py-8">
              <div className="rounded-full bg-green-100 dark:bg-green-900/20 p-3">
                <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-500" />
              </div>
              <div className="text-center">
                <p className="font-medium text-lg">Successfully Connected!</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Your GitHub account has been connected
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Redirecting to GitHub...
                </p>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="flex flex-col items-center gap-4 py-8">
              <div className="rounded-full bg-red-100 dark:bg-red-900/20 p-3">
                <AlertCircle className="h-12 w-12 text-red-600 dark:text-red-500" />
              </div>
              <div className="text-center space-y-4">
                <div>
                  <p className="font-medium text-lg">Connection Failed</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {errorMessage}
                  </p>
                </div>
                <Button
                  onClick={() =>
                    router.push(routes.settings.versionControl.github)
                  }
                  className="w-full"
                >
                  Return to GitHub
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function GitHubCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-4 bg-background">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-center">GitHub Connection</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center gap-4 py-8">
                <Loader className="h-12 w-12 animate-spin text-primary" />
                <div className="text-center">
                  <p className="font-medium">Loading...</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      }
    >
      <GitHubCallbackContent />
    </Suspense>
  );
}
