/**
 * Hook for fetching GitHub repositories linked to a project
 */

import { useQuery } from "@tanstack/react-query";
import axios from "@services/axios";
import queryKeys from "@services/query-keys";
import type { ProjectLinkedRepository } from "@/app/_types/github";

type GetProjectRepositoriesResponse = {
  repositories: ProjectLinkedRepository[];
  count: number;
};

export function useGetProjectRepositories(projectId: number | undefined) {
  return useQuery({
    queryKey: queryKeys.projects.repositories(projectId!),
    queryFn: async (): Promise<ProjectLinkedRepository[]> => {
      const response = await axios.get(
        `/projects/${projectId}/github-repositories/`
      );
      // Backend wraps response in {status, message, result} format
      const data: GetProjectRepositoriesResponse = response.data.result;
      return data.repositories;
    },
    enabled: !!projectId,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
}

