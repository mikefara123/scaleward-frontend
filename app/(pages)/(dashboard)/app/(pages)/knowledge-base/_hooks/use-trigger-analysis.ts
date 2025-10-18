/**
 * Hook to trigger manual codebase analysis
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import { toast } from "sonner";
import type {
  TriggerAnalysisRequest,
  TriggerAnalysisResponse,
} from "../_types";

export function useTriggerAnalysis(knowledgeBaseId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      data: TriggerAnalysisRequest = {}
    ): Promise<TriggerAnalysisResponse> => {
      const response = await axios.post(
        endpoints.knowledgeBase.analyze(knowledgeBaseId),
        data
      );
      return response.data;
    },
    onSuccess: (data) => {
      toast.success("Analysis Started", {
        description: `Task ID: ${data.task_id}`,
      });

      // Invalidate status query to fetch new analysis
      queryClient.invalidateQueries({
        queryKey: queryKeys.knowledgeBase.status(knowledgeBaseId),
      });

      // Invalidate analyses list
      queryClient.invalidateQueries({
        queryKey: queryKeys.knowledgeBase.analyses.list(knowledgeBaseId),
      });
    },
    onError: (error: Error) => {
      toast.error("Analysis Failed", {
        description: error.message || "Failed to start analysis",
      });
    },
  });
}

