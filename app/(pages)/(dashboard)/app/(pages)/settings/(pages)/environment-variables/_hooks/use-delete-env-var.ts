/**
 * Hook for deleting environment variables
 * Currently using mock data - ready for API integration
 */

import queryKeys from "@services/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { EnvironmentVariable } from "../_types";

type UseDeleteEnvVarProps = {
  projectId: number;
};

export function useDeleteEnvVar({ projectId }: UseDeleteEnvVarProps) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number): Promise<void> => {
      // TODO: Replace with actual API call
      // await axios.delete(endpoints.environmentVariables.delete(projectId, id));

      // Mock API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
    },
    onSuccess: (_, id) => {
      // Optimistically update the cache
      queryClient.setQueryData<EnvironmentVariable[]>(
        queryKeys.environmentVariables.list(projectId),
        (old) => {
          if (!old) return [];
          return old.filter((item) => item.id !== id);
        }
      );

      // Invalidate to refetch from server
      queryClient.invalidateQueries({
        queryKey: queryKeys.environmentVariables.list(projectId),
      });

      toast.success("Environment variable deleted successfully");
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
          : "Failed to delete environment variable";

      toast.error(errorMessage);
    },
  });
}

