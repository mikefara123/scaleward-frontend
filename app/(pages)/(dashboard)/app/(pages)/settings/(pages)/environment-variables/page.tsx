/**
 * Environment Variables Settings Page
 * Manages environment variables for projects
 */

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Info } from "lucide-react";

export default function EnvironmentVariablesPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Environment Variables</CardTitle>
          <CardDescription>
            Manage environment variables for your projects and deployments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
            <div className="rounded-full bg-muted p-3">
              <Info className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                Environment Variables Management
              </h3>
              <p className="text-sm text-muted-foreground max-w-md">
                Securely store and manage environment variables for your
                projects. This feature will allow you to configure API keys,
                database credentials, and other sensitive configuration values.
              </p>
            </div>
            <div className="mt-4 rounded-lg bg-muted/50 p-4 max-w-md">
              <p className="text-xs text-muted-foreground">
                <strong>Coming Soon:</strong> Full environment variables
                management including create, update, delete operations with
                encryption and project-level access controls.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
