/**
 * Hook to configure repositories for knowledge base
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import { toast } from "sonner";
import type { ConfigureRepositoriesRequest, KnowledgeBaseRepository } from "../_types";

type ConfigureReposResponse = {
  message: string;
  repositories: KnowledgeBaseRepository[];
};

export function useConfigureKBRepos(knowledgeBaseId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      data: ConfigureRepositoriesRequest
    ): Promise<ConfigureReposResponse> => {
      const response = await axios.post(
        endpoints.knowledgeBase.configureRepositories(knowledgeBaseId),
        data
      );
      return response.data;
    },
    onSuccess: (data) => {
      toast.success("Repositories Configured", {
        description: `${data.repositories.length} repository(ies) configured successfully`,
      });

      // Invalidate KB data
      queryKeys.knowledgeBase.detail(knowledgeBaseId),
        queryClient.invalidateQueries({
          queryKey: queryKeys.knowledgeBase.detail(knowledgeBaseId),
        });
    },
    onError: (error: Error) => {
      toast.error("Configuration Failed", {
        description: error.message || "Failed to configure repositories",
      });
    },
  });
}

