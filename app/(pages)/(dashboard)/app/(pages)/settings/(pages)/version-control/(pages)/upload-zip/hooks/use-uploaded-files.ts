/**
 * Hooks for managing uploaded files
 * Currently using mock data - ready for API integration
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

type UploadedFile = {
  id: number;
  filename: string;
  size?: number;
  created_at: string;
  project_id: number;
};

// Mock data for development
const MOCK_UPLOADED_FILES: UploadedFile[] = [
  {
    id: 1,
    filename: "project-source-v1.0.zip",
    size: 15728640, // 15 MB
    created_at: "2024-01-15T10:00:00Z",
    project_id: 1,
  },
  {
    id: 2,
    filename: "backend-api-v2.1.zip",
    size: 8388608, // 8 MB
    created_at: "2024-01-20T14:30:00Z",
    project_id: 1,
  },
];

type UseGetUploadedFilesProps = {
  projectId: number;
  enabled?: boolean;
};

export function useGetUploadedFiles({
  projectId,
  enabled = true,
}: UseGetUploadedFilesProps) {
  return useQuery({
    queryKey: ["uploaded-files", projectId],
    queryFn: async (): Promise<UploadedFile[]> => {
      // TODO: Replace with actual API call
      // const { data } = await axios.get(`/api/projects/${projectId}/uploaded-files`);
      // return data.result;

      // Mock API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      return MOCK_UPLOADED_FILES.filter((file) => file.project_id === projectId);
    },
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

type UseDeleteUploadedFileProps = {
  projectId: number;
};

export function useDeleteUploadedFile({
  projectId,
}: UseDeleteUploadedFileProps) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (fileId: number): Promise<void> => {
      // TODO: Replace with actual API call
      // await axios.delete(`/api/projects/${projectId}/uploaded-files/${fileId}`);

      // Mock API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
    },
    onSuccess: (_, fileId) => {
      // Optimistically update the cache
      queryClient.setQueryData<UploadedFile[]>(
        ["uploaded-files", projectId],
        (old) => {
          if (!old) return [];
          return old.filter((file) => file.id !== fileId);
        }
      );

      // Invalidate to refetch from server
      queryClient.invalidateQueries({
        queryKey: ["uploaded-files", projectId],
      });

      toast.success("Delete request submitted successfully");
    },
    onError: (error: unknown) => {
      const errorMessage =
        error &&
        typeof error === "object" &&
        "response" in error &&
        error.response &&
        typeof error.response === "object" &&
        "data" in error.response &&
        error.response.data &&
        typeof error.response.data === "object" &&
        "message" in error.response.data &&
        typeof error.response.data.message === "string"
          ? error.response.data.message
          : "Failed to submit delete request";

      toast.error(errorMessage);
    },
  });
}

