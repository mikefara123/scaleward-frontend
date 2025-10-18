/**
 * Hook for updating environment variables
 * Currently using mock data - ready for API integration
 */

import queryKeys from "@services/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { EnvironmentVariable, UpdateEnvironmentVariableInput } from "../_types";

type UseUpdateEnvVarProps = {
  projectId: number;
};

export function useUpdateEnvVar({ projectId }: UseUpdateEnvVarProps) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: number;
      input: UpdateEnvironmentVariableInput;
    }): Promise<EnvironmentVariable> => {
      // TODO: Replace with actual API call
      // const { data } = await axios.put(
      //   endpoints.environmentVariables.update(projectId, id),
      //   input
      // );
      // return data.result;

      // Mock API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Mock response
      const updatedEnvVar: EnvironmentVariable = {
        id,
        key: input.key,
        value: input.value,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      return updatedEnvVar;
    },
    onSuccess: (data) => {
      // Optimistically update the cache
      queryClient.setQueryData<EnvironmentVariable[]>(
        queryKeys.environmentVariables.list(projectId),
        (old) => {
          if (!old) return [data];
          return old.map((item) => (item.id === data.id ? data : item));
        }
      );

      // Invalidate to refetch from server
      queryClient.invalidateQueries({
        queryKey: queryKeys.environmentVariables.list(projectId),
      });

      toast.success("Environment variable updated successfully");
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
          : "Failed to update environment variable";

      toast.error(errorMessage);
    },
  });
}

