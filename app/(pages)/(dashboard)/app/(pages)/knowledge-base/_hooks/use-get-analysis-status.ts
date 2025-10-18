/**
 * Hook to get current analysis status with auto-polling
 */

import { useQuery } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import type { CodebaseAnalysis, UseGetAnalysisStatusOptions } from "../_types";

export function useGetAnalysisStatus({
  knowledgeBaseId,
  enabled = true,
  refetchInterval,
}: UseGetAnalysisStatusOptions) {
  return useQuery({
    queryKey: queryKeys.knowledgeBase.status(knowledgeBaseId),
    queryFn: async (): Promise<CodebaseAnalysis | { status: string; message: string }> => {
      const { data } = await axios.get(
        endpoints.knowledgeBase.status(knowledgeBaseId)
      );
      return data;
    },
    enabled: enabled && !!knowledgeBaseId,
    refetchInterval: (query) => {
      const data = query.state.data as CodebaseAnalysis | { status: string } | undefined;
      
      // Only poll if analysis is actively in progress
      if (data && "status" in data) {
        const inProgressStatuses = ["pending", "cloning", "parsing", "analyzing", "generating_docs"];
        const isMainAnalysisRunning = inProgressStatuses.includes(data.status);
        
        // Also check if AI analysis is running
        const isAIAnalysisRunning = "ai_analysis_status" in data && 
          data.ai_analysis_status === "in_progress";
        
        if (isMainAnalysisRunning || isAIAnalysisRunning) {
          return refetchInterval || 5000; // Continue polling during either phase
        }
      }
      
      return false; // Stop polling when both phases are complete or not started
    },
    staleTime: 2000, // Cache for 2 seconds to prevent rapid refetches
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
    refetchOnMount: false, // Don't refetch on component mount if data exists
  });
}

