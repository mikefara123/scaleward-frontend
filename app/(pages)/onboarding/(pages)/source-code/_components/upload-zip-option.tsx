"use client";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DropzoneUpload,
} from "@components/ui";
import { useGetOnboardingStatus } from "@onboarding/_hooks";
import { useQueryClient } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { useState } from "react";
import { useUploadSourceCodeZip } from "../_hooks";

type ErrorResponse = {
  file?: string;
  project_id?: string[];
  [key: string]: any;
};
export function UploadZipOption() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { mutate: uploadZip, isPending } = useUploadSourceCodeZip();
  const { data: onboardingStatus } = useGetOnboardingStatus();
  const queryClient = useQueryClient();
  const project_id = onboardingStatus?.result?.project_id;

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
  };

  const handleUpload = () => {
    if (selectedFile && project_id) {
      uploadZip({ file: selectedFile, project_id });
    }
  };

  return (
    <Card data-testid="upload-zip-option" className="w-full">
      <CardHeader className="gap-2">
        <CardTitle className="text-xl flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Zip File
        </CardTitle>
        <CardDescription>
          Upload your project as a zip file containing all source code and
          dependencies.{" "}
          <span className="text-sm text-gray-500">
            Do not include node_modules folder.
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <DropzoneUpload
            data-testid="zip-upload-area"
            accept=".zip"
            onFileSelect={handleFileSelect}
            selectedFile={selectedFile}
            disabled={isPending}
            maxSize={1024 * 1024 * 100}
          />
          <Button
            onClick={handleUpload}
            disabled={!selectedFile || isPending}
            className="w-full"
          >
            {isPending ? "Uploading..." : "Upload Source Code"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
