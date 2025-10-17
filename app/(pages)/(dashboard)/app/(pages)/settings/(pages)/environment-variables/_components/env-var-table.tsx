"use client";

/**
 * Environment Variables Table Component
 * Displays environment variables with actions in card-style layout
 */

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@components/ui/alert-dialog";
import { Button } from "@components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@components/ui/dropdown-menu";
import { formatDate } from "@lib/formatDate";
import { Code2, Edit, Eye, EyeOff, MoreVertical, Trash2 } from "lucide-react";
import { useState } from "react";
import { useDeleteEnvVar } from "../_hooks";
import type { EnvironmentVariable } from "../_types";

type EnvVarTableProps = {
  variables: EnvironmentVariable[];
  projectId: number;
  onEdit: (variable: EnvironmentVariable) => void;
};

export function EnvVarTable({
  variables,
  projectId,
  onEdit,
}: EnvVarTableProps) {
  const [visibleValues, setVisibleValues] = useState<Set<number>>(new Set());
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const deleteMutation = useDeleteEnvVar({ projectId });

  const toggleValueVisibility = (id: number) => {
    setVisibleValues((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleDelete = async () => {
    if (deleteId !== null) {
      await deleteMutation.mutateAsync(deleteId);
      setDeleteId(null);
    }
  };

  if (variables.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center border rounded-lg bg-muted/20">
        <Code2 className="h-12 w-12 text-muted-foreground mb-4" />
        <p className="text-muted-foreground font-medium">
          No environment variables configured yet.
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Click the &quot;Add Variable&quot; button to create your first one.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-2">
        {variables.map((variable) => {
          const isVisible = visibleValues.has(variable.id);
          return (
            <div
              key={variable.id}
              className="flex items-center justify-between gap-4 rounded-lg border bg-card p-4 hover:bg-accent/5 transition-colors"
            >
              {/* Left side - Key icon and details */}
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                  <Code2 className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-mono font-semibold text-sm">
                    {variable.key}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    All Environments
                  </div>
                </div>
              </div>

              {/* Center - Value with eye toggle */}
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0"
                  onClick={() => toggleValueVisibility(variable.id)}
                >
                  {isVisible ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
                <span className="font-mono text-sm truncate">
                  {isVisible ? variable.value : "•".repeat(14)}
                </span>
              </div>

              {/* Right side - Date and actions */}
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm text-muted-foreground">
                  Added {formatDate(variable.created_at)}
                </span>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEdit(variable)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setDeleteId(variable.id)}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              environment variable from your project.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
