import queryKeys from "@/app/_services/query-keys";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Response } from "@types";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { UploadZipResponse } from "../types";

type Props = {
  file: File;
  project_id: number;
};

type ErrorResponse = {
  file?: string;
  project_id?: string[];
  [key: string]: any;
};

const uploadSourceCodeZip = async ({ file, project_id }: Props) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("project_id", project_id.toString());

  // Log for debugging
  console.log("Uploading file:", file.name, "size:", file.size);
  console.log("Project ID:", project_id);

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
      toast.success(data.result.message);
      queryClient.refetchQueries({
        queryKey: [queryKeys.onboarding.status],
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
