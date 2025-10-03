/**
 * Hook for unlinking a GitHub repository from a project
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@services/axios";
import queryKeys from "@services/query-keys";

type UnlinkRepositoryRequest = {
  project_id: number;
  repo_id: number;
};

type UnlinkRepositoryResponse = {
  success: boolean;
  message: string;
};

export function useUnlinkRepository() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UnlinkRepositoryRequest): Promise<UnlinkRepositoryResponse> => {
      const response = await axios.delete(
        `/projects/${data.project_id}/github-repositories/${data.repo_id}/`
      );
      // Backend wraps response in {status, message, result} format
      return response.data.result;
    },
    onSuccess: (data, variables) => {
      // Invalidate project repositories query
      queryClient.invalidateQueries({
        queryKey: queryKeys.projects.repositories(variables.project_id),
      });
      
      // Also invalidate GitHub repositories list
      queryClient.invalidateQueries({
        queryKey: queryKeys.github.repositories(),
      });
    },
  });
}

