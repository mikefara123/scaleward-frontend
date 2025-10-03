/**
 * Hook for initiating GitHub OAuth flow
 */

import { useMutation } from "@tanstack/react-query";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import type {
  GitHubOAuthInit,
  GitHubOAuthInitResponse,
} from "@types/github";

export function useGitHubOAuth() {
  return useMutation({
    mutationFn: async (
      data: GitHubOAuthInit = {}
    ): Promise<GitHubOAuthInitResponse> => {
      const response = await axios.post(endpoints.github.oauthInit, data);
      return response.data.result;
    },
    onSuccess: (data) => {
      // Redirect to GitHub OAuth page
      window.location.href = data.authorization_url;
    },
  });
}

