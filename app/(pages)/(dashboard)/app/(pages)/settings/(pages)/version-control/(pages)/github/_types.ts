/**
 * GitHub integration types
 */

export type GitHubConnectionStatus = {
  connected: boolean;
  github_username?: string;
  github_email?: string | null;
  github_user_id?: string;
  created_at?: string;
};

export type GitHubOAuthInitResponse = {
  authorization_url: string;
  state: string;
};

export type GitHubOAuthCallbackResponse = {
  success: boolean;
  connection: {
    github_username: string;
    github_email: string | null;
    github_user_id: string;
    created_at: string;
  };
  message: string;
};

export type GitHubOAuthCallback = {
  code: string;
  state: string;
};

export type GitHubOAuthInit = {
  redirect_to: string;
  redirect_uri: string;
};

export type GitHubRepositoriesParams = {
  page?: number;
  per_page?: number;
};

export type GitHubRepository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  private: boolean;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  size: number;
  stargazers_count: number;
  watchers_count: number;
  language: string | null;
  forks_count: number;
  open_issues_count: number;
  default_branch: string;
  clone_url: string;
  ssh_url: string;
  owner: {
    login: string;
    avatar_url: string;
  };
};

export type ProjectLinkedRepository = {
  id: number;
  project: number;
  github_repo_id: number;
  github_repo_name: string;
  github_repo_full_name: string;
  github_repo_url: string;
  clone_url: string;
  default_branch: string;
  is_private: boolean;
  language: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};
