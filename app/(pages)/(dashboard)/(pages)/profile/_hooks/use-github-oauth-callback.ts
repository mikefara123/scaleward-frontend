/**
 * Hook for completing GitHub OAuth callback
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import queryKeys from "@services/query-keys";
import type {
  GitHubOAuthCallback,
  GitHubOAuthCallbackResponse,
} from "@types/github";

export function useGitHubOAuthCallback() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      data: GitHubOAuthCallback
    ): Promise<GitHubOAuthCallbackResponse> => {
      const response = await axios.post(endpoints.github.oauthCallback, data);
      return response.data.result;
    },
    onSuccess: () => {
      // Invalidate connection status to refetch
      queryClient.invalidateQueries({
        queryKey: queryKeys.github.connection(),
      });
    },
  });
}

