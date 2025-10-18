/**
 * Hook for initiating GitHub OAuth flow
 */

import { routes } from "@/app/_constants/routes";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import { useMutation } from "@tanstack/react-query";
import type { GitHubOAuthInit, GitHubOAuthInitResponse } from "../_types";

const DEFAULT_REDIRECT_TO = routes.settings.versionControl.github;
const REDIRECT_URI = `${window.location.origin}${routes.settings.versionControl.githubCallback}`;

const connectGitHub = async (): Promise<GitHubOAuthInitResponse> => {
  const data: GitHubOAuthInit = {
    redirect_to: DEFAULT_REDIRECT_TO,
    redirect_uri: REDIRECT_URI,
  };
  const response = await axios.post(endpoints.github.oauthInit, data);
  return response.data.result;
};

export function useGitHubOAuth() {
  return useMutation({ mutationFn: connectGitHub });
}
