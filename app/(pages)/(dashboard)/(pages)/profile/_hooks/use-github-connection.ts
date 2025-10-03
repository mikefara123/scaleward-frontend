/**
 * Hook for fetching GitHub connection status
 */

import { useQuery } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import type { GitHubConnectionStatus } from "@types/github";

export function useGitHubConnection() {
  return useQuery({
    queryKey: queryKeys.github.connection(),
    queryFn: async (): Promise<GitHubConnectionStatus> => {
      const { data } = await axios.get(endpoints.github.status);
      return data.result;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

