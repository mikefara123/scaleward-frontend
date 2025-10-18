/**
 * Hook for uploading source code ZIP files
 */

import queryKeys from "@/app/_services/query-keys";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Response } from "@types";
import { AxiosError } from "axios";
import { toast } from "sonner";

type UploadZipResponse = {
  message: string;
  file_id: number;
  filename: string;
};

type Props = {
  file: File;
  project_id: number;
};

type ErrorResponse = {
  file?: string[];
  project_id?: string[];
  message?: string;
  [key: string]: any;
};

const uploadSourceCodeZip = async ({ file, project_id }: Props) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("project_id", project_id.toString());

  const response = await axios.post<Response<UploadZipResponse>>(
    endpoints.onboarding.sourceCode.uploadZip,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

export function useUploadSourceCodeZip() {
  const queryClient = useQueryClient();
  return useMutation<
    Response<UploadZipResponse>,
    AxiosError<ErrorResponse>,
    Props
  >({
    mutationFn: uploadSourceCodeZip,
    onSuccess: (data) => {
      toast.success(data.message || "File uploaded successfully");
      // Invalidate uploaded files list
      queryClient.invalidateQueries({
        queryKey: ["uploaded-files"],
      });
    },
    onError: (error: AxiosError<ErrorResponse>) => {
      console.error("Upload error:", error);
      const errorMessage =
        error?.response?.data?.message ||
        error.response?.data?.file?.[0] ||
        error.response?.data?.project_id?.[0] ||
        "Failed to upload file. Please try again.";
      toast.error(errorMessage);
    },
  });
}

