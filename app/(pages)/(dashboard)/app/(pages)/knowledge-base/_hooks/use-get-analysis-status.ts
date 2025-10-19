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
      console.log("🔄 Fetching analysis status for KB:", knowledgeBaseId);
      const { data } = await axios.get(
        endpoints.knowledgeBase.status(knowledgeBaseId)
      );
      console.log("📊 Analysis status received:", {
        status: data.status,
        ai_status: data.ai_analysis_status,
        static_status: data.static_analysis_status,
        progress: data.progress_percentage,
      });
      return data;
    },
    enabled: enabled && !!knowledgeBaseId,
    refetchInterval: (query) => {
      const data = query.state.data as CodebaseAnalysis | { status: string } | undefined;
      
      // Only poll if analysis is actively in progress
      if (data && "status" in data) {
        const inProgressStatuses = ["pending", "cloning", "parsing", "analyzing", "generating_docs"];
        const isMainAnalysisRunning = inProgressStatuses.includes(data.status);
        
        // Also check if AI analysis is running or pending
        const aiStatus = "ai_analysis_status" in data ? (data as CodebaseAnalysis).ai_analysis_status : undefined;
        const isAIAnalysisRunning = aiStatus === "in_progress" || aiStatus === "pending";
        
        const shouldPoll = isMainAnalysisRunning || isAIAnalysisRunning;
        
        console.log("🔄 Polling check:", {
          shouldPoll,
          mainStatus: data.status,
          aiStatus,
          isMainRunning: isMainAnalysisRunning,
          isAIRunning: isAIAnalysisRunning,
        });
        
        if (shouldPoll) {
          console.log("✅ Polling enabled - will refetch in 3s");
          return refetchInterval || 3000; // Continue polling during either phase (faster: 3s)
        }
      }
      
      console.log("⏹️ Polling disabled - analysis not in progress");
      return false; // Stop polling when both phases are complete or not started
    },
    staleTime: 1000, // Cache for 1 second to prevent rapid refetches (reduced from 2s)
    refetchOnWindowFocus: true, // DO refetch when window regains focus (changed from false)
    refetchOnMount: true, // DO refetch on component mount (changed from false)
  });
}

