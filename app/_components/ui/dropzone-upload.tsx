"use client";

import { cn } from "@lib/utils";
import { Upload, X } from "lucide-react";
import React, { useCallback, useRef, useState } from "react";
import { Button } from "./button";

export type DropzoneUploadProps = {
  accept?: string;
  maxSize?: number; // in bytes
  onFileSelect: (file: File) => void;
  selectedFile?: File | null;
  className?: string;
  disabled?: boolean;
};

export function DropzoneUpload({
  accept = "*",
  maxSize = 1024 * 1024 * 50, // Default 50MB
  onFileSelect,
  selectedFile,
  className,
  disabled = false,
}: DropzoneUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled) setIsDragging(true);
    },
    [disabled]
  );

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled) e.dataTransfer.dropEffect = "copy";
    },
    [disabled]
  );

  const validateFile = useCallback(
    (file: File): boolean => {
      setError(null);

      // Check file type if accept is specified
      if (accept !== "*") {
        const acceptedTypes = accept.split(",").map((type) => type.trim());
        const fileType = file.type || `.${file.name.split(".").pop()}`;

        const isValidType = acceptedTypes.some((type) => {
          if (type.startsWith(".")) {
            return file.name.endsWith(type);
          }
          return fileType.match(new RegExp(type.replace("*", ".*")));
        });

        if (!isValidType) {
          setError(`File type not accepted. Please upload ${accept} files.`);
          return false;
        }
      }

      // Check file size
      if (file.size > maxSize) {
        setError(
          `File is too large. Maximum size is ${maxSize / (1024 * 1024)}MB.`
        );
        return false;
      }

      return true;
    },
    [accept, maxSize]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      if (disabled) return;

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (validateFile(file)) {
          onFileSelect(file);
        }
      }
    },
    [disabled, onFileSelect, validateFile]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;

      if (e.target.files && e.target.files.length > 0) {
        const file = e.target.files[0];
        if (validateFile(file)) {
          onFileSelect(file);
        }
      }
    },
    [disabled, onFileSelect, validateFile]
  );

  const handleClearFile = useCallback(() => {
    onFileSelect(null as unknown as File);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [onFileSelect]);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div
        className={cn(
          "border-2 border-dashed rounded-md p-4 transition-colors cursor-pointer",
          isDragging ? "border-primary bg-primary/10" : "border-gray-300",
          disabled
            ? "opacity-50 cursor-not-allowed"
            : "hover:border-primary hover:bg-primary/5",
          className
        )}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <div className="flex flex-col items-center justify-center py-4 text-center">
          <Upload className="mb-2 h-10 w-10 text-gray-400" />
          <p className="mb-1 font-medium">
            Drag and drop your file here or click to browse
          </p>
          <p className="text-xs text-gray-500">
            {accept !== "*" ? `Accepts ${accept}` : "All file types accepted"}{" "}
            (Max: {maxSize / (1024 * 1024)}MB)
          </p>
        </div>
      </div>

      {selectedFile && (
        <div className="mt-2 flex items-center justify-between gap-2 rounded-md border border-gray-200 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 p-2">
          <span className="truncate text-sm">{selectedFile.name}</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClearFile}
            disabled={disabled}
            className="h-6 w-6"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Remove file</span>
          </Button>
        </div>
      )}

      {error && <p className="text-sm text-destructive mt-1">{error}</p>}

      <input
        type="file"
        accept={accept}
        ref={fileInputRef}
        onChange={handleFileChange}
        disabled={disabled}
        className="hidden"
      />
    </div>
  );
}
