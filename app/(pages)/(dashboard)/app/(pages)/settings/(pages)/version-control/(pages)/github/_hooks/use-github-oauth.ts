/**
 * Hook for initiating GitHub OAuth flow
 */

import { routes } from "@/app/_constants/routes";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useMutation } from "@tanstack/react-query";
import type { GitHubOAuthInit, GitHubOAuthInitResponse } from "../_types";

export function useGitHubOAuth() {
  return useMutation({
    mutationFn: async (
      data: GitHubOAuthInit = {
        redirect_to: routes.settings.versionControl.github,
      }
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
