/**
 * Hook for fetching user's GitHub repositories
 */

import { useQuery } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import type {
  GitHubRepository,
  GitHubRepositoriesParams,
} from "@types/github";

type UseGitHubRepositoriesProps = GitHubRepositoriesParams & {
  enabled?: boolean;
};

export function useGitHubRepositories({
  page = 1,
  per_page = 100,
  enabled = true,
}: UseGitHubRepositoriesProps = {}) {
  return useQuery({
    queryKey: queryKeys.github.repositories({ page, per_page }),
    queryFn: async (): Promise<GitHubRepository[]> => {
      const { data } = await axios.get(endpoints.github.repositories, {
        params: { page, per_page },
      });
      return data.result.repositories;
    },
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

