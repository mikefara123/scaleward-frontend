"use client";

/**
 * Uploaded Files List Component
 * Displays list of uploaded ZIP files with delete request option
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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Skeleton } from "@components/ui/skeleton";
import { formatDate } from "@lib/formatDate";
import { FileArchive, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  useDeleteUploadedFile,
  useGetUploadedFiles,
} from "../hooks/use-uploaded-files";

type UploadedFilesListProps = {
  projectId: number;
};

export function UploadedFilesList({ projectId }: UploadedFilesListProps) {
  const { data: files, isLoading } = useGetUploadedFiles({ projectId });
  const deleteMutation = useDeleteUploadedFile({ projectId });
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const handleDeleteRequest = async () => {
    if (deleteId !== null) {
      await deleteMutation.mutateAsync(deleteId);
      setDeleteId(null);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Uploaded Files</CardTitle>
          <CardDescription>Files stored on GitHub</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-[72px] w-full rounded-lg" />
          <Skeleton className="h-[72px] w-full rounded-lg" />
        </CardContent>
      </Card>
    );
  }

  if (!files || files.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Uploaded Files</CardTitle>
          <CardDescription>Files stored on GitHub</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center border rounded-lg bg-muted/20">
            <FileArchive className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground font-medium">
              No files uploaded yet
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Upload a ZIP file to get started
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Uploaded Files</CardTitle>
          <CardDescription>
            Files stored on GitHub ({files.length}{" "}
            {files.length === 1 ? "file" : "files"})
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between gap-4 rounded-lg border bg-card p-4 hover:bg-accent/5 transition-colors"
              >
                {/* Left side - File icon and name */}
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                    <FileArchive className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-sm truncate">
                      {file.filename}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {file.size &&
                        `${(file.size / 1024 / 1024).toFixed(2)} MB • `}
                      Uploaded {formatDate(file.created_at)}
                    </div>
                  </div>
                </div>

                {/* Right side - Delete button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:text-destructive shrink-0"
                  onClick={() => setDeleteId(file.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Request File Deletion</AlertDialogTitle>
            <AlertDialogDescription>
              This will submit a request to delete the file from GitHub. The
              file will be removed after admin approval.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteRequest}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Request Deletion
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
