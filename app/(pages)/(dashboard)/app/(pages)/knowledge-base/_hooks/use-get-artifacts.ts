/**
 * Hook to get analysis artifacts by type
 */

import { useQuery } from "@tanstack/react-query";
import axios from "@/app/_services/axios";
import queryKeys from "@/app/_services/query-keys";
import endpoints from "@/app/_services/endpoints";
import type { AnalysisArtifact, UseGetArtifactsOptions } from "../_types";

export function useGetArtifacts({
  knowledgeBaseId,
  artifactType,
  enabled = true,
}: UseGetArtifactsOptions) {
  return useQuery({
    queryKey: artifactType
      ? queryKeys.knowledgeBase.artifacts.byType(knowledgeBaseId, artifactType)
      : queryKeys.knowledgeBase.artifacts.all,
    queryFn: async (): Promise<AnalysisArtifact> => {
      if (!artifactType) {
        throw new Error("Artifact type is required");
      }

      const { data } = await axios.get(
        endpoints.knowledgeBase.artifacts.byType(knowledgeBaseId, artifactType)
      );
      
      // Backend returns 200 with status field
      if (data.status === "no_analysis" || data.status === "generating") {
        // Return empty data but don't treat as error
        return { status: data.status, data: {}, available: false } as unknown as AnalysisArtifact;
      }
      
      return data;
    },
    enabled: enabled && !!knowledgeBaseId && !!artifactType,
    retry: (failureCount, error: any) => {
      // Don't retry if backend says data isn't available yet
      if (error?.response?.data?.status === "generating") {
        return false;
      }
      // Retry up to 2 times for actual errors
      return failureCount < 2;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes - artifacts don't change frequently
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
}

