/**
 * GitHub Integration API Endpoints
 * Note: baseURL already includes /api/v1
 */

export const githubEndpoints = {
  /** Initialize GitHub OAuth flow */
  oauthInit: "/accounts/github/oauth-init/",
  
  /** Complete GitHub OAuth callback */
  oauthCallback: "/accounts/github/oauth-callback/",
  
  /** Get GitHub connection status */
  status: "/accounts/github/status/",
  
  /** Disconnect GitHub account */
  disconnect: "/accounts/github/disconnect/",
  
  /** List user's GitHub repositories */
  repositories: "/accounts/github/repositories/",
} as const;

