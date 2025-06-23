"use client";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui";
import { Github } from "lucide-react";

export function GithubOption() {
  return (
    <Card data-testid="github-option" className="w-full">
      <CardHeader className="gap-2">
        <CardTitle className="text-xl flex items-center gap-2">
          <Github data-testid="github-icon" className="h-5 w-5" />
          Connect via GitHub
        </CardTitle>
        <CardDescription>
          Connect directly to your GitHub repository for seamless integration.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button disabled className="w-full" variant="outline">
          Connect GitHub Repository
        </Button>
        <p className="text-sm text-gray-500 mt-2">
          This feature is coming soon. Please use one of the other options.
        </p>
      </CardContent>
    </Card>
  );
}
