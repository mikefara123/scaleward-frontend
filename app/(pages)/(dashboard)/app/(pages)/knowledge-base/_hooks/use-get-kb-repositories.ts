/**
 * Hook to get configured repositories for a knowledge base
 */

import { useQuery } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import type { KnowledgeBaseRepository } from "../_types";

export function useGetKBRepositories(
  knowledgeBaseId: number,
  enabled = true
) {
  return useQuery({
    queryKey: queryKeys.knowledgeBase.detail(knowledgeBaseId),
    queryFn: async (): Promise<KnowledgeBaseRepository[]> => {
      const { data } = await axios.get(
        endpoints.knowledgeBase.repositories(knowledgeBaseId)
      );
      return data;
    },
    enabled: enabled && !!knowledgeBaseId,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

