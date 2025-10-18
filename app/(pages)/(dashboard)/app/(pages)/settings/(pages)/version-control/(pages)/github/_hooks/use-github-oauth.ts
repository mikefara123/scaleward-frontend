/**
 * Hook for initiating GitHub OAuth flow
 */

import { routes } from "@/app/_constants/routes";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useMutation } from "@tanstack/react-query";
import type { GitHubOAuthInit, GitHubOAuthInitResponse } from "../_types";

const DEFAULT_REDIRECT_TO = routes.settings.versionControl.github;

const connectGitHub = async (): Promise<GitHubOAuthInitResponse> => {
  const redirectUri = `${window.location.origin}${routes.settings.versionControl.githubCallback}`;

  const data: GitHubOAuthInit = {
    redirect_to: DEFAULT_REDIRECT_TO,
    redirect_uri: redirectUri,
  };
  const response = await axios.post(endpoints.github.oauthInit, data);
  return response.data.result;
};

export function useGitHubOAuth() {
  return useMutation({ mutationFn: connectGitHub });
}
