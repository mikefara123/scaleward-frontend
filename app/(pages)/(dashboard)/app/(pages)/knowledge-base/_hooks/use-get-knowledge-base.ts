/**
 * Hook to get or create knowledge base for a project
 */

import { useQuery } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import type { KnowledgeBase, UseGetKnowledgeBaseOptions } from "../_types";

export function useGetKnowledgeBase({
  projectId,
  enabled = true,
}: UseGetKnowledgeBaseOptions) {
  return useQuery({
    queryKey: queryKeys.knowledgeBase.byProject(projectId),
    queryFn: async (): Promise<{
      knowledge_base: KnowledgeBase;
      created: boolean;
    }> => {
      const { data } = await axios.get(
        endpoints.knowledgeBase.byProject(projectId)
      );
      return data;
    },
    enabled: enabled && !!projectId,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

