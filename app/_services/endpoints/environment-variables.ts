/**
 * Environment Variables API Endpoints
 * Note: baseURL already includes /api/v1
 */

export const environmentVariablesEndpoints = {
  /** List all environment variables for a project */
  list: (projectId: number) => `/projects/${projectId}/environment-variables/`,

  /** Create a new environment variable */
  create: (projectId: number) =>
    `/projects/${projectId}/environment-variables/`,

  /** Update an environment variable */
  update: (projectId: number, id: number) =>
    `/projects/${projectId}/environment-variables/${id}/`,

  /** Delete an environment variable */
  delete: (projectId: number, id: number) =>
    `/projects/${projectId}/environment-variables/${id}/`,
} as const;
