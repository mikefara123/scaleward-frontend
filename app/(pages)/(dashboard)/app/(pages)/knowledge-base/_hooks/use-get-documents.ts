/**
 * Hook to get custom documents for a knowledge base
 */

import { useQuery } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import type { CodebaseDocument } from "../_types";

export function useGetDocuments(knowledgeBaseId: number, enabled = true) {
  return useQuery({
    queryKey: queryKeys.knowledgeBase.documents.list(knowledgeBaseId),
    queryFn: async (): Promise<CodebaseDocument[]> => {
      const { data } = await axios.get(
        endpoints.knowledgeBase.documents.byKnowledgeBase(knowledgeBaseId)
      );
      return data;
    },
    enabled: enabled && !!knowledgeBaseId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}

