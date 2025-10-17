/**
 * Hook for linking GitHub repositories to a project
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";

type Repository = {
  github_repo_id: number;
  github_repo_name: string;
  github_repo_full_name: string;
  github_repo_url: string;
  clone_url?: string;
  default_branch?: string;
  is_private?: boolean;
  language?: string;
  description?: string;
};

type LinkRepositoriesRequest = {
  project_id: number;
  repositories: Repository[];
};

type LinkRepositoriesResponse = {
  success: boolean;
  created: number;
  updated: number;
  total: number;
  errors?: string[] | null;
};

export function useLinkRepositories() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: LinkRepositoriesRequest): Promise<LinkRepositoriesResponse> => {
      const response = await axios.post(
        `/projects/${data.project_id}/github-repositories/`,
        { repositories: data.repositories }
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

