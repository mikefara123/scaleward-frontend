"use client";

import { Button } from "@components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Skeleton } from "@components/ui/skeleton";
import { useProjectStore } from "@store/useProjectStore";
import { Plus } from "lucide-react";
import { useState } from "react";
import { EnvVarDialog, EnvVarTable } from "./_components";
import { useGetEnvVars } from "./_hooks";
import type { EnvironmentVariable } from "./_types";

export default function EnvironmentVariablesPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingVar, setEditingVar] = useState<EnvironmentVariable | null>(
    null
  );

  const currentProject = useProjectStore((state) => state.activeProject);
  const projectId = currentProject?.id || 1; // Default to 1 for mock data

  const { data: variables, isLoading } = useGetEnvVars({
    projectId,
    enabled: !!projectId,
  });

  const handleEdit = (variable: EnvironmentVariable) => {
    setEditingVar(variable);
    setDialogOpen(true);
  };

  const handleDialogClose = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      // Clear editing state when dialog closes
      setEditingVar(null);
    }
  };

  const handleAddNew = () => {
    setEditingVar(null);
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div>
            <CardTitle>Environment Variables</CardTitle>
            <CardDescription className="mt-1.5">
              Manage environment variables for your project
            </CardDescription>
          </div>
          <Button onClick={handleAddNew} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Variable
          </Button>
        </CardHeader>
        <CardContent className="pt-6">
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-[72px] w-full rounded-lg" />
              <Skeleton className="h-[72px] w-full rounded-lg" />
              <Skeleton className="h-[72px] w-full rounded-lg" />
            </div>
          ) : (
            <EnvVarTable
              variables={variables || []}
              projectId={projectId}
              onEdit={handleEdit}
            />
          )}
        </CardContent>
      </Card>

      <EnvVarDialog
        open={dialogOpen}
        onOpenChange={handleDialogClose}
        projectId={projectId}
        editingVar={editingVar}
      />
    </div>
  );
}
