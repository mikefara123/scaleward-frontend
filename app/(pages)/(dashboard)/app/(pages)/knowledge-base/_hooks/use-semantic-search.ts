/**
 * Hook for semantic search across codebase
 */

import { useMutation } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import endpoints from "@/app/_services/endpoints";
import { toast } from "sonner";
import type { SemanticSearchRequest, SemanticSearchResponse } from "../_types";

export function useSemanticSearch(knowledgeBaseId: number) {
  return useMutation({
    mutationFn: async (
      request: SemanticSearchRequest
    ): Promise<SemanticSearchResponse> => {
      const response = await axios.post(
        endpoints.knowledgeBase.search(knowledgeBaseId),
        request
      );
      return response.data;
    },
    onError: (error: Error) => {
      toast.error("Search Failed", {
        description: error.message || "Failed to search codebase",
      });
    },
  });
}

