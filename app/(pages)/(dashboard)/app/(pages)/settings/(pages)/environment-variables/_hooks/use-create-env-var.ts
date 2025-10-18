/**
 * Hook for creating environment variables
 * Currently using mock data - ready for API integration
 */

import queryKeys from "@services/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { CreateEnvironmentVariableInput, EnvironmentVariable } from "../_types";

type UseCreateEnvVarProps = {
  projectId: number;
};

export function useCreateEnvVar({ projectId }: UseCreateEnvVarProps) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateEnvironmentVariableInput): Promise<EnvironmentVariable> => {
      // TODO: Replace with actual API call
      // const { data } = await axios.post(
      //   endpoints.environmentVariables.create(projectId),
      //   input
      // );
      // return data.result;

      // Mock API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Mock response
      const newEnvVar: EnvironmentVariable = {
        id: Date.now(),
        key: input.key,
        value: input.value,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      return newEnvVar;
    },
    onSuccess: (data) => {
      // Optimistically update the cache
      queryClient.setQueryData<EnvironmentVariable[]>(
        queryKeys.environmentVariables.list(projectId),
        (old) => {
          if (!old) return [data];
          return [...old, data];
        }
      );

      // Invalidate to refetch from server
      queryClient.invalidateQueries({
        queryKey: queryKeys.environmentVariables.list(projectId),
      });

      toast.success("Environment variable created successfully");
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
          : "Failed to create environment variable";

      toast.error(errorMessage);
    },
  });
}

