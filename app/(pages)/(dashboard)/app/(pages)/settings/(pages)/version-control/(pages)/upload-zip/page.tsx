"use client";

/**
 * Upload ZIP Page
 * Allows users to upload ZIP files of their source code
 * Files are stored on GitHub (no internal storage)
 */

import { Button } from "@components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { DropzoneUpload } from "@components/ui/dropzone-upload";
import { useProjectStore } from "@store/useProjectStore";
import { Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { UploadedFilesList } from "./_components/uploaded-files-list";
import { useUploadSourceCodeZip } from "./hooks/use-upload-source-code-zip";

export default function UploadZipPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const currentProject = useProjectStore((state) => state.activeProject);
  const project_id = currentProject?.id;

  const { mutate: uploadZip, isPending } = useUploadSourceCodeZip();

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
  };

  const handleUpload = () => {
    if (selectedFile && project_id) {
      uploadZip(
        { file: selectedFile, project_id },
        {
          onSuccess: () => {
            setSelectedFile(null);
          },
        }
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            <CardTitle>Upload Source Code</CardTitle>
          </div>
          <CardDescription>
            Upload your project as a ZIP file. The file will be stored securely
            on GitHub.{" "}
            <span className="text-muted-foreground">
              Do not include node_modules or large binary files.
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <DropzoneUpload
              accept=".zip"
              onFileSelect={handleFileSelect}
              selectedFile={selectedFile}
              disabled={isPending}
              maxSize={1024 * 1024 * 100} // 100MB
            />
            <div className="flex items-center gap-3">
              <Button
                onClick={handleUpload}
                disabled={!selectedFile || isPending || !project_id}
                className="flex-1"
              >
                {isPending ? "Uploading..." : "Upload to GitHub"}
              </Button>
              {selectedFile && !isPending && (
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setSelectedFile(null)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files List */}
      {project_id && <UploadedFilesList projectId={project_id} />}
    </div>
  );
}
