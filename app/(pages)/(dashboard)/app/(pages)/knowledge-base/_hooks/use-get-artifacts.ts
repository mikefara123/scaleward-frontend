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
      return data;
    },
    enabled: enabled && !!knowledgeBaseId && !!artifactType,
    staleTime: 5 * 60 * 1000, // 5 minutes - artifacts don't change frequently
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
}

